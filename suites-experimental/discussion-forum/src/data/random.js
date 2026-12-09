// A seeded mulberry32 generator, so every iteration renders identical content.
export function createRandom(seed) {
    let state = seed >>> 0;
    function next() {
        state = (state + 0x6d2b79f5) >>> 0;
        let t = state;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    return {
        next,
        int(min, max) {
            return min + Math.floor(next() * (max - min + 1));
        },
        pick(list) {
            return list[Math.floor(next() * list.length)];
        },
        chance(probability) {
            return next() < probability;
        },
        // Heavy-tailed, so a few posts and comments get most of the votes.
        skewed(max, power = 3) {
            return Math.floor(Math.pow(next(), power) * max);
        },
    };
}

export function hashString(text) {
    let hash = 2166136261;
    for (let i = 0; i < text.length; i++) {
        hash ^= text.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
}

const ID_ALPHABET = "0123456789abcdefghijklmnopqrstuvwxyz";

export function makeId(random, length = 7) {
    let id = "";
    for (let i = 0; i < length; i++)
        id += ID_ALPHABET[random.int(0, ID_ALPHABET.length - 1)];
    return id;
}
