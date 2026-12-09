import { createRandom } from "./random.js";

// Pictures are small generated SVGs, so the workload ships no image assets.

const SKIES = [
    ["#fde68a", "#f97316"],
    ["#bae6fd", "#1d4ed8"],
    ["#fbcfe8", "#7c3aed"],
    ["#d9f99d", "#0f766e"],
    ["#e0e7ff", "#312e81"],
    ["#fecaca", "#b91c1c"],
    ["#ccfbf1", "#0e7490"],
];
const GROUNDS = ["#14532d", "#3f6212", "#1e293b", "#78350f", "#334155", "#365314", "#4c1d95"];
const SKIN = ["#fcd9b6", "#e0ac69", "#c68642", "#8d5524", "#f1c27d", "#ffdbac"];
const BACKGROUNDS = ["#fee2e2", "#ffedd5", "#fef9c3", "#dcfce7", "#cffafe", "#dbeafe", "#ede9fe", "#fce7f3"];
const HATS = ["#ef4444", "#f59e0b", "#10b981", "#3b82f6", "#8b5cf6", "#ec4899", "#0f172a"];

function toDataUrl(svg) {
    return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export function sceneImage(seed, width, height) {
    const random = createRandom(seed);
    const [top, bottom] = random.pick(SKIES);
    const ground = random.pick(GROUNDS);
    const sunX = (random.int(10, 90) * width) / 100;
    const sunY = (random.int(15, 45) * height) / 100;
    const sunR = (random.int(6, 14) * Math.min(width, height)) / 100;
    let ridges = "";
    const layers = random.int(2, 3);
    for (let layer = 0; layer < layers; layer++) {
        const base = height * (0.55 + layer * 0.12);
        let points = `0,${height} `;
        const steps = random.int(4, 7);
        for (let i = 0; i <= steps; i++)
            points += `${Math.round((width * i) / steps)},${Math.round(base - (random.int(0, 30) * height) / 100)} `;
        points += `${width},${height}`;
        ridges += `<polygon points="${points}" fill="${ground}" opacity="${(0.55 + layer * 0.2).toFixed(2)}"/>`;
    }
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs><rect width="${width}" height="${height}" fill="url(#s)"/><circle cx="${sunX}" cy="${sunY}" r="${sunR}" fill="#fff7ed" opacity="0.85"/>${ridges}</svg>`;
    return toDataUrl(svg);
}

export function avatarImage(seed) {
    const random = createRandom(seed);
    const background = random.pick(BACKGROUNDS);
    const skin = random.pick(SKIN);
    const hat = random.pick(HATS);
    const eyeY = random.int(28, 32);
    const mouth = random.chance(0.5) ? '<path d="M22 40 q8 6 16 0" stroke="#1f2937" stroke-width="2" fill="none"/>' : '<circle cx="30" cy="41" r="3" fill="#1f2937"/>';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 60 60"><rect width="60" height="60" fill="${background}"/><ellipse cx="30" cy="34" rx="17" ry="16" fill="${skin}"/><path d="M12 26 q18 -22 36 0 z" fill="${hat}"/><circle cx="23" cy="${eyeY}" r="2.5" fill="#1f2937"/><circle cx="37" cy="${eyeY}" r="2.5" fill="#1f2937"/>${mouth}</svg>`;
    return toDataUrl(svg);
}

export function communityIcon(index, color) {
    const shapes = ['<circle cx="30" cy="30" r="12" fill="#fff"/>', '<rect x="18" y="18" width="24" height="24" rx="4" fill="#fff"/>', '<polygon points="30,14 46,44 14,44" fill="#fff"/>', '<path d="M16 34 q14 -24 28 0 q-14 14 -28 0z" fill="#fff"/>'];
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 60 60"><rect width="60" height="60" rx="30" fill="${color}"/>${shapes[index % shapes.length]}</svg>`;
    return toDataUrl(svg);
}
