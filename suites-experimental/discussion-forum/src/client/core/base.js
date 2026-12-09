import { LitElement } from "lit";
import { ContextConsumer } from "@lit/context";
import { baseStyles } from "./styles.js";

export class TlElement extends LitElement {
    static styles = [baseStyles];

    // Every consumer asks once, on connect, with a context-request event
    // that bubbles to the app.
    consume(context) {
        return new ContextConsumer(this, { context, subscribe: false });
    }

    track(action, noun, extra) {
        this.dispatchEvent(new CustomEvent("tl-track", { bubbles: true, composed: true, detail: { action, noun, ...extra } }));
    }
}
