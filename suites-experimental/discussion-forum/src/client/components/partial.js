import { css, html } from "lit";
import { TlElement } from "../core/base.js";
import { servicesContext } from "../core/contexts.js";
import { parseFragment } from "../core/partials.js";
import { baseStyles } from "../core/styles.js";

// How far below the viewport a lazy partial starts loading, in viewport heights.
const LAZY_MARGIN = 1.5;

/**
 * A placeholder for server-rendered HTML. `loading="eager"` fetches on
 * connect, `lazy` once it scrolls near the viewport, `action` when a button
 * inside it is clicked, and `manual` when its owner calls `load()`. The response replaces the element, and a
 * `tl-partial-loaded` event is fired from where it was.
 */
export class TlPartial extends TlElement {
    static properties = {
        src: {},
        name: {},
        loading: {},
        state: { reflect: true },
    };

    static styles = [
        baseStyles,
        css`
            :host {
                display: block;
            }
            ::slotted([slot="loading"]) {
                display: none !important;
            }
            :host([state="loading"]) ::slotted(:not([slot="loading"])) {
                display: none !important;
            }
            :host([state="loading"]) ::slotted([slot="loading"]) {
                display: flex !important;
            }
        `,
    ];

    #services = this.consume(servicesContext);
    #requested = false;

    constructor() {
        super();
        this.addEventListener("click", this.#onClick);
    }

    connectedCallback() {
        super.connectedCallback();
        if (this.loading === "eager")
            this.load();
        else if (this.loading === "lazy")
            this.#services.value.viewport.observe(this, () => this.load(), LAZY_MARGIN);
        if (this.loading !== "action" && !this.state)
            this.state = "loading";
    }

    disconnectedCallback() {
        super.disconnectedCallback();
        this.#services.value?.viewport.unobserve(this);
    }

    #onClick = (event) => {
        if (this.loading !== "action" || !event.target.closest?.("button"))
            return;
        event.preventDefault();
        this.track("click", this.name || "partial");
        this.load();
    };

    async load() {
        if (this.#requested)
            return;
        this.#requested = true;
        this.state = "loading";
        const markup = await this.#services.value.server.fetch(this.src);
        const parent = this.parentNode;
        if (!parent)
            return;
        const fragment = parseFragment(markup);
        if (this.slot) {
            for (const child of fragment.children)
                child.slot = this.slot;
        }

        this.replaceWith(fragment);
        parent.dispatchEvent(new CustomEvent("tl-partial-loaded", { bubbles: true, composed: true, detail: { name: this.name, src: this.src } }));
    }

    render() {
        return html`<slot></slot><slot name="loading"></slot>`;
    }
}
