const BATCH_SIZE = 20;

/**
 * Collects interaction and impression events, enriches them with the
 * context of the thing they happened on, and "sends" them in batches. The
 * batch is serialized and checksummed like a real beacon payload, then
 * dropped.
 */
export class Telemetry {
    #queue = [];
    #sequence = 0;
    #seen = new Set();
    checksum = 0;
    batches = 0;

    constructor(base) {
        this.base = base;
    }

    send(event) {
        this.#queue.push({ ...this.base, ...event, sequence: ++this.#sequence });
        if (this.#queue.length >= BATCH_SIZE)
            this.flush();
    }

    // Impressions are only logged once per thing and view.
    impression(key, event) {
        if (this.#seen.has(key))
            return;
        this.#seen.add(key);
        this.send({ ...event, action: "view" });
    }

    flush() {
        if (!this.#queue.length)
            return;
        const body = JSON.stringify({ client: "threadline-web", events: this.#queue });
        let hash = this.checksum;
        for (let i = 0; i < body.length; i++)
            hash = (Math.imul(hash, 31) + body.charCodeAt(i)) | 0;
        this.checksum = hash;
        this.batches++;
        this.#queue = [];
    }
}

const POST_FIELDS = ["id", "community-name", "community-id", "post-type", "feed-index", "author", "view-context", "score", "comment-count"];
const COMMENT_FIELDS = ["thing-id", "post-id", "parent-id", "depth", "author", "score"];

function pick(element, fields) {
    const out = {};
    for (const field of fields) {
        const value = element.getAttribute(field);
        if (value !== null)
            out[field] = value;
    }
    return out;
}

// Finds the post and comment an event came from by walking its composed path.
export function describeEvent(event) {
    const detail = { ...event.detail };
    for (const node of event.composedPath()) {
        if (node.nodeType !== Node.ELEMENT_NODE)
            continue;
        if (!detail.comment && node.localName === "tl-comment")
            detail.comment = pick(node, COMMENT_FIELDS);
        else if (!detail.post && node.localName === "tl-post")
            detail.post = pick(node, POST_FIELDS);
        else if (!detail.source && node.hasAttribute("telemetry-source"))
            detail.source = node.getAttribute("telemetry-source");
    }
    return detail;
}
