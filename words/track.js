// The Words track: learning words by sound and meaning, without waiting for the letters.
// Pure logic only (no React, no storage), so tests/words.mjs can run it on its own.
//
// A word has one owner at a time. Until its course card is started, its memory lives here, keyed
// by its Thai spelling. Once the course (or the Word Garden) starts it, that card's reviews take
// over and this track stops asking it, so no word is ever reviewed on two schedules.

export const DAY = 24 * 60 * 60 * 1000;
/** Days until a word comes back, after 1, 2, 3 … right answers on different days. */
export const STEPS = [1, 3, 7, 16, 35, 75];
/** Right answers a new word needs in its first sitting: once by meaning, once by saying it. */
export const FIRST_RIGHT = 2;
/** A word that has passed its 7-day check counts as known. */
export const KNOWN_STEP = 3;
/** Misses of one word in a sitting before it is left for another day, so a sitting always ends. */
export const MISS_LIMIT = 4;
/** Other cards between a miss and the same word again. */
const GAP = 3;

/** The words of content/words.js. A word with an empty reading takes it from its course card. */
export function parseWords(src, course = []) {
  const cards = new Map(course.filter((i) => i.tier !== "glyph" && i.th).map((i) => [i.th, i]));
  return src.trim().split("\n").map((line, rank) => {
    const [num, th, roman, meaning, pos, ex, en] = line.split("|");
    const card = cards.get(th);
    return { num: Number(num), rank, th, roman: roman || (card?.thRoman || "").split(" ·")[0], meaning: meaning || card?.meaning || "", pos, ex, en, courseId: card?.id || null };
  });
}

/** Local midnight `days` from now's day: words come due by calendar day, not by the hour. */
export function dayStart(now, days = 0) {
  const d = new Date(now);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + days).getTime();
}

/** Whether the course already reviews this word. */
export const inCourse = (word, srs = {}) => !!word.courseId && (srs[word.courseId]?.stage || 0) >= 1;

/** Drops anything a damaged or foreign save could hold. */
export function sanitizeWords(map) {
  const out = {};
  Object.entries(map && typeof map === "object" && !Array.isArray(map) ? map : {}).forEach(([th, r]) => {
    if (!/^[\u0E00-\u0E7F][\u0E00-\u0E7F ]*$/.test(th) || !r || typeof r !== "object" || !Number.isFinite(r.due) || !Number.isFinite(r.n)) return;
    const count = (x) => (Number.isFinite(x) && x > 0 ? Math.floor(x) : 0);
    out[th] = { n: Math.min(STEPS.length - 1, Math.max(0, Math.floor(r.n))), due: r.due, last: Number.isFinite(r.last) ? r.last : 0, t0: Number.isFinite(r.t0) ? r.t0 : 0, ok: count(r.ok), miss: count(r.miss), dir: r.dir === "say" ? "say" : "hear" };
  });
  return out;
}

/** Words due now: the shakiest first, then the longest overdue. */
export function dueWords(list, state, srs, now) {
  return list.filter((w) => state[w.th] && !inCourse(w, srs) && state[w.th].due <= now)
    .sort((a, b) => state[a.th].n - state[b.th].n || state[a.th].due - state[b.th].due || a.rank - b.rank);
}

const senses = (meaning) => meaning.toLowerCase().replace(/\(.*?\)/g, "").split(/[;,/]/).map((x) => x.trim().replace(/^(to|a|an|the) /, "")).filter(Boolean);
/** Two words that would be mixed up if met together: one inside the other (ใจ, ดีใจ) or a shared meaning. */
export function lookalikes(a, b) {
  if (a.th === b.th) return true;
  if (a.th.includes(b.th) || b.th.includes(a.th)) return true;
  const other = new Set(senses(b.meaning));
  return senses(a.meaning).some((s) => other.has(s));
}

/** The next new words, most useful first, never two lookalikes in one sitting. */
export function newWords(list, state, srs, count, near = []) {
  const out = [];
  for (const w of list) {
    if (out.length >= count) break;
    if (state[w.th] || inCourse(w, srs) || !w.meaning) continue;
    if ([...near, ...out].some((x) => lookalikes(x, w))) continue;
    out.push(w);
  }
  return out;
}

/**
 * A sitting: due words first, then new ones for as long as the minutes last. `fresh` holds the new
 * words ready to be met; the queue tops itself up from it, so a new word always gets both its
 * answers before time runs out.
 */
export function startSitting({ list, state = {}, srs = {}, now, minutes = 5, secs = 10, cap = 12 }) {
  const due = dueWords(list, state, srs, now);
  const room = Math.max(0, Math.floor((minutes * 60) / secs));
  const reviews = due.slice(0, room);
  return topUp({
    queue: reviews.map((w) => ({ th: w.th, kind: "ask", dir: state[w.th].dir, need: 1, review: true, first: true })),
    fresh: newWords(list, state, srs, cap, reviews).map((w) => w.th),
    met: [], answers: 0, right: 0, missed: [], left: due.length - reviews.length, minutes, secs,
  }, 0);
}

/** Lets new words in while the queue is short and there is time to finish them. */
function topUp(s, spent) {
  let { queue, fresh, met } = s;
  const cost = () => queue.reduce((a, c) => a + (c.kind === "meet" ? 1 + FIRST_RIGHT : c.need), 0) * s.secs;
  while (fresh.length && queue.length < GAP + 1 && spent + cost() + (1 + FIRST_RIGHT) * s.secs <= s.minutes * 60) {
    const [th, ...rest] = fresh;
    queue = [...queue, { th, kind: "meet" }];
    fresh = rest; met = [...met, th];
  }
  return { ...s, queue, fresh, met };
}

const insert = (queue, card, gap = GAP) => [...queue.slice(0, gap), card, ...queue.slice(gap)];

/**
 * One answer. Returns the sitting and the word's new record (null when nothing is saved yet).
 * `ok` is ignored for a word being met. `spent` is the seconds used so far.
 */
export function answerCard(s, state, ok, now, spent = 0) {
  const [card, ...rest] = s.queue;
  if (!card) return { sitting: s, record: null };
  if (card.kind === "meet") {
    const queue = insert(rest, { th: card.th, kind: "ask", dir: "hear", need: FIRST_RIGHT, review: false, first: true }, 2);
    return { sitting: topUp({ ...s, queue }, spent), record: null };
  }
  const old = state[card.th];
  const base = old || { n: 0, due: dayStart(now, STEPS[0]), last: now, t0: now, ok: 0, miss: 0, dir: "hear" };
  let record = { ...base, last: now, ok: base.ok + (ok ? 1 : 0), miss: base.miss + (ok ? 0 : 1) };
  let queue = rest;
  const misses = (card.misses || 0) + (ok ? 0 : 1);
  const other = card.dir === "say" ? "hear" : "say";
  if (card.review && card.first) {
    // Only the first answer of the day moves a word: right, it waits longer; wrong, it steps back one.
    if (ok) record = { ...record, n: Math.min(STEPS.length - 1, base.n + 1), due: dayStart(now, STEPS[Math.min(STEPS.length - 1, base.n + 1)]), dir: other };
    else { record = { ...record, n: Math.max(0, base.n - 1), due: dayStart(now, STEPS[0]) }; queue = insert(rest, { ...card, first: false, misses }); }
  } else if (card.review) {
    if (!ok && misses < MISS_LIMIT) queue = insert(rest, { ...card, misses });
  } else {
    const need = card.need - (ok ? 1 : 0);
    if (need > 0 && misses < MISS_LIMIT) queue = insert(rest, { ...card, need, dir: ok ? other : card.dir, first: false, misses });
    // A word nobody has got right yet isn't saved: left now, it comes back as new.
    if (!ok && !old) record = null;
  }
  const missed = !ok && !s.missed.includes(card.th) ? [...s.missed, card.th] : s.missed;
  return { sitting: topUp({ ...s, queue, missed, answers: s.answers + 1, right: s.right + (ok ? 1 : 0) }, spent), record };
}

/**
 * "I know this one" on a word being met: it skips today's two answers but not the proof. It comes
 * back in 3 days, and moves on from there only if it's right.
 */
export function claimKnown(s, now, spent = 0) {
  const [card, ...rest] = s.queue;
  if (card?.kind !== "meet") return { sitting: s, record: null };
  return {
    sitting: topUp({ ...s, queue: rest, met: s.met.filter((th) => th !== card.th), claimed: [...(s.claimed || []), card.th] }, spent),
    record: { n: 1, due: dayStart(now, STEPS[1]), last: now, t0: now, ok: 0, miss: 0, dir: "hear" },
  };
}

/** Mali's step names, and how many of the checks here each one has already passed. */
const MALI_STEPS = { read: 0, say: 0, short: 0, day: 0, three: 1, week: 2, long: 3 };
/**
 * Moves progress over from Mali: the text of its Settings → Export. A word keeps its due date and
 * the checks it has passed. Where both apps know a word, the one practised last wins, so pasting
 * the same export twice changes nothing. Returns null when the text isn't a Mali export.
 */
export function importMali(text, list, state = {}, now = Date.now()) {
  let d;
  try { d = JSON.parse(text); } catch { return null; }
  if (!d || typeof d !== "object" || d.version !== 1 || !d.cards || typeof d.cards !== "object" || Array.isArray(d.cards)) return null;
  const by = new Map(list.map((w) => [w.num, w]));
  const words = { ...state };
  const out = { words, moved: 0, kept: 0, known: 0, phrases: 0, own: 0 };
  Object.entries(d.cards).forEach(([id, c]) => {
    const w = by.get(Number(id));
    if (!w) { if (Number(id) > 1090) out.own += 1; else if (Number(id) > 1010) out.phrases += 1; return; }
    if (!c || typeof c !== "object" || !Number.isFinite(c.due)) return;
    const last = Number.isFinite(c.stamp) ? c.stamp : Number.isFinite(c.day) ? c.day * DAY : 0;
    if (words[w.th] && words[w.th].last >= last) { out.kept += 1; return; }
    // Mali's long reviews can already be a month or two apart.
    const gap = (c.due - last) / DAY;
    const n = c.step === "long" ? (gap >= 60 ? 5 : gap >= 28 ? 4 : 3) : MALI_STEPS[c.step] ?? 0;
    const tries = Math.max(0, c.reps || 0), miss = Math.min(tries, Math.max(0, c.lapses || 0));
    words[w.th] = { n, due: Math.min(dayStart(c.due), dayStart(now, STEPS[STEPS.length - 1])), last, t0: Number.isFinite(c.start) ? c.start * DAY : last, ok: tries - miss, miss, dir: c.mode === "say" ? "say" : "hear" };
    out.moved += 1;
    if (n >= KNOWN_STEP) out.known += 1;
  });
  return out;
}

/** Where the track stands. */
export function wordStats(list, state, srs, now) {
  let met = 0, known = 0, due = 0, course = 0;
  list.forEach((w) => {
    if (inCourse(w, srs)) { course += 1; return; }
    const r = state[w.th]; if (!r) return;
    met += 1; if (r.n >= KNOWN_STEP) known += 1; if (r.due <= now) due += 1;
  });
  return { total: list.length, met, known, due, course, left: list.length - met - course };
}

/**
 * The rung a course card starts on when the word is already known by ear: past its 3-day check it
 * skips the 4 and 8-hour rungs. The script and its tone are still new, so it never skips more.
 */
export const courseRung = (record) => (record && record.n >= 2 ? 2 : 0);

/** Four meanings for a word, the right one among them; wrong ones are the same kind of word and never also right. */
export function meaningOptions(word, list, rng = Math.random, near = []) {
  const own = new Set(senses(word.meaning));
  const fits = (w) => w.th !== word.th && w.meaning && !senses(w.meaning).some((x) => own.has(x));
  const pick = (pool, n, out) => { const p = [...pool]; while (out.length < n && p.length) { const [w] = p.splice(Math.floor(rng() * p.length), 1); if (!out.some((x) => senses(x.meaning).some((m) => senses(w.meaning).includes(m)))) out.push(w); } return out; };
  const wrong = pick(near.filter(fits), 2, []);
  pick(list.filter((w) => fits(w) && w.pos === word.pos && Math.abs(w.rank - word.rank) < 150), 3, wrong);
  pick(list.filter(fits), 3, wrong);
  const out = [word, ...wrong];
  for (let i = out.length - 1; i > 0; i -= 1) { const j = Math.floor(rng() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
  return out;
}

export const SPRINT_MIN = 8;
/** The words a one-minute word sprint asks: every word met here, the missed and newest a little more often. */
export function sprintPool(list, state) {
  return list.filter((w) => state[w.th]).map((w) => { const r = state[w.th]; return { word: w, weight: 1 + (r.n < KNOWN_STEP ? 1 : 0) + Math.min(2, r.miss / Math.max(1, r.ok)) }; });
}
export function sprintWord(pool, last = [], rng = Math.random) {
  const open = pool.filter((p) => !last.includes(p.word.th));
  const from = open.length ? open : pool;
  let x = rng() * from.reduce((a, p) => a + p.weight, 0);
  return (from.find((p) => (x -= p.weight) < 0) || from[from.length - 1]).word;
}

/** A typed meaning is right when it matches one of the word's meanings, with one slip allowed in longer words. */
export function meaningRight(typed, word) {
  const tidy = (x) => x.toLowerCase().replace(/\(.*?\)/g, "").replace(/[^a-z' ]/g, " ").replace(/\s+/g, " ").trim().replace(/^(to|a|an|the) /, "");
  const a = tidy(typed);
  if (!a) return false;
  return [word.meaning, ...word.meaning.split(/[;,/]/)].map(tidy).filter(Boolean).some((m) => m === a || (m.length >= 5 && slips(a, m) < 2));
}
function slips(a, b) {
  if (Math.abs(a.length - b.length) > 1) return 2;
  let row = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i += 1) {
    const next = [i];
    for (let j = 1; j <= b.length; j += 1) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length];
}
