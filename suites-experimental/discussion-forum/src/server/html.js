const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

export function escapeHtml(text) {
    return String(text).replace(/[&<>"']/g, (c) => ESCAPES[c]);
}

// Serializes an attribute map the way a server-side renderer does: `true`
// becomes a bare boolean attribute, `false`/null/undefined are skipped.
export function attrs(map) {
    let out = "";
    for (const name in map) {
        const value = map[name];
        if (value === false || value === null || value === undefined)
            continue;
        out += value === true ? ` ${name}` : ` ${name}="${escapeHtml(value)}"`;
    }
    return out;
}

export function iso(time) {
    return new Date(time).toISOString();
}

function renderParts(parts) {
    let out = "";
    for (const part of parts) {
        const value = escapeHtml(part.value);
        switch (part.kind) {
            case "strong":
                out += `<strong>${value}</strong>`;
                break;
            case "em":
                out += `<em>${value}</em>`;
                break;
            case "code":
                out += `<code>${value}</code>`;
                break;
            case "link":
                out += `<a href="${escapeHtml(part.href)}" rel="noopener nofollow ugc" target="_blank">${value}</a>`;
                break;
            default:
                out += value;
        }
    }
    return out;
}

export function renderBlocks(blocks) {
    let out = "";
    for (const block of blocks) {
        if (block.kind === "quote")
            out += `\n        <blockquote><p>${renderParts(block.parts)}</p></blockquote>`;
        else if (block.kind === "list")
            out += `\n        <ul>${block.items.map((item) => `\n          <li>${renderParts(item)}</li>`).join("")}\n        </ul>`;
        else
            out += `\n        <p>${renderParts(block.parts)}</p>`;
    }
    return out;
}
