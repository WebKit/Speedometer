import { NOW } from "../../data/generate.js";
import { createTranslator } from "./i18n.js";

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

// One instance per formatter, shared through the locale context.
export function createLocale(locale = "en-US") {
    const compact = new Intl.NumberFormat(locale, { notation: "compact", maximumFractionDigits: 1 });
    const full = new Intl.NumberFormat(locale);
    const relative = new Intl.RelativeTimeFormat(locale, { numeric: "always", style: "short" });
    const date = new Intl.DateTimeFormat(locale, { dateStyle: "full", timeStyle: "medium", timeZone: "UTC" });
    const plural = new Intl.PluralRules(locale);
    return {
        locale,
        now: NOW,
        t: createTranslator(locale),
        compactNumber(value) {
            return Math.abs(value) < 1000 ? full.format(value) : compact.format(value);
        },
        fullNumber(value) {
            return full.format(value);
        },
        timeAgo(timestamp) {
            const delta = timestamp - NOW;
            const abs = Math.abs(delta);
            if (abs < MINUTE)
                return "just now";
            if (abs < HOUR)
                return relative.format(Math.round(delta / MINUTE), "minute");
            if (abs < DAY)
                return relative.format(Math.round(delta / HOUR), "hour");
            if (abs < 30 * DAY)
                return relative.format(Math.round(delta / DAY), "day");
            if (abs < 365 * DAY)
                return relative.format(Math.round(delta / (30 * DAY)), "month");
            return relative.format(Math.round(delta / (365 * DAY)), "year");
        },
        fullDate(timestamp) {
            return date.format(timestamp);
        },
        plural(count, one, other) {
            return plural.select(count) === "one" ? one : other;
        },
        duration(seconds) {
            const minutes = Math.floor(seconds / 60);
            const rest = Math.floor(seconds % 60);
            return `${minutes}:${rest < 10 ? "0" : ""}${rest}`;
        },
    };
}
