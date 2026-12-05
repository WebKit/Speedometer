import { css, html, nothing } from "lit";
import { TlElement } from "../core/base.js";
import { experimentsContext, localeContext, servicesContext } from "../core/contexts.js";
import { icon } from "../core/icons.js";
import { baseStyles, buttonStyles } from "../core/styles.js";

export class TlSrText extends TlElement {
    static styles = [baseStyles];

    render() {
        return html`<span class="sr-only"><slot></slot></span>`;
    }
}

export class TlNumber extends TlElement {
    static properties = {
        number: { type: Number },
    };

    static styles = [
        baseStyles,
        css`
            :host {
                display: inline;
                font-variant-numeric: tabular-nums;
            }
        `,
    ];

    #locale = this.consume(localeContext);

    render() {
        const locale = this.#locale.value;
        return html`<span title=${locale.fullNumber(this.number)}>${locale.compactNumber(this.number)}</span>`;
    }
}

export class TlTimeago extends TlElement {
    static properties = {
        ts: {},
    };

    static styles = [
        baseStyles,
        css`
            :host {
                display: inline;
            }
        `,
    ];

    #locale = this.consume(localeContext);

    render() {
        const locale = this.#locale.value;
        const time = Date.parse(this.ts);
        return html`<time datetime=${this.ts} title=${locale.fullDate(time)}>${locale.timeAgo(time)}</time>`;
    }
}

// A static skeleton rather than a spinner, so nothing keeps animating
// between steps.
export class TlLoader extends TlElement {
    static properties = {
        size: {},
    };

    static styles = [
        baseStyles,
        css`
            :host {
                display: block;
            }
            :host([size="small"]) {
                display: inline-block;
                width: 16px;
            }
            .skeleton {
                display: grid;
                gap: 8px;
                padding: 12px 16px;
            }
            .bar {
                height: 12px;
                border-radius: 6px;
                background: linear-gradient(90deg, var(--color-surface-alt), var(--color-secondary-background), var(--color-surface-alt));
            }
            .bar:nth-child(2) {
                width: 80%;
            }
            .bar:nth-child(3) {
                width: 55%;
            }
            .dot {
                width: 12px;
                height: 12px;
                border-radius: 50%;
                border: 2px solid var(--color-tone-3);
                border-top-color: var(--color-brand);
            }
        `,
    ];

    render() {
        if (this.size === "small")
            return html`<div class="dot" role="progressbar" aria-label="Loading"></div>`;
        return html`<div class="skeleton" role="progressbar" aria-label="Loading">
            <div class="bar"></div>
            <div class="bar"></div>
            <div class="bar"></div>
        </div>`;
    }
}

export class TlButton extends TlElement {
    static properties = {
        appearance: {},
        size: {},
    };

    static styles = [
        baseStyles,
        buttonStyles,
        css`
            :host {
                display: inline-flex;
            }
            .button {
                height: 40px;
                padding: 0 16px;
                font-size: 14px;
            }
            ::slotted(svg) {
                width: 16px;
                height: 16px;
            }
        `,
    ];

    render() {
        return html`<button class="button ${this.appearance || ""} ${this.size || ""}" part="button" @click=${this.#onClick}><slot></slot></button>`;
    }

    #onClick() {
        this.track("click", "button", { label: this.textContent.trim() });
    }
}

/**
 * Shows a profile card when the pointer rests on the wrapped link. The card
 * is a partial fetched on first use and slotted back into the light DOM.
 */
export class TlHovercard extends TlElement {
    static properties = {
        kind: {},
        name: {},
        open: { type: Boolean, reflect: true },
    };

    static styles = [
        baseStyles,
        css`
            :host {
                display: inline-flex;
                position: relative;
                min-width: 0;
            }
            .card {
                position: absolute;
                z-index: 90;
                top: calc(100% + 6px);
                left: 0;
                border-radius: 12px;
                background: var(--color-surface);
                box-shadow: var(--shadow-popover);
            }
        `,
    ];

    #services = this.consume(servicesContext);
    #timer = 0;
    #loaded = false;

    constructor() {
        super();
        this.addEventListener("mouseenter", this.#onEnter);
        this.addEventListener("mouseleave", this.#onLeave);
        this.addEventListener("focusin", this.#onEnter);
        this.addEventListener("focusout", this.#onLeave);
    }

    disconnectedCallback() {
        super.disconnectedCallback();
        clearTimeout(this.#timer);
    }

    #onEnter = () => {
        clearTimeout(this.#timer);
        this.#timer = setTimeout(() => this.#show(), 450);
    };

    #onLeave = () => {
        clearTimeout(this.#timer);
        this.open = false;
    };

    async #show() {
        this.open = true;
        if (this.#loaded)
            return;
        this.#loaded = true;
        const markup = await this.#services.value.server.fetch(`/svc/hovercard/${this.kind}/${this.name}`);
        const card = document.createElement("div");
        card.slot = "card";
        card.innerHTML = markup;
        this.append(card);
    }

    render() {
        return html`<slot></slot>${this.open ? html`<div class="card" role="tooltip"><slot name="card"></slot></div>` : nothing}`;
    }
}

export class TlPostFlair extends TlElement {
    static properties = {
        text: {},
    };

    static styles = [
        baseStyles,
        css`
            :host {
                display: inline-flex;
                align-items: center;
                max-width: 100%;
            }
        `,
    ];

    render() {
        return html`<slot></slot>`;
    }
}

export class TlCommentBadges extends TlElement {
    static properties = {
        op: { type: Boolean },
        edited: { type: Boolean },
        awards: { type: Number },
    };

    static styles = [
        baseStyles,
        css`
            :host {
                display: inline-flex;
                align-items: center;
                gap: 4px;
                font-size: 12px;
            }
            .op {
                padding: 0 4px;
                border-radius: 4px;
                font-weight: 700;
                color: #fff;
                background: var(--color-link);
            }
            .edited {
                color: var(--color-tone-2);
            }
            .awards {
                display: inline-flex;
                align-items: center;
                gap: 2px;
                color: var(--color-award);
                --icon-size: 14px;
            }
        `,
    ];

    render() {
        return html`${this.op ? html`<span class="op" title="Original poster">OP</span>` : nothing}${this.edited ? html`<span class="edited">• Edited</span>` : nothing}${this.awards
            ? html`<span class="awards">${icon("award", true)}${this.awards}</span>`
            : nothing}`;
    }
}

export class TlLinkPreview extends TlElement {
    static properties = {
        href: {},
        domain: {},
    };

    static styles = [
        baseStyles,
        css`
            :host {
                display: block;
                position: relative;
            }
            .badge {
                position: absolute;
                right: 8px;
                bottom: 8px;
                display: flex;
                padding: 4px;
                border-radius: 999px;
                color: #fff;
                background: rgb(0 0 0 / 0.6);
                pointer-events: none;
            }
        `,
    ];

    render() {
        return html`<slot></slot><span class="badge">${icon("external")}</span>`;
    }
}

/**
 * Wraps a piece of a post or comment and reports clicks on it, with the
 * context of the thing it belongs to read once on connect.
 */
export class TlTracker extends TlElement {
    static properties = {
        noun: {},
        source: {},
    };

    static styles = [
        baseStyles,
        css`
            :host {
                display: contents;
            }
        `,
    ];

    #context = null;

    constructor() {
        super();
        this.addEventListener("click", this.#onClick);
    }

    connectedCallback() {
        super.connectedCallback();
        const thing = this.closest("tl-post, tl-comment");
        this.#context = thing
            ? {
                thing: thing.getAttribute("id") || thing.getAttribute("thing-id"),
                community: thing.getAttribute("community-name"),
                index: thing.getAttribute("feed-index"),
                depth: thing.getAttribute("depth"),
            }
            : null;
    }

    #onClick = () => {
        this.track("click", this.noun, { source: this.source, context: this.#context });
    };

    render() {
        return html`<slot></slot>`;
    }
}

export class TlTooltip extends TlElement {
    static styles = [
        baseStyles,
        css`
            :host {
                position: absolute;
                z-index: 110;
                bottom: calc(100% + 6px);
                left: 50%;
                transform: translateX(-50%);
                padding: 4px 8px;
                border-radius: 6px;
                font-size: 12px;
                line-height: 16px;
                white-space: nowrap;
                color: #fff;
                background: var(--color-tone-1);
                pointer-events: none;
            }
        `,
    ];

    render() {
        return html`<span role="tooltip"><slot></slot></span>`;
    }
}

/**
 * The floating surface of a dropdown, placed under the trigger that
 * precedes it (or above it when there is no room below). It is positioned
 * relative to the dropdown host, so it follows scrolling without listeners.
 */
export class TlPopper extends TlElement {
    static properties = {
        open: { type: Boolean, reflect: true },
        align: {},
    };

    static styles = [
        baseStyles,
        css`
            :host {
                position: absolute;
                z-index: 100;
                top: 0;
                left: 0;
                display: block;
                min-width: 180px;
                border-radius: 12px;
                background: var(--color-surface);
                box-shadow: var(--shadow-popover);
                color: var(--color-tone-1);
            }
            :host(:not([open])) {
                display: none;
            }
            .surface {
                padding: 4px 0;
            }
        `,
    ];

    render() {
        return html`<div class="surface" role="presentation"><slot></slot></div>`;
    }

    updated(changed) {
        if (changed.has("open") && this.open)
            this.#position();
    }

    #position() {
        const anchor = this.previousElementSibling;
        const container = this.parentNode.host ?? this.parentElement;
        if (!anchor || !container)
            return;
        const origin = container.getBoundingClientRect();
        const target = anchor.getBoundingClientRect();
        const size = this.getBoundingClientRect();
        const viewportWidth = document.documentElement.clientWidth;
        const viewportHeight = document.documentElement.clientHeight;
        let left = this.align === "end" ? target.right - size.width : target.left;
        left = Math.max(8, Math.min(left, viewportWidth - 8 - size.width));
        let top = target.bottom + 4;
        if (top + size.height > viewportHeight && target.top - size.height - 4 > 0)
            top = target.top - size.height - 4;
        this.style.transform = `translate(${Math.round(left - origin.left)}px, ${Math.round(top - origin.top)}px)`;
    }
}

export class TlPostTags extends TlElement {
    static properties = {
        spoiler: { type: Boolean },
        originalContent: { type: Boolean, attribute: "original-content" },
        locked: { type: Boolean },
    };

    static styles = [
        baseStyles,
        css`
            :host {
                display: contents;
            }
            .tag {
                display: inline-flex;
                align-items: center;
                gap: 4px;
                padding: 0 6px;
                border-radius: 4px;
                font-size: 10px;
                font-weight: 700;
                line-height: 16px;
                text-transform: uppercase;
                letter-spacing: 0.02em;
                color: var(--color-tone-1);
                background: var(--color-secondary-background);
                --icon-size: 12px;
            }
            .tag.oc {
                color: #fff;
                background: var(--color-link);
            }
        `,
    ];

    render() {
        return html`${this.originalContent ? html`<span class="tag oc" title="Original content">OC</span>` : nothing}${this.spoiler ? html`<span class="tag">${icon("hide")}Spoiler</span>` : nothing}${this.locked
            ? html`<span class="tag">${icon("lock")}Locked</span>`
            : nothing}`;
    }
}

const BURST_PARTICLES = [0, 60, 120, 180, 240, 300];

let celebration = [];

// Only one vote celebration plays at a time: starting one cancels the last.
export function startCelebration(animations) {
    for (const animation of celebration)
        animation.cancel();
    celebration = animations;
}

export class TlVoteBurst extends TlElement {
    static properties = {
        direction: { state: true },
    };

    static styles = [
        baseStyles,
        css`
            :host {
                position: absolute;
                inset: 0;
                pointer-events: none;
            }
            .particle {
                position: absolute;
                top: 50%;
                left: 50%;
                width: 4px;
                height: 4px;
                margin: -2px;
                border-radius: 50%;
                opacity: 0;
                background: var(--color-upvote);
            }
            .particle.down {
                background: var(--color-downvote);
            }
        `,
    ];

    #bursts = 0;

    // Returns the particle animations. The particles are removed once these
    // are over, whether they finished or were cancelled.
    async fire(direction) {
        const burst = ++this.#bursts;
        this.direction = direction;
        await this.updateComplete;
        const animations = [];
        for (const particle of this.renderRoot.querySelectorAll(".particle")) {
            const angle = (Number(particle.dataset.angle) * Math.PI) / 180;
            animations.push(
                particle.animate(
                    [
                        { transform: "translate(0, 0) scale(1)", opacity: 1 },
                        { transform: `translate(${Math.round(Math.cos(angle) * 14)}px, ${Math.round(Math.sin(angle) * 14)}px) scale(0.4)`, opacity: 0 },
                    ],
                    { duration: 400, easing: "ease-out" }
                )
            );
        }
        Promise.allSettled(animations.map((animation) => animation.finished)).then(() => {
            if (burst === this.#bursts)
                this.direction = 0;
        });
        return animations;
    }

    render() {
        if (!this.direction)
            return nothing;
        return BURST_PARTICLES.map((angle) => html`<span class="particle ${this.direction < 0 ? "down" : ""}" data-angle=${angle}></span>`);
    }
}

const DISTINGUISHED_LABELS = { moderator: "MOD", admin: "ADMIN" };

// Present on every post and comment; renders a badge only for the few
// written by a moderator or an admin.
export class TlDistinguishedTag extends TlElement {
    static properties = {
        kind: {},
    };

    static styles = [
        baseStyles,
        css`
            :host {
                display: contents;
            }
            .tag {
                padding: 0 4px;
                border-radius: 4px;
                font-size: 10px;
                font-weight: 700;
                line-height: 16px;
                color: #fff;
                background: var(--color-brand);
            }
            .tag.admin {
                background: var(--color-upvote);
            }
        `,
    ];

    render() {
        if (!this.kind)
            return nothing;
        return html`<span class="tag ${this.kind}" title=${`Posted as ${this.kind}`}>${DISTINGUISHED_LABELS[this.kind]}</span>`;
    }
}

// Present on every post; labels the few that link to a partner's content.
export class TlAffiliateTag extends TlElement {
    static properties = {
        brand: {},
    };

    static styles = [
        baseStyles,
        css`
            :host {
                display: contents;
            }
            .tag {
                font-size: 12px;
                color: var(--color-tone-2);
            }
        `,
    ];

    render() {
        if (!this.brand)
            return nothing;
        return html`<span class="tag">· Partner content from ${this.brand}</span>`;
    }
}

/**
 * Wraps a server-rendered image and tracks when it has loaded and when it
 * has scrolled near the viewport. It renders nothing and has no shadow
 * root, so the image stays where the server put it.
 */
export class TlImageObserver extends TlElement {
    static properties = {
        loaded: { type: Boolean, reflect: true },
        visible: { type: Boolean, reflect: true },
    };

    #services = this.consume(servicesContext);
    #image = null;

    createRenderRoot() {
        return this;
    }

    connectedCallback() {
        super.connectedCallback();
        this.#image = this.querySelector("img");
        if (!this.#image)
            return;
        if (this.#image.complete)
            this.loaded = true;
        else
            this.#image.addEventListener("load", this.#onLoad, { once: true });
        this.#services.value.viewport.observe(this.#image, this.#onVisible, 0.5);
    }

    disconnectedCallback() {
        super.disconnectedCallback();
        if (!this.#image)
            return;
        this.#image.removeEventListener("load", this.#onLoad);
        this.#services.value?.viewport.unobserve(this.#image);
    }

    #onLoad = () => {
        this.loaded = true;
    };

    #onVisible = () => {
        this.visible = true;
    };

    render() {
        return nothing;
    }
}

// Shows its content when the named feature is enabled, else the fallback slot.
export class TlFeature extends TlElement {
    static properties = {
        feature: {},
    };

    static styles = [
        baseStyles,
        css`
            :host {
                display: contents;
            }
        `,
    ];

    #experiments = this.consume(experimentsContext);

    render() {
        return this.#experiments.value.features[this.feature] ? html`<slot></slot>` : html`<slot name="fallback"></slot>`;
    }
}
