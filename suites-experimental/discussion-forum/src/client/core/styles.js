import { css } from "lit";
import { designSystemStyles } from "./design-system.js";

// Adopted by every shadow root, like a design system's reset sheet.
const resetStyles = css`
    :host {
        box-sizing: border-box;
    }
    *,
    *::before,
    *::after {
        box-sizing: inherit;
    }
    :host([hidden]) {
        display: none !important;
    }
    button {
        font: inherit;
        color: inherit;
        background: none;
        border: 0;
        margin: 0;
        padding: 0;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
    }
    button:focus-visible,
    a:focus-visible,
    input:focus-visible {
        outline: 2px solid var(--color-link);
        outline-offset: 2px;
    }
    .icon {
        display: block;
        width: var(--icon-size, 16px);
        height: var(--icon-size, 16px);
        flex: none;
    }
    .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
    }
`;

// Lit flattens nested style arrays, so components keep listing `baseStyles`.
export const baseStyles = [resetStyles, designSystemStyles];

// Pill buttons, shared by the action bars, menus and header.
export const buttonStyles = css`
    .button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        height: 32px;
        padding: 0 12px;
        border-radius: 999px;
        font-size: 12px;
        font-weight: 600;
        line-height: 16px;
        white-space: nowrap;
        color: var(--color-tone-1);
        background: var(--color-secondary-background);
        transition: background-color 0.1s;
    }
    .button:hover {
        background: var(--color-secondary-background-hover);
    }
    .button:active {
        background: var(--color-secondary-background-active);
    }
    .button.plain {
        background: transparent;
    }
    .button.plain:hover {
        background: var(--color-surface-hover);
    }
    .button.primary {
        color: #fff;
        background: var(--color-brand);
    }
    .button.primary:hover {
        background: var(--color-brand-hover);
    }
    .button.small {
        height: 24px;
        padding: 0 8px;
    }
    .button.icon-only {
        width: 32px;
        padding: 0;
    }
    .button[disabled] {
        opacity: 0.5;
        cursor: default;
    }
`;

export const menuStyles = css`
    .menu {
        position: absolute;
        z-index: 100;
        top: 0;
        left: 0;
        min-width: 180px;
        padding: 4px 0;
        border-radius: 12px;
        background: var(--color-surface);
        box-shadow: var(--shadow-popover);
        color: var(--color-tone-1);
    }
    .menu[hidden] {
        display: none;
    }
    .menu-item {
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        padding: 8px 16px;
        font-size: 14px;
        line-height: 20px;
        text-align: start;
    }
    .menu-item:hover {
        background: var(--color-surface-hover);
    }
`;

// Menus that arrive as partial HTML land in the light DOM of a component
// that itself lives in a shadow root, out of reach of the document's
// utility classes, so the enclosing component styles them.
export const partialMenuStyles = css`
    [role="menu"] {
        list-style: none;
        margin: 0;
        padding: 4px 0;
        min-width: 200px;
    }
    [role="menuitem"] {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 8px 16px;
        font-size: 14px;
        line-height: 20px;
        color: var(--color-tone-1);
        cursor: pointer;
    }
    [role="menuitem"]:hover {
        background: var(--color-surface-hover);
    }
    [role="menuitem"] svg {
        width: 20px;
        height: 20px;
        flex: none;
    }
`;
