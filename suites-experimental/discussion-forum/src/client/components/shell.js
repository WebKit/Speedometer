import { css, html, nothing } from "lit";
import { ContextProvider } from "@lit/context";
import { TlElement } from "../core/base.js";
import { experimentsContext, localeContext, servicesContext, sessionContext } from "../core/contexts.js";
import { icon } from "../core/icons.js";
import { parseFragment } from "../core/partials.js";
import { services } from "../core/services.js";
import { baseStyles } from "../core/styles.js";
import { dispatchAppEvent, nextTask } from "../core/tasks.js";
import { describeEvent } from "../core/telemetry.js";

const POST_ROUTE = /^\/c\/[^/]+\/comments\/([a-z0-9]+)\//;

// Partials whose arrival a benchmark step waits for, by name.
const PARTIAL_EVENTS = {
    "feed-page": "forum-feed-page-loaded",
    "more-comments": "forum-more-comments-loaded",
    "more-replies": "forum-replies-loaded",
    comments: "forum-comments-loaded",
    "share-menu": "forum-share-menu-loaded",
};

/**
 * The application shell: provides the contexts, owns the in-memory router
 * (no History API, so no navigation rate limits), and turns every link
 * click into a route change.
 */
export class TlApp extends TlElement {
    static properties = {
        navOpen: { type: Boolean, reflect: true, attribute: "nav-open" },
    };

    static styles = [
        baseStyles,
        css`
            :host {
                display: block;
                min-height: 100vh;
            }
            .layout {
                display: flex;
                justify-content: center;
            }
            .nav {
                display: none;
                flex: none;
            }
            .main {
                flex: 1;
                min-width: 0;
            }
            :host([nav-open]) .nav {
                display: block;
                position: fixed;
                z-index: 60;
                top: 56px;
                bottom: 0;
                left: 0;
                background: var(--color-surface);
                box-shadow: var(--shadow-popover);
            }
            .scrim {
                position: fixed;
                inset: 56px 0 0 0;
                z-index: 55;
                background: rgb(0 0 0 / 0.3);
            }
            @media (min-width: 1200px) {
                .nav {
                    display: block;
                }
                .scrim {
                    display: none;
                }
            }
        `,
    ];

    #route = null;
    #cachedHome = null;

    constructor() {
        super();
        new ContextProvider(this, { context: servicesContext, initialValue: services });
        new ContextProvider(this, { context: localeContext, initialValue: services.locale });
        new ContextProvider(this, { context: sessionContext, initialValue: services.session });
        new ContextProvider(this, { context: experimentsContext, initialValue: services.experiments });
        this.addEventListener("click", this.#onClick);
        this.addEventListener("submit", (event) => event.preventDefault());
        this.addEventListener("tl-track", this.#onTrack);
        this.addEventListener("tl-partial-loaded", this.#onPartialLoaded);
        this.addEventListener("tl-sort-change", this.#onSortChange);
        this.addEventListener("tl-navigate-back", () => this.navigate("/"));
    }

    connectedCallback() {
        super.connectedCallback();
        this.setAttribute("data-ready", "");
    }

    get page() {
        return this.querySelector("#page");
    }

    #onClick = (event) => {
        if (event.target.closest?.("#nav-toggle")) {
            this.navOpen = !this.navOpen;
            return;
        }
        // Links inside shadow roots show up in the composed path too.
        let link = null;
        for (const node of event.composedPath()) {
            if (node.localName === "a" && node.hasAttribute("href")) {
                link = node;
                break;
            }
            if (node === this)
                break;
        }
        if (!link)
            return;
        event.preventDefault();
        const href = link.getAttribute("href");
        if (href.startsWith("/")) {
            this.navOpen = false;
            this.navigate(href);
        } else {
            services.telemetry.send({ action: "click", noun: "outbound_link", url: href });
        }
    };

    #onTrack = (event) => {
        const detail = describeEvent(event);
        if (detail.action === "view")
            services.telemetry.impression(detail.key, detail);
        else
            services.telemetry.send(detail);
    };

    #onPartialLoaded = (event) => {
        const name = PARTIAL_EVENTS[event.detail.name];
        if (name)
            this.#settle(name, event.detail);
    };

    #onSortChange = (event) => {
        if (event.detail.source === "comment-sort")
            this.page.querySelector("tl-comment-tree")?.changeSort(event.detail.value);
    };

    async navigate(path) {
        const page = this.page;
        const post = POST_ROUTE.exec(path);
        if (post) {
            if (this.#route?.kind === "post" && this.#route.id === post[1])
                return;
            if (this.#route?.kind === "home")
                this.#cachedHome = { nodes: Array.from(page.childNodes), scroll: document.documentElement.scrollTop };
            this.#route = { kind: "post", id: post[1] };
            page.replaceChildren();
            const markup = await services.server.fetch(`/svc/post/${post[1]}`);
            page.replaceChildren(parseFragment(markup));
            document.documentElement.scrollTop = 0;
            await this.#settle("forum-route-ready", { route: "post", id: post[1] });
            return;
        }
        if (path === "/") {
            if (this.#route?.kind === "home")
                return;
            this.#route = { kind: "home" };
            page.replaceChildren();
            const cached = this.#cachedHome;
            this.#cachedHome = null;
            if (cached) {
                // The feed stays alive while a post is open and comes back
                // where it was left.
                page.replaceChildren(...cached.nodes);
                document.documentElement.scrollTop = cached.scroll;
            } else {
                const markup = await services.server.fetch("/svc/home");
                page.replaceChildren(parseFragment(markup));
                document.documentElement.scrollTop = 0;
            }
            await this.#settle("forum-route-ready", { route: "home" });
            return;
        }
        services.telemetry.send({ action: "click", noun: "unsupported_route", path });
    }

    // Lets the new content render, hydrates what landed on screen, then
    // tells the benchmark the interaction is complete.
    async #settle(name, detail) {
        await nextTask();
        services.viewport.check();
        await nextTask();
        services.telemetry.flush();
        dispatchAppEvent(name, detail);
    }

    #closeNav() {
        this.navOpen = false;
    }

    render() {
        return html`<slot name="header"></slot>
            <div class="layout">
                <div class="nav"><slot name="nav"></slot></div>
                <div class="main"><slot name="main"></slot></div>
            </div>
            ${this.navOpen ? html`<div class="scrim" @click=${this.#closeNav}></div>` : nothing}`;
    }
}

export class TlLeftNav extends TlElement {
    static styles = [
        baseStyles,
        css`
            :host {
                display: block;
                position: sticky;
                top: 56px;
                width: 272px;
                height: calc(100vh - 56px);
                overflow-y: auto;
                border-right: 1px solid var(--color-divider);
                overscroll-behavior: contain;
            }
        `,
    ];

    render() {
        return html`<slot></slot>`;
    }
}

export class TlSearch extends TlElement {
    static properties = {
        placeholder: {},
        focused: { state: true },
    };

    static styles = [
        baseStyles,
        css`
            :host {
                display: block;
            }
            label {
                display: flex;
                align-items: center;
                gap: 8px;
                height: 40px;
                padding: 0 16px;
                border-radius: 999px;
                color: var(--color-tone-2);
                background: var(--color-secondary-background);
                --icon-size: 20px;
            }
            :host([focused]) label {
                box-shadow: inset 0 0 0 1px var(--color-link);
                background: var(--color-surface);
            }
            input {
                flex: 1;
                min-width: 0;
                border: 0;
                background: transparent;
                font: inherit;
                font-size: 14px;
                color: var(--color-tone-1);
                outline: none;
            }
        `,
    ];

    render() {
        return html`<form role="search" @submit=${(event) => event.preventDefault()}>
            <label>${icon("search")}<input type="search" autocomplete="off" placeholder=${this.placeholder} aria-label=${this.placeholder} @focus=${() => this.toggleAttribute("focused", true)} @blur=${() => this.removeAttribute("focused")} /></label>
        </form>`;
    }
}

export class TlFeed extends TlElement {
    static properties = {
        feed: {},
        sort: {},
    };

    static styles = [
        baseStyles,
        css`
            :host {
                display: block;
            }
        `,
    ];

    render() {
        return html`<slot></slot>`;
    }
}
