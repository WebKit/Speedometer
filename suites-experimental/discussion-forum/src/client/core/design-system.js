import { unsafeCSS } from "lit";

// The design system's utility sheet for shadow roots: spacing, type, color,
// layout and state helpers. Every component adopts the same CSSStyleSheet,
// and most components only use a few of its rules, as with a real shared
// sheet.

const SPACE = { 0: "0", "2xs": "2px", xs: "4px", sm: "8px", md: "12px", lg: "16px", xl: "24px", "2xl": "32px" };
const SPACING_PROPERTIES = {
    p: ["padding"],
    px: ["padding-inline"],
    py: ["padding-block"],
    pt: ["padding-top"],
    pb: ["padding-bottom"],
    ps: ["padding-inline-start"],
    pe: ["padding-inline-end"],
    m: ["margin"],
    mx: ["margin-inline"],
    my: ["margin-block"],
    mt: ["margin-top"],
    mb: ["margin-bottom"],
    ms: ["margin-inline-start"],
    me: ["margin-inline-end"],
    gap: ["gap"],
    "gap-x": ["column-gap"],
    "gap-y": ["row-gap"],
};
const COLORS = {
    "tone-1": "var(--color-tone-1)",
    "tone-2": "var(--color-tone-2)",
    "tone-3": "var(--color-tone-3)",
    surface: "var(--color-surface)",
    "surface-hover": "var(--color-surface-hover)",
    "surface-alt": "var(--color-surface-alt)",
    divider: "var(--color-divider)",
    brand: "var(--color-brand)",
    link: "var(--color-link)",
    upvote: "var(--color-upvote)",
    downvote: "var(--color-downvote)",
    award: "var(--color-award)",
    secondary: "var(--color-secondary-background)",
};
const TYPE = { 10: ["10px", "12px"], 12: ["12px", "16px"], 14: ["14px", "20px"], 16: ["16px", "24px"], 18: ["18px", "24px"], 20: ["20px", "28px"], 24: ["24px", "32px"], 32: ["32px", "40px"] };
const SIZES = { 0: "0", 4: "4px", 8: "8px", 12: "12px", 16: "16px", 20: "20px", 24: "24px", 32: "32px", 40: "40px", 48: "48px", full: "100%", auto: "auto", fit: "fit-content" };
const RADII = { none: "0", sm: "4px", md: "8px", lg: "12px", xl: "16px", full: "999px" };
const VARIANTS = ["primary", "secondary", "plain", "danger", "success", "media", "bordered", "inverted"];

function spacingRules(prefix = "") {
    const rules = [];
    for (const [name, properties] of Object.entries(SPACING_PROPERTIES)) {
        for (const [size, value] of Object.entries(SPACE))
            rules.push(`.${prefix}${name}-${size}{${properties.map((property) => `${property}:${value}`).join(";")}}`);
    }

    return rules;
}

function buildDesignSystem() {
    const rules = spacingRules();
    for (const [name, value] of Object.entries(COLORS)) {
        rules.push(`.text-${name}{color:${value}}`, `.bg-${name}{background-color:${value}}`, `.border-${name}{border-color:${value}}`);
        rules.push(`.hover\\:text-${name}:hover{color:${value}}`, `.hover\\:bg-${name}:hover{background-color:${value}}`);
    }
    for (const [name, [size, lineHeight]] of Object.entries(TYPE))
        rules.push(`.text-${name}{font-size:${size};line-height:${lineHeight}}`);
    for (const [name, weight] of Object.entries({ normal: 400, medium: 500, semibold: 600, bold: 700 }))
        rules.push(`.font-${name}{font-weight:${weight}}`);
    for (const [name, value] of Object.entries(SIZES))
        rules.push(`.w-${name}{width:${value}}`, `.h-${name}{height:${value}}`, `.min-w-${name}{min-width:${value}}`, `.max-w-${name}{max-width:${value}}`);
    for (const [name, value] of Object.entries(RADII))
        rules.push(`.rounded-${name}{border-radius:${value}}`);
    for (const display of ["block", "inline-block", "inline", "flex", "inline-flex", "grid", "contents", "none"])
        rules.push(`.d-${display}{display:${display}}`);
    for (const [name, value] of Object.entries({ start: "flex-start", end: "flex-end", center: "center", stretch: "stretch", baseline: "baseline" }))
        rules.push(`.items-${name}{align-items:${value}}`, `.self-${name}{align-self:${value}}`);
    for (const [name, value] of Object.entries({ start: "flex-start", end: "flex-end", center: "center", between: "space-between", around: "space-around" }))
        rules.push(`.justify-${name}{justify-content:${value}}`);
    for (const position of ["static", "relative", "absolute", "fixed", "sticky"])
        rules.push(`.${position}{position:${position}}`);
    for (const overflow of ["hidden", "auto", "visible", "clip"])
        rules.push(`.overflow-${overflow}{overflow:${overflow}}`);
    for (const z of [0, 1, 10, 50, 100])
        rules.push(`.z-${z}{z-index:${z}}`);
    for (const opacity of [0, 25, 50, 75, 100])
        rules.push(`.opacity-${opacity}{opacity:${opacity / 100}}`);
    rules.push(
        ".flex-1{flex:1 1 0%}",
        ".flex-none{flex:none}",
        ".flex-wrap{flex-wrap:wrap}",
        ".flex-col{flex-direction:column}",
        ".truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
        ".nowrap{white-space:nowrap}",
        ".tabular{font-variant-numeric:tabular-nums}",
        ".uppercase{text-transform:uppercase}",
        ".pointer{cursor:pointer}",
        ".select-none{user-select:none}",
        ".pointer-events-none{pointer-events:none}",
        ".shadow-popover{box-shadow:var(--shadow-popover)}",
        ".transition{transition:background-color .1s,color .1s,opacity .1s}"
    );
    for (const variant of VARIANTS) {
        rules.push(`[data-variant="${variant}"]{--variant-${variant}:1}`);
        rules.push(`[data-variant="${variant}"]:hover{filter:brightness(0.97)}`);
        rules.push(`[data-variant="${variant}"][disabled]{opacity:.5;cursor:default}`);
        rules.push(`[data-variant="${variant}"][aria-pressed="true"]{box-shadow:inset 0 0 0 1px currentColor}`);
    }
    for (const state of ["open", "closed", "loading", "error", "selected", "active"])
        rules.push(`[data-state="${state}"]{--state-${state}:1}`, `:host([data-state="${state}"]){--host-state-${state}:1}`);
    rules.push(
        '[aria-pressed="true"]{font-weight:600}',
        '[aria-expanded="true"] .chevron{transform:rotate(180deg)}',
        '[aria-busy="true"]{cursor:progress}',
        "[hidden]{display:none!important}",
        ":focus-visible{outline:2px solid var(--color-link);outline-offset:2px}"
    );
    // Responsive spacing, as the design system ships for wider layouts.
    rules.push(`@media (min-width: 600px){${spacingRules("xs\\:").join("")}}`);
    rules.push(`@media (min-width: 1000px){${spacingRules("l\\:").join("")}}`);
    return rules.join("\n");
}

export const designSystemStyles = unsafeCSS(buildDesignSystem());
