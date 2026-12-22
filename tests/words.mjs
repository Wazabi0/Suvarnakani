// Checks for the Words track. Run with `node tests/words.mjs`.
import { build } from "esbuild";
import { existsSync, mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { WORDS_SRC } from "../content/words.js";
import * as W from "../words/track.js";
import * as L from "../words/lines.js";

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

// 9. The sprint draws from every met word and doesn't repeat the last ones.
{ const state = { [list[3].th]: { ...rec } }; const own = list.find((w) => w.courseId); const srs = { [own.courseId]: { stage: 1 } }; eq(W.metWords(list, state, srs).map((w) => w.th).sort(), [list[3].th, own.th].sort(), "the sprint asks words met here or with their letters"); eq(W.metWords(list, {}, {}).length, 0, "and nothing else"); }
// Time off moves a word that came due while away, and leaves the rest alone.
{ const since = t0 + DAY, back = t0 + 6 * DAY; const s = W.shiftWords({ a: { ...rec, last: t0, due: W.dayStart(t0, 3) }, b: { ...rec, last: t0, due: W.dayStart(t0) }, c: { ...rec, last: t0 + 2 * DAY, due: W.dayStart(t0, 5) } }, since, back); eq([s.a.due, s.b.due, s.c.due], [W.dayStart(t0, 8), W.dayStart(t0), W.dayStart(t0, 5)], "time off"); }

// 10. Sixty days at 12 minutes with one answer in four wrong: the queue never jams, and new words keep coming.
{
  const state = {}, r = rngOf(11); let metAt30 = 0;
  for (let d = 0; d < 60; d += 1) { const now = W.dayStart(t0, d) + 20 * 3600e3; let s = W.startSitting({ list, state, srs: {}, now, minutes: 12 }); let sec = 0; while (s.queue.length && sec < 720) { sec += 10; const c = s.queue[0]; const res = W.answerCard(s, state, r() < 0.74, now, sec); if (res.record) state[c.th] = res.record; s = res.sitting; } if (d === 29) metAt30 = Object.keys(state).length; }
  const met = Object.keys(state).length, known = Object.values(state).filter((x) => x.n >= W.KNOWN_STEP).length;
  console.log(`  60 days at 74% right: ${metAt30} words met by day 30, ${met} by day 60, ${known} past the 7-day check`);
  check(met > 200 && met > metAt30 + 60 && known > 60, `words keep coming (${metAt30}, ${met}, ${known})`);
}
// Every word has a scene, and its gap shows once.
check(list.every((w) => w.scenes.length >= 1 && w.scenes.every((x) => x.split("_").length === 2)), "every word has a scene with one gap");
eq(list.filter((w) => /Josh/.test(w.scenes.join(" ") + w.ex + w.en)).length, 0, "no names of real people");

// Everyday lines: only readable ones, due before new, a waiting letter first, and no line twice.
{
  const known = new Set([..."กขคงจชดตนบปผมยรลวสหอาิีึืุูเแโใไะัำ็่้์"]);
  const ready = (t) => [...t].every((c) => !/[ก-๙]/.test(c) || known.has(c));
  const all = L.everydayLines(list), open = L.readableLines(list, ready);
  eq(new Set(all.map((w) => w.ex)).size, all.length, "no line twice");
  check(open.length > 200 && open.every((w) => ready(w.ex)), `only lines whose letters are known (${open.length})`);
  const none = L.nextLines({ list, ready: () => false, now: t0 }); eq(none, [], "no letters, no lines");
  const first = L.nextLines({ list, ready, now: t0 }); eq(first.length, 3, "three a day");
  const aimed = L.nextLines({ list, ready, aim: ["ข"], now: t0 }); check(aimed.every((w) => w.ex.includes("ข")), "a letter that lessons wait on comes first");
  const met = open.find((w) => w.rank > 300 && [...w.ex].length < 14); eq(L.nextLines({ list, ready, state: { [met.th]: {} }, now: t0 })[0].num, met.num, "then lines whose word you've met");
  let read = Object.fromEntries(first.map((w, i) => [w.num, L.lineRead(undefined, i > 0, t0)]));
  const day = (n) => W.dayStart(t0, n) + 9 * 3600e3;
  eq([read[first[0].num].due, read[first[1].num].due], [W.dayStart(t0, 1), W.dayStart(t0, 7)], "a missed line comes back tomorrow, one you read in a week");
  check(!L.nextLines({ list, ready, read, now: t0 }).some((w) => read[w.num]), "nothing comes back the same day");
  eq(L.nextLines({ list, ready, read, now: day(1) })[0].num, first[0].num, "the missed one leads the next day");
  read = { ...read, [first[1].num]: L.lineRead(read[first[1].num], true, day(7)) }; eq(read[first[1].num].due, W.dayStart(day(7), 30), "then a month");
  eq(L.sanitizeLines({ 5: { n: 9, due: 3 }, x: { n: 1, due: 1 }, 6: null, 7: { n: 1 } }), { 5: { n: 3, due: 3, last: 0 } }, "sanitizeLines");
}
// Walking mode: what needs it most first, in groups of four, each group once from Thai and once from English.
{
  const now = t0 + 10 * DAY, r = (x) => ({ ...rec, ...x });
  const [a, b, c, d, e] = list.slice(0, 5).map((w) => w.th);
  const state = { [a]: r({ n: 4, due: now + 9 * DAY }), [b]: r({ n: 0, due: now - 1 }), [c]: r({ n: 0, due: now - 1, ok: 1, miss: 4 }), [d]: r({ n: 2, due: now + DAY }), [e]: r({ n: 3, due: now - 1 }) };
  const got = W.listenList({ list, state, now });
  eq(got.map((x) => x.word.th), [c, b, e, d, c, b, e, d, a, a], "due and shaky words first, groups of four");
  eq(got.map((x) => x.say), [false, false, false, false, true, true, true, true, false, true], "Thai first, then English first");
  eq(W.listenList({ list, state: {}, now }), [], "nothing met, nothing to play");
  eq(W.listenList({ list, state: Object.fromEntries(list.slice(0, 40).map((w) => [w.th, rec])), now }).length, 24, "12 words at most");
  eq([W.spokenMeaning("sorry / excuse me"), W.spokenMeaning("polite particle (male speaker)"), W.spokenMeaning("oil; petrol; gas"), W.spokenMeaning("(hello)")], ["sorry, or excuse me", "polite particle", "oil, or petrol", "hello"], "meanings as a voice reads them");
  check(list.every((w) => /[a-z]/i.test(W.spokenMeaning(w.meaning)) && !/[()/;]/.test(W.spokenMeaning(w.meaning))), "every meaning can be spoken");
}
// 11. Josh's kind of save: opening the track changes no course card (run with SK_SAVE=path to use a real backup).
if (process.env.SK_SAVE && existsSync(process.env.SK_SAVE)) { const b = JSON.parse(readFileSync(process.env.SK_SAVE, "utf8")), srs = b.state.srs, was = JSON.stringify(srs); const s = W.startSitting({ list, state: {}, srs, now: t0, minutes: 5 }); console.log("  on the save:", JSON.stringify(W.wordStats(list, {}, srs, t0)), "first words:", s.met.concat(s.fresh).join(" ")); eq(JSON.stringify(srs), was, "the course's own memory is untouched"); check(!s.met.concat(s.fresh).some((th) => W.inCourse(by.get(th), srs)), "no started course word is offered"); }

console.log(`${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
