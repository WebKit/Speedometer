// Resolves in a fresh task, after every pending microtask (and so every
// pending Lit update) has run. A MessageChannel instead of a timer, so no
// clamp lands inside a measured step.
const channel = new MessageChannel();
const pending = [];
channel.port1.onmessage = () => pending.shift()();

export function nextTask() {
    return new Promise((resolve) => {
        pending.push(resolve);
        channel.port2.postMessage(null);
    });
}

export function dispatchAppEvent(name, detail) {
    window.dispatchEvent(new CustomEvent(name, { detail }));
}
