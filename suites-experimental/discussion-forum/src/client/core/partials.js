// Parses a partial-HTML response into nodes owned by this document. Custom
// elements in it are upgraded as they are imported.
export function parseFragment(html) {
    const template = document.createElement("template");
    template.innerHTML = html;
    return document.importNode(template.content, true);
}
