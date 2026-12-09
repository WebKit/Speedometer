import { css, html, nothing } from "lit";
import { TlElement } from "../core/base.js";
import { experimentsContext, localeContext, servicesContext } from "../core/contexts.js";
import { icon } from "../core/icons.js";
import { parseFragment } from "../core/partials.js";
import { baseStyles, buttonStyles, partialMenuStyles } from "../core/styles.js";

export class TlCommentTree extends TlElement {
    static properties = {
        postId: { attribute: "post-id" },
        sort: { reflect: true },
        totalComments: { type: Number, attribute: "total-comments" },
    };

    static styles = [
        baseStyles,
        css`
            :host {
                display: block;
            }
            :host([aria-busy="true"]) {
                opacity: 0.6;
            }
        `,
    ];

    #services = this.consume(servicesContext);

    render() {
        return html`<slot></slot>`;
    }

    async changeSort(sort) {
        if (sort === this.sort)
            return;
        this.sort = sort;
        this.setAttribute("aria-busy", "true");
        const markup = await this.#services.value.server.fetch(`/svc/comments/${this.postId.slice(3)}?sort=${sort}`);
        this.replaceChildren(parseFragment(markup));
        this.removeAttribute("aria-busy");
        this.dispatchEvent(new CustomEvent("tl-partial-loaded", { bubbles: true, composed: true, detail: { name: "comments", src: sort } }));
    }
}

/**
 * One comment. Its header is the `<summary>` of a `<details>` in the light
 * DOM, so clicking it collapses the thread; the shadow root draws the
 * thread line, which collapses it too.
 */
export class TlComment extends TlElement {
    static properties = {
        thingId: { attribute: "thing-id" },
        author: {},
        depth: { type: Number },
        score: { type: Number },
        created: {},
        isOp: { type: Boolean, attribute: "is-op" },
        collapsed: { type: Boolean, reflect: true },
    };

    static styles = [
        baseStyles,
        css`
            :host {
                display: block;
                position: relative;
            }
            .comment {
                position: relative;
                padding-top: 4px;
            }
            .rail {
                position: absolute;
                top: 44px;
                bottom: 0;
                left: 0;
                width: 32px;
                display: flex;
                justify-content: center;
                cursor: pointer;
            }
            :host([depth]:not([depth="0"])) .rail {
                top: 36px;
                width: 24px;
            }
            .line {
                width: 1px;
                height: 100%;
                background: var(--color-divider-strong);
            }
            .rail:hover .line {
                width: 2px;
                background: var(--color-tone-2);
            }
            .collapsed-marker {
                position: absolute;
                top: 8px;
                left: -22px;
                display: flex;
                color: var(--color-tone-2);
                --icon-size: 16px;
            }
            :host([collapsed]) .rail {
                display: none;
            }
            :host([collapsed]) .comment {
                opacity: 0.75;
            }
        `,
    ];

    #details = null;

    constructor() {
        super();
        this.addEventListener("click", this.#onClick);
    }

    connectedCallback() {
        super.connectedCallback();
        this.#details = this.querySelector(":scope > details");
    }

    #onClick = (event) => {
        if (event.defaultPrevented)
            return;
        const summary = event.target.closest?.("summary");
        if (!summary || summary.parentElement !== this.#details || event.target.closest("a"))
            return;
        event.preventDefault();
        this.toggle();
    };

    toggle() {
        this.collapsed = !this.collapsed;
        this.#details.open = !this.collapsed;
        this.track("click", this.collapsed ? "collapse" : "expand");
    }

    render() {
        return html`<div class="comment">
            ${this.collapsed ? html`<span class="collapsed-marker" aria-hidden="true">${icon("plusCircle")}</span>` : nothing}
            <div class="rail" @click=${this.toggle} aria-hidden="true"><span class="line"></span></div>
            <slot></slot>
        </div>`;
    }
}

// How far below the viewport action rows hydrate, in viewport heights.
const HYDRATION_MARGIN = 0.5;

/**
 * The vote, reply, award, share and overflow controls under a comment.
 * Rendered as an empty placeholder until it scrolls near the viewport.
 */
export class TlCommentActionRow extends TlElement {
    static properties = {
        thingId: { attribute: "thing-id" },
        score: { type: Number },
        author: {},
        permalink: {},
        awardCount: { type: Number, attribute: "award-count" },
        depth: { type: Number },
        hydrated: { type: Boolean, reflect: true },
        replying: { state: true },
    };

    static styles = [
        baseStyles,
        buttonStyles,
        partialMenuStyles,
        css`
            :host {
                display: block;
                min-height: 32px;
            }
            .row {
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                gap: 4px;
                margin-left: -8px;
            }
            .composer {
                display: grid;
                gap: 8px;
                margin: 8px 0;
            }
            textarea {
                min-height: 96px;
                padding: 8px 12px;
                border: 1px solid var(--color-divider-strong);
                border-radius: 12px;
                font: inherit;
                font-size: 14px;
                resize: vertical;
            }
        `,
    ];

    #services = this.consume(servicesContext);
    #experiments = this.consume(experimentsContext);
    #locale = this.consume(localeContext);

    connectedCallback() {
        super.connectedCallback();
        if (!this.hydrated)
            this.#services.value.viewport.observe(this, () => this.#hydrate(), this.#experiments.value.hydrationMargin ?? HYDRATION_MARGIN);
    }

    disconnectedCallback() {
        super.disconnectedCallback();
        this.#services.value?.viewport.unobserve(this);
    }

    #hydrate() {
        this.hydrated = true;
    }

    render() {
        if (!this.hydrated)
            return nothing;
        const t = this.#locale.value.t;
        return html`<div class="row">
                <tl-vote-buttons thing-id=${this.thingId} score=${this.score} kind="comment" size="small"></tl-vote-buttons>
                <button class="button plain small" aria-label=${t("comment.reply", { author: this.author })} @click=${this.#reply}>${icon("reply")}<span>${t("action.reply")}</span></button>
                <tl-feature feature="awards"><tl-award-button thing-id=${this.thingId} count=${this.awardCount} size="small"></tl-award-button></tl-feature>
                <tl-share-button thing-id=${this.thingId} kind="comment" size="small"></tl-share-button>
                <tl-overflow-menu kind="comment" thing-id=${this.thingId}></tl-overflow-menu>
            </div>
            ${this.replying
        ? html`<div class="composer">
                      <textarea aria-label=${t("comment.reply", { author: this.author })} placeholder="Add a reply"></textarea>
                      <div><button class="button primary small" @click=${this.#reply}>Cancel</button></div>
                  </div>`
        : nothing}`;
    }

    #reply() {
        this.replying = !this.replying;
        this.track("click", "reply");
    }
}

export class TlComposerTrigger extends TlElement {
    static properties = {
        postId: { attribute: "post-id" },
        open: { state: true },
    };

    static styles = [
        baseStyles,
        buttonStyles,
        css`
            :host {
                display: block;
            }
            .trigger {
                display: block;
                width: 100%;
                height: 48px;
                padding: 0 20px;
                border: 1px solid var(--color-divider-strong);
                border-radius: 24px;
                font-size: 14px;
                text-align: start;
                color: var(--color-tone-2);
            }
            .trigger:hover {
                border-color: var(--color-tone-2);
            }
            .editor {
                display: grid;
                gap: 8px;
                padding: 8px;
                border: 1px solid var(--color-tone-2);
                border-radius: 20px;
            }
            textarea {
                min-height: 120px;
                border: 0;
                font: inherit;
                font-size: 14px;
                resize: vertical;
                outline: none;
            }
            .actions {
                display: flex;
                justify-content: flex-end;
                gap: 8px;
            }
        `,
    ];

    render() {
        if (!this.open)
            return html`<button class="trigger" @click=${this.#toggle}>Join the conversation</button>`;
        return html`<div class="editor">
            <textarea aria-label="Comment" placeholder="Join the conversation"></textarea>
            <div class="actions"><button class="button" @click=${this.#toggle}>Cancel</button><button class="button primary" disabled>Comment</button></div>
        </div>`;
    }

    #toggle() {
        this.open = !this.open;
        this.track("click", "composer");
    }
}

export class TlCommentSearch extends TlElement {
    static properties = {
        postId: { attribute: "post-id" },
    };

    static styles = [
        baseStyles,
        css`
            :host {
                display: inline-flex;
            }
            label {
                display: flex;
                align-items: center;
                gap: 8px;
                height: 32px;
                padding: 0 12px;
                border: 1px solid var(--color-divider-strong);
                border-radius: 999px;
                color: var(--color-tone-2);
            }
            input {
                width: 140px;
                border: 0;
                background: transparent;
                font: inherit;
                font-size: 12px;
                outline: none;
            }
        `,
    ];

    render() {
        return html`<label>${icon("search")}<input type="search" placeholder="Search comments" aria-label="Search comments" /></label>`;
    }
}
