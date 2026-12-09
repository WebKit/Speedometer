/**
 * Decides what is on screen from scroll events: lazy partials, comment
 * action rows waiting to hydrate and impression trackers register here, and
 * each scroll measures them with getBoundingClientRect. Driven by the scroll
 * event rather than an IntersectionObserver so the work lands in the step
 * that scrolled, not in whichever frame happens to run the observer.
 */
export class ViewportService {
    #entries = new Map();

    constructor() {
        window.addEventListener("scroll", () => this.check(), { passive: true });
    }

    // `margin` is in viewport heights, added below and above the viewport.
    observe(element, callback, margin = 0) {
        this.#entries.set(element, { callback, margin });
    }

    unobserve(element) {
        this.#entries.delete(element);
    }

    check() {
        if (!this.#entries.size)
            return;
        const viewportHeight = document.documentElement.clientHeight;
        const due = [];
        for (const [element, entry] of this.#entries) {
            const rect = element.getBoundingClientRect();
            const reach = entry.margin * viewportHeight;
            if (rect.bottom >= -reach && rect.top <= viewportHeight + reach)
                due.push(element, entry, rect);
        }
        for (let i = 0; i < due.length; i += 3) {
            this.#entries.delete(due[i]);
            due[i + 1].callback(due[i + 2]);
        }
    }
}
