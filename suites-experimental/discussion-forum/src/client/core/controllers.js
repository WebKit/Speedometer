import { nextTask } from "./tasks.js";

const TOOLTIP_DELAY = 600;

/**
 * Shows a tooltip after the pointer or focus rests on the host. The host
 * renders it while `host.tooltipVisible` is set.
 */
export class TooltipController {
    #host;
    #timer = 0;

    constructor(host) {
        this.#host = host;
        host.addController(this);
    }

    hostConnected() {
        const host = this.#host;
        host.addEventListener("pointerenter", this.#show);
        host.addEventListener("pointerleave", this.#hide);
        host.addEventListener("focusin", this.#show);
        host.addEventListener("focusout", this.#hide);
    }

    hostDisconnected() {
        const host = this.#host;
        clearTimeout(this.#timer);
        host.removeEventListener("pointerenter", this.#show);
        host.removeEventListener("pointerleave", this.#hide);
        host.removeEventListener("focusin", this.#show);
        host.removeEventListener("focusout", this.#hide);
    }

    #show = () => {
        clearTimeout(this.#timer);
        this.#timer = setTimeout(() => {
            this.#host.tooltipVisible = true;
            this.#host.requestUpdate();
        }, TOOLTIP_DELAY);
    };

    #hide = () => {
        clearTimeout(this.#timer);
        if (!this.#host.tooltipVisible)
            return;
        this.#host.tooltipVisible = false;
        this.#host.requestUpdate();
    };
}

// Measurements queued while elements render run together in the next
// task, so a page of new posts forces one layout instead of one each.
let measurements = [];

export function scheduleMeasurement(callback) {
    if (!measurements.length)
        nextTask().then(flushMeasurements);
    measurements.push(callback);
}

function flushMeasurements() {
    const pending = measurements;
    measurements = [];
    for (const callback of pending)
        callback();
}
