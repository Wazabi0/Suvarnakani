// Checks for the Words track. Run with `node tests/words.mjs`.
import { build } from "esbuild";
import { existsSync, mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { WORDS_SRC } from "../content/words.js";
import * as W from "../words/track.js";

const root = new URL("..", import.meta.url).pathname;
const out = join(mkdtempSync(join(tmpdir(), "sk-words-")), "app.mjs");
await build({ entryPoints: [join(root, "SuvarnaKani.jsx")], bundle: true, format: "esm", platform: "node", jsx: "automatic", outfile: out, nodePaths: [join(root, "node_modules")], logLevel: "error", define: { "process.env.NODE_ENV": '"production"' } });
const T = (await import(pathToFileURL(out).href)).__test;

let failed = 0, passed = 0;
const check = (ok, msg) => { if (ok) passed += 1; else { failed += 1; console.error("✗ " + msg); } };
const eq = (a, b, msg) => check(JSON.stringify(a) === JSON.stringify(b), `${msg}: got ${JSON.stringify(a)}, want ${JSON.stringify(b)}`);
const rngOf = (seed) => () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

const course = T.courseItems("th");
const list = W.parseWords(WORDS_SRC, course);
const by = new Map(list.map((w) => [w.th, w]));
const DAY = W.DAY, t0 = new Date(2026, 11, 22, 20, 0).getTime();

// 1. The list: 1,010 words, each once, every one with a reading, a meaning and an example.
eq(list.length, 1010, "words in the list");
eq(by.size, 1010, "no spelling twice");
eq(new Set(list.map((w) => w.num)).size, 1010, "no Mali number twice");
eq(list.filter((w) => w.courseId).length, 591, "words shared with the course");
const TONE = { "\u0300": "low", "\u0301": "high", "\u0302": "falling", "\u030c": "rising" };
const toneOf = (s) => TONE[(s.normalize("NFD").match(/[\u0300\u0301\u0302\u030c]/) || [])[0]] || "mid";
const learner = /^[a-zɛɔəʉ\u0300\u0301\u0302\u030c-]+$/;
list.forEach((w) => {
  check(w.roman && w.meaning && w.pos && w.ex && w.en, `${w.th} has every field`);
  if (!w.courseId) {
    check(learner.test(w.roman.normalize("NFD")), `${w.th} ${w.roman}: only the app's own reading letters`);
    check(!/(^|-)(g|bp|dt)|--|^-|-$/.test(w.roman.replace(/ng/g, "N")), `${w.th} ${w.roman}: no Mali spelling or empty syllable left`);
    w.roman.split("-").forEach((s) => check((s.normalize("NFD").match(/[\u0300\u0301\u0302\u030c]/g) || []).length <= 1, `${w.th} ${s}: one tone mark a syllable`));
  }
});
// Where the app's own tone engine and the list part ways, the word is on the checked-by-hand list.
const odd = list.filter((w) => { if (w.courseId) return false; let r = []; try { r = T.readThai(w.th); } catch { /* unread */ } const a = w.roman.split("-"); return r.length !== a.length || r.some((s, i) => s.tone !== toneOf(a[i])); });
check(odd.length <= 45, `at most 45 words read by hand, found ${odd.length}`);
[["ธุรกิจ", "thú-rá-kìt"], ["รัฐบาล", "rát-thà-baan"], ["สำเร็จ", "sǎm-rèt"], ["ออฟฟิศ", "ɔ́ɔp-fít"], ["เส้น", "sên"], ["ยิ้ม", "yím"]].forEach(([th, r]) => eq(by.get(th)?.roman, r, `reading of ${th}`));
eq(by.get("สระ").meaning, "vowel", "สระ read sà-rà is the vowel, not the pool");

// 2. Steps: right moves up, wrong moves back one, and only the first answer of the day counts.
const run = (state, sitting, ok, now) => { const card = sitting.queue[0]; const r = W.answerCard(sitting, state, ok, now); if (r.record) state[card.th] = r.record; return r.sitting; };
{
  const state = {}; let s = W.startSitting({ list, state, srs: {}, now: t0, minutes: 5 });
  eq(s.queue[0].kind, "meet", "a new learner meets a word first");
  eq(Object.keys(state).length, 0, "starting saves nothing");
  let guard = 0; const asked = {};
  while (s.queue.length && guard++ < 500) { const c = s.queue[0]; if (c.kind === "ask") (asked[c.th] = asked[c.th] || []).push(c.dir); s = run(state, s, true, t0); }
  check(s.met.length >= 6 && s.met.length <= 12, `a 5-minute first sitting meets 6 to 12 words, got ${s.met.length}`);
  Object.entries(asked).forEach(([th, d]) => eq(d, ["hear", "say"], `${th} is asked once by meaning and once by saying it`));
  Object.values(state).forEach((r) => { eq(r.n, 0, "a new word starts on the first step"); eq(r.due, W.dayStart(t0, 1), "and comes back tomorrow"); });
  // Perfect days walk 1, 3, 7, 16, 35, 75.
  const th = s.met[0]; let now = t0; const gaps = [];
  for (let i = 0; i < 6; i += 1) { now = state[th].due + 20 * 3600e3; let x = W.startSitting({ list: [by.get(th)], state, srs: {}, now }); x = run(state, x, true, now); gaps.push(Math.round((state[th].due - W.dayStart(now)) / DAY)); check(!x.queue.length, "one right answer ends a review"); }
  eq(gaps, [3, 7, 16, 35, 75, 75], "days between right answers");
  // A miss steps back one and comes back in the same sitting without moving again.
  now = state[th].due; let x = W.startSitting({ list: [by.get(th)], state, srs: {}, now }); const n = state[th].n;
  x = run(state, x, false, now); eq(state[th].n, n - 1, "a miss steps back one"); eq(state[th].due, W.dayStart(now, 1), "and comes back tomorrow");
  check(x.queue.length === 1, "the missed word returns in the sitting"); x = run(state, x, true, now); eq(state[th].n, n - 1, "the second try doesn't move it"); check(!x.queue.length, "then it's done");
}
// Leaving before the first right answer keeps the word new.
{ const state = {}; let s = W.startSitting({ list, state, srs: {}, now: t0 }); while (s.queue[0].kind === "meet") s = run(state, s, true, t0); run(state, s, false, t0); eq(Object.keys(state).length, 0, "a word never answered right isn't saved"); }

// Every sitting ends, even with every answer wrong, and a word that never went in is new again tomorrow.
{ const state = {}; let s = W.startSitting({ list, state, srs: {}, now: t0 }), n = 0; while (s.queue.length && n < 1000) { s = run(state, s, false, t0); n += 1; } check(!s.queue.length && n <= 12 * 5, `an all-wrong sitting ends, after ${n} cards`); eq(Object.keys(state).length, 0, "and saves no word"); }
{ const th = list[0].th, state = { [th]: { n: 3, due: t0 - DAY, last: 0, t0: 0, ok: 4, miss: 0, dir: "hear" } }; let s = W.startSitting({ list: [list[0]], state, srs: {}, now: t0 }), n = 0; while (s.queue.length && n < 50) { s = run(state, s, false, t0); n += 1; } eq([n, state[th].n, state[th].due], [W.MISS_LIMIT, 2, W.dayStart(t0, 1)], "a review missed again and again steps back once and waits for tomorrow"); }

// "I know this one" skips the drill, not the proof.
{ const state = {}; const s = W.startSitting({ list, state, srs: {}, now: t0 }); const th = s.queue[0].th, r = W.claimKnown(s, t0); eq([r.record.n, r.record.due], [1, W.dayStart(t0, 3)], "a claimed word is checked in 3 days"); check(!r.sitting.queue.some((c) => c.th === th) && !r.sitting.met.includes(th) && r.sitting.claimed[0] === th, "and leaves the sitting"); eq(W.claimKnown({ ...s, queue: [{ th, kind: "ask" }] }, t0).record, null, "only while it is being met"); }

// 3. One owner: a word the course has started is never asked or introduced here.
{
  const w = list.find((x) => x.courseId), srs = { [w.courseId]: { stage: 1, next: t0 } };
  const state = { [w.th]: { n: 2, due: t0 - DAY, last: t0 - 3 * DAY, t0: 0, ok: 3, miss: 0, dir: "hear" } };
  eq(W.dueWords(list, state, srs, t0).length, 0, "a started course word isn't due here");
  eq(W.dueWords(list, state, {}, t0).length, 1, "but is due while only this track knows it");
  check(!W.newWords(list, {}, srs, 50).some((x) => x.th === w.th), "nor is it new here");
  eq([W.courseRung(state[w.th]), W.courseRung({ n: 1 }), W.courseRung(undefined)], [2, 0, 0], "a word known by ear starts higher in the course");
}

// 4. Lookalikes never arrive together (ใจ and ดีใจ swapped on nearly every review).
for (let from = 0; from < 1000; from += 25) { const got = W.newWords(list.slice(from), {}, {}, 12); got.forEach((a, i) => got.slice(i + 1).forEach((b) => check(!W.lookalikes(a, b), `${a.th} and ${b.th} arrive together`))); }
check(W.lookalikes({ th: "ใจ", meaning: "heart" }, { th: "ดีใจ", meaning: "glad" }), "ใจ and ดีใจ are lookalikes");

// 5. A long backlog fills the sitting before any new word.
{ const state = {}; list.slice(0, 200).forEach((w) => { state[w.th] = { n: 1, due: t0 - DAY, last: 0, t0: 0, ok: 1, miss: 0, dir: "hear" }; }); const s = W.startSitting({ list, state, srs: {}, now: t0, minutes: 5 }); eq(s.queue.length, 30, "5 minutes hold 30 reviews"); eq(s.left, 170, "the rest wait"); eq(s.met.length, 0, "and no new word is added"); }

// 6. Options: four, one right, none that would also be right.
const rng = rngOf(5);
list.forEach((w) => { const o = W.meaningOptions(w, list, rng); check(o.length === 4 && o.filter((x) => x.th === w.th).length === 1, `${w.th} has four options, itself once`); o.forEach((x) => check(x === w || !W.lookalikes({ th: "a", meaning: w.meaning }, { th: "b", meaning: x.meaning }), `${w.th}: ${x.meaning} would also be right`)); });

// 7. Typed meanings.
[["scan", "สแกน", true], ["to scan", "สแกน", true], ["univercity", "มหาวิทยาลัย", true], ["", "ยิ้ม", false], ["low", "ต่ำ", true], ["lot", "ต่ำ", false], ["village", "หมู่บ้าน", true]].forEach(([typed, th, ok]) => eq(W.meaningRight(typed, by.get(th)), ok, `"${typed}" for ${th}`));

// 8. Saves: rubbish is dropped, real records survive a round trip.
const rec = { n: 2, due: t0, last: t0, t0, ok: 4, miss: 1, dir: "say" };
eq(W.sanitizeWords(JSON.parse(JSON.stringify({ "ดี": rec, bad: rec, "มา": null, "ไป": { n: 99, due: t0 }, __proto__x: 1 }))), { "ดี": rec, "ไป": { n: 5, due: t0, last: 0, t0: 0, ok: 0, miss: 0, dir: "hear" } }, "sanitizeWords");
eq(W.sanitizeWords(null), {}, "no save");

// Moving over from Mali: checks passed and due dates come along, and pasting twice changes nothing.
{
  const day = Math.floor(t0 / DAY), card = (o) => ({ s: 5, d: 5, day, grade: 3, start: day - 20, reps: 9, lapses: 2, stamp: t0 - DAY, due: t0 + 2 * DAY, mode: "read", ...o });
  const save = JSON.stringify({ version: 1, cards: { 1: card({ step: "long", due: t0 + 15 * DAY }), 2: card({ step: "week", mode: "say" }), 3: card({ step: "three" }), 4: card({ step: "short", due: t0 }), 7: card({ step: "long", due: t0 + 60 * DAY }), 1011: card({ step: "day" }), 1095: card({ step: "day" }) } });
  const m = W.importMali(save, list, {}, t0), at = (num) => m.words[list.find((w) => w.num === num).th];
  eq([1, 2, 3, 4, 7].map((k) => at(k).n), [3, 2, 1, 0, 5], "Mali's steps become checks passed");
  eq([m.moved, m.known, m.phrases, m.own], [5, 2, 1, 1], "what moved is counted");
  eq([at(2).due, at(2).dir, at(2).ok, at(2).miss], [W.dayStart(t0, 2), "say", 7, 2], "the due date, direction and answers come along");
  const again = W.importMali(save, list, m.words, t0);
  eq([again.moved, again.kept, JSON.stringify(again.words) === JSON.stringify(m.words)], [0, 5, true], "a second paste changes nothing");
  const newer = { ...m.words, [by.get("ขอบคุณ").th]: { ...rec, last: t0 } };
  eq(W.importMali(save, list, newer, t0).words["ขอบคุณ"], newer["ขอบคุณ"], "a word practised here since then keeps its own record");
  eq(["", "hello", "{}", '{"version":1,"cards":[]}', '{"version":2,"cards":{}}'].map((x) => W.importMali(x, list)), [null, null, null, null, null], "anything else is refused");
  eq(W.sanitizeWords(m.words), m.words, "moved records pass the save check");
  if (process.env.MALI_SAVE) { const real = W.importMali(readFileSync(process.env.MALI_SAVE, "utf8"), list, {}, Date.now()); console.log("  real Mali export:", real && [real.moved, real.known, real.phrases, real.own]); check(!!real && real.moved > 0, "a real Mali export moves over"); }
}

// 9. The sprint draws from every met word and doesn't repeat the last ones.
{ const state = {}; list.slice(0, 10).forEach((w, i) => { state[w.th] = { ...rec, n: i % 5 }; }); const pool = W.sprintPool(list, state); eq(pool.length, 10, "sprint pool"); const seen = new Set(); let last = []; for (let i = 0; i < 300; i += 1) { const w = W.sprintWord(pool, last, rng); check(!last.includes(w.th), "no quick repeat"); seen.add(w.th); last = [w.th, ...last].slice(0, 3); } eq(seen.size, 10, "every word comes up"); }

// 10. Sixty days at 12 minutes with one answer in four wrong: the queue never jams, and new words keep coming.
{
  const state = {}, r = rngOf(11); let metAt30 = 0;
  for (let d = 0; d < 60; d += 1) { const now = W.dayStart(t0, d) + 20 * 3600e3; let s = W.startSitting({ list, state, srs: {}, now, minutes: 12 }); let sec = 0; while (s.queue.length && sec < 720) { sec += 10; const c = s.queue[0]; const res = W.answerCard(s, state, r() < 0.74, now, sec); if (res.record) state[c.th] = res.record; s = res.sitting; } if (d === 29) metAt30 = Object.keys(state).length; }
  const met = Object.keys(state).length, known = Object.values(state).filter((x) => x.n >= W.KNOWN_STEP).length;
  console.log(`  60 days at 74% right: ${metAt30} words met by day 30, ${met} by day 60, ${known} past the 7-day check`);
  check(met > 200 && met > metAt30 + 60 && known > 60, `words keep coming (${metAt30}, ${met}, ${known})`);
}
// 11. Josh's kind of save: opening the track changes no course card (run with SK_SAVE=path to use a real backup).
if (process.env.SK_SAVE && existsSync(process.env.SK_SAVE)) { const b = JSON.parse(readFileSync(process.env.SK_SAVE, "utf8")), srs = b.state.srs, was = JSON.stringify(srs); const s = W.startSitting({ list, state: {}, srs, now: t0, minutes: 5 }); console.log("  on the save:", JSON.stringify(W.wordStats(list, {}, srs, t0)), "first words:", s.met.concat(s.fresh).join(" ")); eq(JSON.stringify(srs), was, "the course's own memory is untouched"); check(!s.met.concat(s.fresh).some((th) => W.inCourse(by.get(th), srs)), "no started course word is offered"); }

console.log(`${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
