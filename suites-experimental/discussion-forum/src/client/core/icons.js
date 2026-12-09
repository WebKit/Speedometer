import { html } from "lit";
import { ICONS } from "../../shared/icons.js";

export function icon(name, filled = false) {
    return html`<svg viewBox="0 0 20 20" class="icon" aria-hidden="true"><path d=${ICONS[name]} fill=${filled ? "currentColor" : "none"} stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path></svg>`;
}
