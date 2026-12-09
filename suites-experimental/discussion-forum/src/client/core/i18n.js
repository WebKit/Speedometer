// A small ICU-style message formatter: `{name}` placeholders and
// `{count, plural, one {...} other {...}}` blocks, parsed once per message.
const MESSAGES = {
    "action.upvote": "Upvote",
    "action.downvote": "Downvote",
    "action.share": "Share",
    "action.reply": "Reply",
    "action.award": "Give award",
    "action.join": "Join",
    "action.joined": "Joined",
    "action.readMore": "Read more",
    "action.more": "More options",
    "action.back": "Back",
    "post.comments": "{count, plural, one {# comment} other {# comments}}",
    "post.goToComments": "Go to comments, {count, plural, one {# comment} other {# comments}}",
    "post.score": "{count, plural, one {# vote} other {# votes}}, {state}",
    "vote.state.up": "upvoted",
    "vote.state.down": "downvoted",
    "vote.state.none": "not voted",
    "award.count": "{count, plural, =0 {No awards} one {# award} other {# awards}}",
    "share.label": "Share {kind}",
    "comment.collapse": "Collapse thread by {author}",
    "comment.expand": "Expand thread by {author}",
    "comment.reply": "Reply to {author}",
    "tooltip.vote": "{direction} this {kind}",
};

const parsed = new Map();

function parse(message) {
    const parts = [];
    let i = 0;
    while (i < message.length) {
        const open = message.indexOf("{", i);
        if (open === -1) {
            parts.push(message.slice(i));
            break;
        }
        if (open > i)
            parts.push(message.slice(i, open));
        let depth = 1;
        let end = open + 1;
        while (depth && end < message.length) {
            if (message[end] === "{")
                depth++;
            else if (message[end] === "}")
                depth--;
            end++;
        }
        const body = message.slice(open + 1, end - 1);
        const comma = body.indexOf(",");
        if (comma === -1) {
            parts.push({ name: body.trim() });
        } else {
            const name = body.slice(0, comma).trim();
            const rest = body.slice(body.indexOf(",", comma + 1) + 1);
            const options = {};
            const pattern = /\s*(=?\w+)\s*\{((?:[^{}]|\{[^{}]*\})*)\}/g;
            for (const match of rest.matchAll(pattern))
                options[match[1]] = parse(match[2]);
            parts.push({ name, options });
        }
        i = end;
    }
    return parts;
}

function format(parts, values, pluralRules, numberFormat, count) {
    let out = "";
    for (const part of parts) {
        if (typeof part === "string") {
            out += count === undefined ? part : part.replace(/#/g, numberFormat.format(count));
        } else if (part.options) {
            const value = values[part.name];
            const branch = part.options[`=${value}`] || part.options[pluralRules.select(value)] || part.options.other;
            out += format(branch, values, pluralRules, numberFormat, value);
        } else {
            out += values[part.name];
        }
    }
    return out;
}

export function createTranslator(locale) {
    const pluralRules = new Intl.PluralRules(locale);
    const numberFormat = new Intl.NumberFormat(locale);
    return function t(key, values = {}) {
        let parts = parsed.get(key);
        if (!parts) {
            parts = parse(MESSAGES[key] ?? key);
            parsed.set(key, parts);
        }
        return format(parts, values, pluralRules, numberFormat);
    };
}
