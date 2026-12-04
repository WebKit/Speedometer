import { FEED_PAGES } from "../data/generate.js";
import { COMMENT_SORTS } from "../data/words.js";
import { TOP_LEVEL_FIRST_PAGE, TOP_LEVEL_PAGE, renderReplies, renderTopLevelPage } from "./comments.js";
import { renderFeedPage, renderHome, renderHovercard, renderPostPage, renderShareMenu, renderShell } from "./pages.js";

/**
 * Stands in for the site's server: it answers partial-HTML requests from
 * the page. Responses the benchmark flow can ask for are rendered up front,
 * so the measured steps only pay for receiving and parsing them, as they
 * would for a network response.
 */
export class ForumServer {
    #data;
    #cache = new Map();
    #channel = new MessageChannel();
    #pending = [];

    constructor(data) {
        this.#data = data;
        // Responses arrive one task apiece, in request order.
        this.#channel.port1.onmessage = () => {
            const { resolve, html } = this.#pending.shift();
            resolve(html);
        };
    }

    renderShell() {
        return renderShell(this.#data);
    }

    prerender() {
        const data = this.#data;
        this.#warm("/svc/home");
        for (let page = 2; page <= FEED_PAGES; page++)
            this.#warm(`/svc/feed?page=${page}`);
        const post = data.featuredPost;
        const tree = data.getCommentTree(post);
        this.#warm(`/svc/post/${post.shortId}`);
        for (const { value: sort } of COMMENT_SORTS) {
            this.#warm(`/svc/comments/${post.shortId}?sort=${sort}`);
            for (let offset = TOP_LEVEL_FIRST_PAGE; offset < tree.topLevel.length; offset += TOP_LEVEL_PAGE)
                this.#warm(`/svc/more-comments/${post.shortId}?sort=${sort}&offset=${offset}`);
        }
        for (const feedPost of data.posts)
            this.#warm(`/svc/share-menu?thing=${feedPost.id}`);
    }

    #warm(url) {
        this.#cache.set(url, this.#render(url));
    }

    // Replies URLs are only known once a page has been rendered, so they are
    // cached as their parent page's markup references them.
    #warmReferencedReplies(html) {
        const pattern = /src="(\/svc\/replies\/[^"]+)"/g;
        for (const match of html.matchAll(pattern)) {
            const url = match[1].replace(/&amp;/g, "&");
            if (!this.#cache.has(url))
                this.#warm(url);
        }
    }

    #render(url) {
        const data = this.#data;
        const parsed = new URL(url, "https://threadline.example");
        const parts = parsed.pathname.split("/").filter(Boolean);
        const query = parsed.searchParams;
        const sort = query.get("sort") || "best";
        let html = "";
        switch (parts[1]) {
            case "home":
                html = renderHome(data);
                break;
            case "feed":
                html = renderFeedPage(data, Number(query.get("page")));
                break;
            case "post": {
                const post = data.getPost(parts[2]);
                html = post ? renderPostPage(data, post, sort) : "";
                break;
            }
            case "comments": {
                const post = data.getPost(parts[2]);
                html = renderTopLevelPage(post, data.getCommentTree(post), sort, 0, TOP_LEVEL_FIRST_PAGE);
                break;
            }
            case "more-comments": {
                const post = data.getPost(parts[2]);
                html = renderTopLevelPage(post, data.getCommentTree(post), sort, Number(query.get("offset")), TOP_LEVEL_PAGE);
                break;
            }
            case "replies": {
                const post = data.getPost(parts[2]);
                html = renderReplies(post, data.getCommentTree(post), parts[3], sort, Number(query.get("offset")));
                break;
            }
            case "share-menu":
                html = renderShareMenu(query.get("thing"));
                break;
            case "hovercard":
                html = renderHovercard(data, parts[2], parts[3]);
                break;
        }
        this.#warmReferencedReplies(html);
        return html;
    }

    fetch(url) {
        let html = this.#cache.get(url);
        if (html === undefined) {
            html = this.#render(url);
            this.#cache.set(url, html);
        }
        return new Promise((resolve) => {
            this.#pending.push({ resolve, html });
            this.#channel.port2.postMessage(null);
        });
    }
}
