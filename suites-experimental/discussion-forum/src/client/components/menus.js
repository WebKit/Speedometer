import { css, html, nothing } from "lit";
import { TlElement } from "../core/base.js";
import { localeContext } from "../core/contexts.js";
import { TooltipController } from "../core/controllers.js";
import { icon } from "../core/icons.js";
import { baseStyles, buttonStyles, menuStyles, partialMenuStyles } from "../core/styles.js";

/**
 * A trigger button followed by a `tl-popper`. Opening listens for outside
 * pointer presses and Escape to close again.
 */
export class TlDropdownBase extends TlElement {
    static properties = {
        open: { type: Boolean, reflect: true },
        align: {},
    };

    static styles = [
        baseStyles,
        buttonStyles,
        menuStyles,
        partialMenuStyles,
        css`
            :host {
                position: relative;
                display: inline-flex;
            }
        `,
    ];

    locale = this.consume(localeContext);
    tooltip = new TooltipController(this);
    tooltipVisible = false;

    get menuNoun() {
        return "menu";
    }

    disconnectedCallback() {
        super.disconnectedCallback();
        this.close();
    }

    toggle() {
        if (this.open)
            this.close();
        else
            this.show();
    }

    show() {
        if (this.open)
            return;
        this.open = true;
        this.tooltipVisible = false;
        document.addEventListener("pointerdown", this.#onOutsidePointer, true);
        document.addEventListener("keydown", this.#onKeyDown);
        this.track("open", this.menuNoun);
    }

    close() {
        if (!this.open)
            return;
        this.open = false;
        document.removeEventListener("pointerdown", this.#onOutsidePointer, true);
        document.removeEventListener("keydown", this.#onKeyDown);
    }

    #onOutsidePointer = (event) => {
        if (!event.composedPath().includes(this))
            this.close();
    };

    #onKeyDown = (event) => {
        if (event.key === "Escape")
            this.close();
    };

    onTriggerKeyDown(event) {
        if (event.key === "ArrowDown" && !this.open) {
            event.preventDefault();
            this.show();
        }
    }

    renderTooltip(label) {
        return this.tooltipVisible && !this.open ? html`<tl-tooltip>${label}</tl-tooltip>` : nothing;
    }
}

const OVERFLOW_ITEMS = {
    post: [
        ["save", "Save"],
        ["hide", "Hide"],
        ["bell", "Follow post"],
        ["report", "Report"],
    ],
    comment: [
        ["save", "Save"],
        ["bell", "Follow comment"],
        ["report", "Report"],
    ],
    header: [
        ["user", "Log In / Sign Up"],
        ["sparkle", "Advertise on Threadline"],
        ["info", "Help Center"],
        ["settings", "Settings"],
    ],
};

export class TlOverflowMenu extends TlDropdownBase {
    static properties = {
        kind: {},
        thingId: { attribute: "thing-id" },
        label: {},
    };

    // The items are only rendered once the menu has been opened.
    #rendered = false;

    constructor() {
        super();
        this.align = "end";
    }

    render() {
        if (this.open)
            this.#rendered = true;
        const label = this.label || this.locale.value.t("action.more");
        const items = OVERFLOW_ITEMS[this.kind] || OVERFLOW_ITEMS.post;
        return html`<button class="trigger button plain icon-only" aria-label=${label} aria-haspopup="menu" aria-expanded=${String(this.open)} data-thing=${this.thingId ?? ""} @click=${this.toggle} @keydown=${this.onTriggerKeyDown}>
                ${icon("ellipsis")}
            </button>
            <tl-popper ?open=${this.open} align="end" role="menu">
                ${this.#rendered ? items.map(([name, text]) => html`<button class="menu-item" role="menuitem" @click=${() => this.#select(text)}>${icon(name)}<span>${text}</span></button>`) : nothing}
            </tl-popper>
            ${this.renderTooltip(label)}`;
    }

    #select(label) {
        this.track("click", "overflow_item", { label });
        this.close();
    }
}

/**
 * Sort picker whose trigger label and items come from the server markup.
 * Picking an item fires `tl-sort-change`.
 */
export class TlSortDropdown extends TlDropdownBase {
    static properties = {
        value: {},
        label: {},
    };

    static styles = [
        ...TlDropdownBase.styles,
        css`
            .trigger {
                display: inline-flex;
                align-items: center;
                gap: 4px;
                height: 32px;
                padding: 0 10px;
                border-radius: 999px;
                font-size: 12px;
                font-weight: 600;
                color: var(--color-tone-2);
            }
            .trigger:hover {
                background: var(--color-surface-hover);
                color: var(--color-tone-1);
            }
            :host([open]) .trigger .icon {
                transform: rotate(180deg);
            }
        `,
    ];

    get menuNoun() {
        return "sort";
    }

    constructor() {
        super();
        this.addEventListener("click", this.#onItemClick);
    }

    #onItemClick = (event) => {
        const item = event.target.closest?.("li[data-value]");
        if (!item || !this.contains(item))
            return;
        this.select(item.dataset.value, item.textContent.trim());
    };

    select(value, label) {
        this.close();
        if (value === this.value)
            return;
        this.value = value;
        this.querySelector('[slot="selected"]').textContent = label;
        for (const item of this.querySelectorAll("li[data-value]")) {
            const menuItem = item.firstElementChild;
            if (item.dataset.value === value)
                menuItem.setAttribute("aria-checked", "true");
            else
                menuItem.removeAttribute("aria-checked");
        }
        this.track("click", "sort", { value });
        this.dispatchEvent(new CustomEvent("tl-sort-change", { bubbles: true, composed: true, detail: { value, source: this.id } }));
    }

    render() {
        return html`<button class="trigger" aria-haspopup="menu" aria-expanded=${String(this.open)} aria-label=${this.label} @click=${this.toggle} @keydown=${this.onTriggerKeyDown}>
                <slot name="selected"></slot>
                ${icon("chevronDown")}
            </button>
            <tl-popper ?open=${this.open}><slot name="items"></slot></tl-popper>`;
    }
}

/**
 * The share menu is a server partial, requested the first time the menu
 * opens and rendered into the popper.
 */
export class TlShareButton extends TlDropdownBase {
    static properties = {
        thingId: { attribute: "thing-id" },
        kind: {},
        size: {},
    };

    get menuNoun() {
        return "share";
    }

    show() {
        super.show();
        this.renderRoot.querySelector("tl-partial")?.load();
    }

    render() {
        const t = this.locale.value.t;
        return html`<button
                class="trigger button ${this.size === "small" ? "plain small" : ""}"
                aria-label=${t("share.label", { kind: this.kind || "post" })}
                aria-haspopup="menu"
                aria-expanded=${String(this.open)}
                @click=${this.toggle}
                @keydown=${this.onTriggerKeyDown}
            >
                ${icon("share")}
                <span>${t("action.share")}</span>
            </button>
            <tl-popper ?open=${this.open}>
                <tl-partial name="share-menu" loading="manual" src=${`/svc/share-menu?thing=${this.thingId}`}><tl-loader slot="loading" size="small"></tl-loader></tl-partial>
            </tl-popper>
            ${this.renderTooltip(t("share.label", { kind: this.kind || "post" }))}`;
    }
}

export class TlViewSwitcher extends TlDropdownBase {
    static properties = {
        value: {},
    };

    constructor() {
        super();
        this.align = "end";
    }

    get menuNoun() {
        return "view_switcher";
    }

    render() {
        const options = [
            ["image", "card", "Card"],
            ["menu", "compact", "Compact"],
        ];
        return html`<button class="trigger button plain" aria-label="Change post view" aria-haspopup="menu" aria-expanded=${String(this.open)} @click=${this.toggle} @keydown=${this.onTriggerKeyDown}>
                ${icon(this.value === "compact" ? "menu" : "image")} ${icon("chevronDown")}
            </button>
            <tl-popper ?open=${this.open} align="end" role="menu">
                ${options.map(([name, value, label]) => html`<button class="menu-item" role="menuitemradio" aria-checked=${String(this.value === value)} @click=${() => this.#select(value)}>${icon(name)}<span>${label}</span></button>`)}
            </tl-popper>`;
    }

    #select(value) {
        this.value = value;
        this.track("click", "view_switcher", { value });
        this.close();
    }
}
