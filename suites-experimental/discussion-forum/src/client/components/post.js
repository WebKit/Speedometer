import { css, html, nothing } from "lit";
import { TlElement } from "../core/base.js";
import { experimentsContext, localeContext, servicesContext, sessionContext } from "../core/contexts.js";
import { TooltipController, scheduleMeasurement } from "../core/controllers.js";
import { icon } from "../core/icons.js";
import { startCelebration } from "./primitives.js";
import { baseStyles, buttonStyles, partialMenuStyles } from "../core/styles.js";

export class TlPost extends TlElement {
    static properties = {
        postTitle: { attribute: "post-title" },
        author: {},
        communityName: { attribute: "community-name" },
        score: { type: Number },
        commentCount: { type: Number, attribute: "comment-count" },
        awardCount: { type: Number, attribute: "award-count" },
        postType: { attribute: "post-type" },
        permalink: {},
        viewContext: { attribute: "view-context" },
        createdTimestamp: { attribute: "created-timestamp" },
        feedIndex: { type: Number, attribute: "feed-index" },
        upvoteRatio: { type: Number, attribute: "upvote-ratio" },
        spoiler: { type: Boolean },
        originalContent: { type: Boolean, attribute: "original-content" },
        locked: { type: Boolean },
        spoilerRevealed: { state: true },
    };

    static styles = [
        baseStyles,
        css`
            :host {
                display: block;
                contain: layout;
            }
            .header {
                display: flex;
                align-items: center;
                gap: 8px;
                min-height: 32px;
                position: relative;
            }
            .spacer {
                flex: 1;
            }
            .tags {
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                gap: 6px;
                position: relative;
                z-index: 1;
            }
            .content {
                position: relative;
            }
            .spoiler-cover {
                position: absolute;
                inset: 0;
                z-index: 2;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 16px;
                backdrop-filter: blur(24px);
                -webkit-backdrop-filter: blur(24px);
                background: rgb(0 0 0 / 0.35);
            }
            .spoiler-cover button {
                padding: 8px 16px;
                border-radius: 999px;
                font-size: 14px;
                font-weight: 600;
                color: #fff;
                background: rgb(0 0 0 / 0.6);
            }
            :host([view-context="post-detail"]) .header {
                min-height: 40px;
            }
        `,
    ];

    #services = this.consume(servicesContext);
    #experiments = this.consume(experimentsContext);

    connectedCallback() {
        super.connectedCallback();
        this.#services.value.viewport.observe(this, () => this.track("view", "post", { key: `${this.viewContext}:${this.id}` }));
    }

    disconnectedCallback() {
        super.disconnectedCallback();
        this.#services.value?.viewport.unobserve(this);
    }

    render() {
        const experiments = this.#experiments.value;
        const hideSpoiler = this.spoiler && !this.spoilerRevealed;
        return html`
            <div class="header">
                <slot name="credit-bar"></slot>
                <span class="spacer"></span>
                <slot name="join"></slot>
                <slot name="overflow"></slot>
            </div>
            <slot name="title"></slot>
            <div class="tags"><slot name="tags"></slot><slot name="flair"></slot></div>
            <div class="content">
                <slot name="text-body"></slot>
                <slot name="media"></slot>
                ${hideSpoiler ? html`<div class="spoiler-cover"><button @click=${this.#revealSpoiler}>View spoiler</button></div>` : nothing}
            </div>
            <tl-action-bar
                thing-id=${this.id}
                score=${this.score}
                comment-count=${this.commentCount}
                award-count=${this.awardCount}
                permalink=${this.permalink}
                view=${this.viewContext}
                ?locked=${this.locked}
                ?show-awards=${experiments.showAwards}
            ></tl-action-bar>
            <slot name="full-post-link"></slot>
        `;
    }

    #revealSpoiler(event) {
        event.stopPropagation();
        this.spoilerRevealed = true;
        this.track("click", "spoiler");
    }
}

export class TlActionBar extends TlElement {
    static properties = {
        thingId: { attribute: "thing-id" },
        score: { type: Number },
        commentCount: { type: Number, attribute: "comment-count" },
        awardCount: { type: Number, attribute: "award-count" },
        permalink: {},
        view: {},
        locked: { type: Boolean },
        showAwards: { type: Boolean, attribute: "show-awards" },
    };

    static styles = [
        baseStyles,
        buttonStyles,
        partialMenuStyles,
        css`
            :host {
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                gap: 12px;
                padding: 8px 0 4px;
                position: relative;
                z-index: 1;
            }
            a.button {
                text-decoration: none;
            }
        `,
    ];

    #locale = this.consume(localeContext);

    render() {
        const t = this.#locale.value.t;
        return html`
            <tl-vote-buttons thing-id=${this.thingId} score=${this.score} kind="post"></tl-vote-buttons>
            <a class="button" href=${this.permalink} aria-label=${t("post.goToComments", { count: this.commentCount })} data-post-click-location="comments-button" @click=${this.#onComments}>
                ${icon("comment")}
                <tl-number number=${this.commentCount}></tl-number>
                <tl-sr-text>${t("post.comments", { count: this.commentCount })}</tl-sr-text>
            </a>
            ${this.showAwards ? html`<tl-award-button thing-id=${this.thingId} count=${this.awardCount}></tl-award-button>` : nothing}
            <tl-share-button thing-id=${this.thingId} kind="post"></tl-share-button>
        `;
    }

    #onComments() {
        this.track("click", "comments");
    }
}

const VOTE_CLASSES = { 1: "up", 0: "", "-1": "down" };
const VOTE_STATES = { 1: "vote.state.up", 0: "vote.state.none", "-1": "vote.state.down" };

export class TlVoteButtons extends TlElement {
    static properties = {
        thingId: { attribute: "thing-id" },
        score: { type: Number },
        size: {},
        kind: {},
        vote: { state: true },
    };

    static styles = [
        baseStyles,
        css`
            :host {
                display: inline-flex;
            }
            .vote {
                position: relative;
                display: inline-flex;
                align-items: center;
                height: 32px;
                border-radius: 999px;
                background: var(--color-secondary-background);
                color: var(--color-tone-1);
                font-size: 12px;
                font-weight: 600;
            }
            :host([size="small"]) .vote {
                background: transparent;
            }
            .vote.up {
                color: #fff;
                background: var(--color-upvote);
            }
            .vote.down {
                color: #fff;
                background: var(--color-downvote);
            }
            button {
                display: flex;
                align-items: center;
                justify-content: center;
                width: 32px;
                height: 32px;
                border-radius: 999px;
            }
            button:hover {
                color: var(--color-upvote);
                background: var(--color-secondary-background-hover);
            }
            button.down:hover {
                color: var(--color-downvote);
            }
            .vote.up button,
            .vote.down button {
                color: inherit;
            }
            .score {
                min-width: 16px;
                text-align: center;
            }
        `,
    ];

    #session = this.consume(sessionContext);
    #experiments = this.consume(experimentsContext);
    #locale = this.consume(localeContext);
    tooltip = new TooltipController(this);
    tooltipVisible = false;

    connectedCallback() {
        super.connectedCallback();
        this.vote = this.#session.value.votes.get(this.thingId) || 0;
    }

    render() {
        const vote = this.vote;
        const t = this.#locale.value.t;
        const kind = this.kind || "comment";
        return html`<div class="vote ${VOTE_CLASSES[vote]}" role="group" aria-label=${t("post.score", { count: this.score + vote, state: t(VOTE_STATES[vote]) })}>
            <button class="up" aria-label=${t("action.upvote")} aria-pressed=${String(vote === 1)} data-vote="up" @click=${() => this.#cast(1)}>
                ${icon("upvote", vote === 1)}
                <tl-sr-text>${t("action.upvote")}</tl-sr-text>
            </button>
            <span class="score"><tl-number number=${this.score + vote}></tl-number></span>
            <button class="down" aria-label=${t("action.downvote")} aria-pressed=${String(vote === -1)} data-vote="down" @click=${() => this.#cast(-1)}>
                ${icon("downvote", vote === -1)}
                <tl-sr-text>${t("action.downvote")}</tl-sr-text>
            </button>
            <tl-vote-burst></tl-vote-burst>
            ${this.tooltipVisible ? html`<tl-tooltip>${t("tooltip.vote", { direction: t("action.upvote"), kind })}</tl-tooltip>` : nothing}
        </div>`;
    }

    async #cast(direction) {
        this.vote = this.vote === direction ? 0 : direction;
        this.#session.value.votes.set(this.thingId, this.vote);
        this.track("click", direction === 1 ? "upvote" : "downvote", { vote: this.vote });
        if (!this.vote || !this.#experiments.value.voteAnimation)
            return;
        await this.updateComplete;
        const particles = await this.renderRoot.querySelector("tl-vote-burst").fire(direction);
        const target = this.renderRoot.querySelector(direction === 1 ? ".up .icon" : ".down .icon");
        const bounce = target.animate([{ transform: "translateY(0) scale(1)" }, { transform: `translateY(${direction === 1 ? -3 : 3}px) scale(1.3)` }, { transform: "translateY(0) scale(1)" }], { duration: 300, easing: "ease-out" });
        startCelebration([bounce, ...particles]);
    }
}

export class TlAwardButton extends TlElement {
    static properties = {
        thingId: { attribute: "thing-id" },
        count: { type: Number },
        size: {},
    };

    static styles = [
        baseStyles,
        buttonStyles,
        css`
            :host {
                position: relative;
                display: inline-flex;
            }
        `,
    ];

    #locale = this.consume(localeContext);
    tooltip = new TooltipController(this);
    tooltipVisible = false;

    render() {
        const t = this.#locale.value.t;
        return html`<button class="button ${this.size === "small" ? "plain small" : ""}" aria-label=${t("action.award")} @click=${this.#onClick}>
                ${icon("award")} ${this.count ? html`<tl-number number=${this.count}></tl-number>` : nothing}
                <tl-sr-text>${t("award.count", { count: this.count || 0 })}</tl-sr-text>
            </button>
            ${this.tooltipVisible ? html`<tl-tooltip>${t("action.award")}</tl-tooltip>` : nothing}`;
    }

    #onClick() {
        this.track("click", "award");
    }
}

export class TlJoinButton extends TlElement {
    static properties = {
        community: {},
        communityId: { attribute: "community-id" },
        size: {},
        joined: { state: true },
    };

    static styles = [
        baseStyles,
        buttonStyles,
        css`
            :host {
                display: inline-flex;
                position: relative;
                z-index: 1;
            }
            .button.joined {
                color: var(--color-tone-1);
                background: transparent;
                box-shadow: inset 0 0 0 1px var(--color-tone-3);
            }
        `,
    ];

    #session = this.consume(sessionContext);
    #locale = this.consume(localeContext);

    connectedCallback() {
        super.connectedCallback();
        this.joined = this.#session.value.joined.has(this.community);
    }

    render() {
        const t = this.#locale.value.t;
        return html`<button class="button primary small ${this.joined ? "joined" : ""}" aria-pressed=${String(this.joined)} data-community=${this.community} @click=${this.#toggle}>${t(this.joined ? "action.joined" : "action.join")}</button>`;
    }

    #toggle() {
        this.joined = !this.joined;
        const joined = this.#session.value.joined;
        if (this.joined)
            joined.add(this.community);
        else
            joined.delete(this.community);
        this.track("click", this.joined ? "join" : "leave", { community: this.community });
    }
}

/**
 * A post body. In the feed it is clamped, and once rendered it measures
 * whether the text overflows to decide on a "Read more" button.
 */
export class TlTextBody extends TlElement {
    static properties = {
        view: {},
        expanded: { state: true },
        overflowing: { state: true },
    };

    #locale = this.consume(localeContext);

    static styles = [
        baseStyles,
        css`
            :host {
                display: block;
            }
            .clamp {
                position: relative;
                overflow: hidden;
            }
            :host([view="feed"]) .clamp:not(.expanded) {
                max-height: 120px;
            }
            .clamp.overflowing:not(.expanded)::after {
                content: "";
                position: absolute;
                inset: auto 0 0 0;
                height: 32px;
                background: linear-gradient(transparent, var(--color-surface));
            }
            .more {
                margin-top: 4px;
                font-size: 12px;
                font-weight: 600;
                color: var(--color-link);
            }
        `,
    ];

    render() {
        return html`<div class="clamp ${this.overflowing ? "overflowing" : ""} ${this.expanded ? "expanded" : ""}"><slot></slot></div>
            ${this.overflowing && !this.expanded ? html`<button class="more" @click=${this.#expand}>${this.#locale.value.t("action.readMore")}</button>` : nothing}`;
    }

    firstUpdated() {
        if (this.view !== "feed")
            return;
        scheduleMeasurement(() => {
            const clamp = this.renderRoot.firstElementChild;
            this.overflowing = clamp.scrollHeight > clamp.clientHeight + 1;
        });
    }

    #expand(event) {
        event.stopPropagation();
        this.expanded = true;
        this.track("click", "read_more");
    }
}

export class TlBackButton extends TlElement {
    static properties = {
        label: {},
    };

    static styles = [
        baseStyles,
        buttonStyles,
        css`
            :host {
                display: inline-flex;
            }
            .button {
                --icon-size: 20px;
            }
        `,
    ];

    #locale = this.consume(localeContext);

    render() {
        return html`<button class="button icon-only" aria-label=${this.label || this.#locale.value.t("action.back")} @click=${this.#onClick}>${icon("back")}</button>`;
    }

    #onClick() {
        this.track("click", "back");
        this.dispatchEvent(new CustomEvent("tl-navigate-back", { bubbles: true, composed: true }));
    }
}
