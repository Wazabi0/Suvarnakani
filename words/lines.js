/**
 * Everyday lines: the example lines of the Words list, offered once every letter in them is known.
 * Pure functions, no React. A line's record is { n, due, last }: read right, it waits longer each
 * time; missed, it comes back tomorrow.
 */
import { dayStart, inCourse } from "./track.js";

export const LINES_DAILY = 3;
const WAITS = [7, 30, 90];

/** One entry per line of text, named after the first word that uses it. */
export function everydayLines(list) {
  const seen = new Set();
  return list.filter((w) => w.ex && w.en && !seen.has(w.ex) && seen.add(w.ex));
}

/** The lines you know every letter of. */
export const readableLines = (list, ready) => everydayLines(list).filter((w) => ready(w.ex));

/**
 * The next lines to read: the ones that are due, then new ones. New lines come first when they hold
 * a letter that lessons wait on (`aim`), then when you've met their word, then the shorter ones.
 */
export function nextLines({ list, read = {}, ready, state = {}, srs = {}, aim = [], now, count = LINES_DAILY }) {
  const open = readableLines(list, ready);
  const due = open.filter((w) => read[w.num] && read[w.num].due <= now).sort((a, b) => read[a.num].due - read[b.num].due);
  const rank = (w) => (aim.some((c) => w.ex.includes(c)) ? 0 : 4) + (state[w.th] || inCourse(w, srs) ? 0 : 2) + ([...w.ex].length > 14 ? 1 : 0);
  const fresh = open.filter((w) => !read[w.num]).map((w) => [rank(w), w]).sort((a, b) => a[0] - b[0] || a[1].rank - b[1].rank).map(([, w]) => w);
  return [...due, ...fresh].slice(0, count);
}

/** A line's record after reading it. */
export function lineRead(old, ok, now) {
  const n = ok ? Math.min(WAITS.length, (old?.n || 0) + 1) : 0;
  return { n, due: dayStart(now, ok ? WAITS[n - 1] : 1), last: now };
}

/** Drops anything a damaged save could hold. */
export function sanitizeLines(map) {
  return Object.fromEntries(Object.entries(map && typeof map === "object" && !Array.isArray(map) ? map : {})
    .filter(([num, r]) => /^\d+$/.test(num) && r && Number.isFinite(r.due) && Number.isFinite(r.n))
    .map(([num, r]) => [num, { n: Math.min(WAITS.length, Math.max(0, Math.floor(r.n))), due: r.due, last: Number.isFinite(r.last) ? r.last : 0 }]));
}
