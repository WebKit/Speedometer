import { css, html, nothing } from "lit";
import { styleMap } from "lit/directives/style-map.js";
import { TlElement } from "../core/base.js";
import { localeContext } from "../core/contexts.js";
import { icon } from "../core/icons.js";
import { baseStyles, buttonStyles } from "../core/styles.js";

const overlayButtonStyles = css`
    .overlay-button {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: 32px;
        border-radius: 999px;
        color: #fff;
        background: rgb(0 0 0 / 0.55);
        --icon-size: 18px;
    }
    .overlay-button:hover {
        background: rgb(0 0 0 / 0.75);
    }
`;

/**
 * An image post: the picture over a blurred copy of itself that fills the
 * frame, with an expand button.
 */
export class TlZoomableImage extends TlElement {
    static properties = {
        width: { type: Number },
        height: { type: Number },
        expanded: { type: Boolean, reflect: true },
        source: { state: true },
    };

    static styles = [
        baseStyles,
        overlayButtonStyles,
        css`
            :host {
                display: block;
            }
            .frame {
                position: relative;
                display: flex;
                justify-content: center;
                overflow: hidden;
                max-height: 540px;
            }
            .backdrop {
                position: absolute;
                inset: -24px;
                background-size: cover;
                background-position: center;
                filter: blur(24px) brightness(0.8);
            }
            ::slotted(img) {
                position: relative;
            }
            .overlay-button {
                position: absolute;
                right: 8px;
                bottom: 8px;
            }
            :host([expanded]) .frame {
                max-height: none;
            }
        `,
    ];

    connectedCallback() {
        super.connectedCallback();
        this.source = this.querySelector("img")?.getAttribute("src");
    }

    render() {
        const ratio = this.width && this.height ? `${this.width} / ${this.height}` : "auto";
        return html`<div class="frame" style=${styleMap({ aspectRatio: this.expanded ? ratio : "auto" })}>
            ${this.source ? html`<div class="backdrop" style=${styleMap({ backgroundImage: `url("${this.source}")` })}></div>` : nothing}
            <slot></slot>
            <button class="overlay-button" aria-label=${this.expanded ? "Collapse image" : "Expand image"} @click=${this.#toggle}>${icon(this.expanded ? "close" : "fullscreen")}</button>
        </div>`;
    }

    #toggle(event) {
        event.stopPropagation();
        this.expanded = !this.expanded;
        this.track("click", this.expanded ? "expand_image" : "collapse_image");
    }
}

export class TlGallery extends TlElement {
    static properties = {
        count: { type: Number },
        index: { state: true },
    };

    static styles = [
        baseStyles,
        overlayButtonStyles,
        css`
            :host {
                display: block;
            }
            .viewport {
                position: relative;
                overflow: hidden;
            }
            .track {
                display: flex;
                transition: transform 0.25s ease-out;
            }
            ::slotted(figure) {
                flex: 0 0 100%;
            }
            .overlay-button {
                position: absolute;
                top: 50%;
                margin-top: -16px;
            }
            .prev {
                left: 8px;
            }
            .next {
                right: 8px;
            }
            .counter {
                position: absolute;
                top: 8px;
                right: 8px;
                padding: 2px 8px;
                border-radius: 999px;
                font-size: 12px;
                color: #fff;
                background: rgb(0 0 0 / 0.55);
            }
            .dots {
                position: absolute;
                bottom: 8px;
                left: 0;
                right: 0;
                display: flex;
                justify-content: center;
                gap: 4px;
            }
            .dot {
                width: 6px;
                height: 6px;
                border-radius: 50%;
                background: rgb(255 255 255 / 0.5);
            }
            .dot.current {
                background: #fff;
            }
        `,
    ];

    constructor() {
        super();
        this.index = 0;
    }

    render() {
        const dots = [];
        for (let i = 0; i < this.count; i++)
            dots.push(html`<span class="dot ${i === this.index ? "current" : ""}"></span>`);
        return html`<div class="viewport" role="region" aria-roledescription="carousel" aria-label=${`Gallery, ${this.count} images`}>
            <div class="track" style=${styleMap({ transform: `translateX(${-100 * this.index}%)` })}><slot name="slide"></slot></div>
            ${this.index > 0 ? html`<button class="overlay-button prev" aria-label="Previous image" @click=${() => this.#go(-1)}>${icon("chevronLeft")}</button>` : nothing}
            ${this.index < this.count - 1 ? html`<button class="overlay-button next" aria-label="Next image" @click=${() => this.#go(1)}>${icon("chevronRight")}</button>` : nothing}
            <span class="counter">${this.index + 1}/${this.count}</span>
            <div class="dots" aria-hidden="true">${dots}</div>
        </div>`;
    }

    #go(step) {
        this.index = Math.max(0, Math.min(this.count - 1, this.index + step));
        this.track("click", "gallery_navigate", { index: this.index });
    }
}

export class TlProgressBar extends TlElement {
    static properties = {
        value: { type: Number },
        max: { type: Number },
        label: {},
    };

    static styles = [
        baseStyles,
        css`
            :host {
                display: block;
                flex: 1;
                min-width: 40px;
            }
            .track {
                position: relative;
                height: 4px;
                border-radius: 2px;
                background: rgb(255 255 255 / 0.35);
            }
            .fill {
                position: absolute;
                inset: 0 auto 0 0;
                border-radius: 2px;
                background: #fff;
            }
            .thumb {
                position: absolute;
                top: 50%;
                width: 12px;
                height: 12px;
                margin: -6px 0 0 -6px;
                border-radius: 50%;
                background: #fff;
            }
        `,
    ];

    render() {
        const percent = this.max ? (100 * this.value) / this.max : 0;
        return html`<div class="track" role="slider" aria-label=${this.label} aria-valuemin="0" aria-valuemax=${this.max} aria-valuenow=${this.value} tabindex="0">
            <div class="fill" style=${styleMap({ width: `${percent}%` })}></div>
            <div class="thumb" style=${styleMap({ left: `${percent}%` })}></div>
        </div>`;
    }
}

export class TlCurrentTime extends TlElement {
    static properties = {
        current: { type: Number },
        duration: { type: Number },
    };

    static styles = [
        baseStyles,
        css`
            :host {
                display: inline;
                font-size: 12px;
                font-variant-numeric: tabular-nums;
                white-space: nowrap;
            }
        `,
    ];

    #locale = this.consume(localeContext);

    render() {
        const locale = this.#locale.value;
        return html`${locale.duration(this.current)} / ${locale.duration(this.duration)}`;
    }
}

/**
 * The controls of a video post. No video is loaded; the poster and the
 * player chrome are what a feed renders until playback starts.
 */
export class TlPlayer extends TlElement {
    static properties = {
        duration: { type: Number },
        width: { type: Number },
        height: { type: Number },
        playing: { state: true },
        muted: { state: true },
        captions: { state: true },
        position: { state: true },
    };

    static styles = [
        baseStyles,
        buttonStyles,
        overlayButtonStyles,
        css`
            :host {
                display: block;
                color: #fff;
            }
            .frame {
                position: relative;
            }
            .play {
                position: absolute;
                top: 50%;
                left: 50%;
                width: 64px;
                height: 64px;
                margin: -32px 0 0 -32px;
                --icon-size: 28px;
            }
            .controls {
                position: absolute;
                inset: auto 0 0 0;
                display: flex;
                align-items: center;
                gap: 8px;
                padding: 8px 12px;
                background: linear-gradient(transparent, rgb(0 0 0 / 0.7));
            }
            .controls button {
                display: flex;
                padding: 4px;
                border-radius: 4px;
                --icon-size: 20px;
            }
            .controls button:hover {
                background: rgb(255 255 255 / 0.15);
            }
            .volume {
                display: flex;
                align-items: center;
                gap: 4px;
                width: 96px;
            }
            .captions[aria-pressed="true"] {
                box-shadow: inset 0 -2px 0 var(--color-brand);
            }
            video {
                display: none;
            }
        `,
    ];

    constructor() {
        super();
        this.playing = false;
        this.muted = true;
        this.captions = false;
        this.position = 0;
    }

    render() {
        return html`<div class="frame">
            <slot name="poster"></slot>
            <video muted playsinline preload="none" aria-hidden="true"></video>
            ${this.playing ? nothing : html`<button class="overlay-button play" aria-label="Play video" @click=${this.#togglePlay}>${icon("play", true)}</button>`}
            <div class="controls">
                <button aria-label=${this.playing ? "Pause" : "Play"} @click=${this.#togglePlay}>${icon(this.playing ? "pause" : "play", !this.playing)}</button>
                <tl-progress-bar label="Seek" value=${this.position} max=${this.duration}></tl-progress-bar>
                <tl-current-time current=${this.position} duration=${this.duration}></tl-current-time>
                <button class="captions" aria-label="Captions" aria-pressed=${String(this.captions)} @click=${this.#toggleCaptions}>${icon("captions")}</button>
                <div class="volume">
                    <button aria-label=${this.muted ? "Unmute" : "Mute"} @click=${this.#toggleMute}>${icon("volume")}</button>
                    <tl-progress-bar label="Volume" value=${this.muted ? 0 : 80} max="100"></tl-progress-bar>
                </div>
                <button aria-label="Settings">${icon("settings")}</button>
                <button aria-label="Full screen">${icon("fullscreen")}</button>
            </div>
        </div>`;
    }

    #togglePlay(event) {
        event.stopPropagation();
        this.playing = !this.playing;
        this.track("click", this.playing ? "play" : "pause");
    }

    #toggleMute(event) {
        event.stopPropagation();
        this.muted = !this.muted;
    }

    #toggleCaptions(event) {
        event.stopPropagation();
        this.captions = !this.captions;
    }
}
