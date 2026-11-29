// Builds the Lao check sheet's data from what the app shows (L15, LAO-12), riskiest first:
// lines swapped word for word from Thai, Lao meanings, Lao-only signs, hand-written lines and
// stories, letter names, words spelt like Thai, then a few tone questions.
// Run from the repo root: node scripts/content/lao-check.mjs > data.json
// Row ids stay stable between runs (item ids, sen-<line>, st-<story>-<n>, …), so a checker's
// answers, saved by id, still match after the sheet is rebuilt.
import { build } from "esbuild";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const root = new URL("../..", import.meta.url).pathname;
const out = join(mkdtempSync(join(tmpdir(), "sk-laocheck-")), "app.mjs");
await build({
  entryPoints: [join(root, "SuvarnaKani.jsx")], bundle: true, format: "esm", platform: "node", jsx: "automatic",
  outfile: out, nodePaths: [join(root, "node_modules")], logLevel: "error",
  define: { "process.env.NODE_ENV": '"production"' },
});
const T = (await import(pathToFileURL(out).href)).__test;

const LAO = /[຀-໿]/;
const tones = (it) => (it.tone || []).join(" ");
const rows = [];
const add = (sec, row) => rows.push({ s: sec, ...row });
const lo = T.courseItems("lo");
const raw = new Map([...T.CURRICULUM, ...T.LAO_ONLY_ITEMS, ...T.GARDEN_ITEMS].map((i) => [i.id, i]));
const marks = /[่-์່-໌]/g;
// A Lao word is "spelt like Thai" when its Thai spelling, tone marks aside, is within a letter
// or two of the Thai word (ປາ ปา for ปลา, ຊ້າງ ซ้าง for ช้าง): the same word, by the bridge laws.
const dist = (a, b) => {
  const row = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i += 1) {
    let prev = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j += 1) { const tmp = row[j]; row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = tmp; }
  }
  return row[b.length];
};
const cognate = (it) => {
  const a = [...T.laoToThai(it.lo).replace(marks, "")];
  const b = [...(it.th || "").replace(marks, "")];
  return dist(a, b) <= (Math.max(a.length, b.length) <= 4 ? 1 : 2);
};

// 1. Lines made word for word from Thai: hidden from reviews until marked.
T.SENTENCES.filter((x) => x.script === "lo" && x.swapped).forEach((x) => {
  const th = T.SENTENCES.find((y) => y.id === x.id && y.script === "th");
  add("swapped", { id: `sen-${x.id}`, k: "sentence", lo: x.words.map((w) => w.w).join(" "), th: th ? th.words.map((w) => w.w).join("") : "", m: x.gloss });
});

// 2. Lao meanings: words that differ from Thai, Lao meanings set by hand, and merged cards.
const words = lo.filter((i) => i.tier !== "glyph");
const meaningRisk = (i) => !cognate(i) || i.merged || raw.get(i.id)?.loMeaning;
const wordRow = (i) => ({ id: i.id, k: "word", lo: i.lo, th: i.th, r: i.loRoman, m: i.meaning, t: tones(i), ...(i.merged ? { n: "One card for several meanings" } : {}) });
words.filter(meaningRisk).forEach((i) => add("meanings", wordRow(i)));

// 3. Letters and signs only Lao has, and Lao vowel and mark names.
const glyphs = lo.filter((i) => i.tier === "glyph");
const laoOnly = new Set(T.LAO_ONLY_ITEMS.map((i) => i.id));
glyphs.filter((i) => laoOnly.has(i.id) || i.sign).forEach((i) => add("signs", { id: i.id, k: "letter", lo: i.lo, th: i.th || "", r: i.loRoman, m: i.meaning }));

// 4. Lines written by hand: garden and slicer lines, stories, street signs and packs, talk paths.
T.SENTENCES.filter((x) => x.script === "lo" && !x.swapped).forEach((x) => add("lines", { id: `sen-${x.id}`, k: "sentence", lo: x.words.map((w) => w.w).join(" "), m: x.gloss }));
T.LIBRARY.forEach((st) => T.storyText(st, "lo").forEach((line, n) => {
  const text = line.tokens.filter((t) => LAO.test(t.t)).map((t) => t.t).join(" ");
  if (text) add("stories", { id: `st-${st.id}-${n + 1}`, k: "sentence", lo: text, m: `${st.title}: ${line.en}` });
}));
const lineText = (l) => l.filter((t) => LAO.test(t.t || "")).map((t) => t.t).join(" ");
T.STREET_PACKS.filter((p) => p.script === "lo").forEach((p) => p.lines.forEach((l, n) => add("stories", { id: `sp-${p.id}-${n + 1}`, k: "sentence", lo: lineText(l), m: `${p.title}: ${l.map((t) => t.m || "").filter(Boolean).join(" · ")}` })));
T.SIGN_PACKS().filter((p) => p.script === "lo").forEach((p) => p.lines.forEach((l, n) => add("stories", { id: `sg-${p.id}-${n + 1}`, k: "sentence", lo: lineText(l), m: `${p.title}: ${(p.src || "").trim().split("\n")[n]?.split("::")[1]?.trim() || ""}` })));
T.TALK_PATHS.filter((p) => p.script === "lo").forEach((p) => Object.entries(p.nodes).forEach(([node, v]) => {
  if (v.say) add("stories", { id: `tp-${p.id}-${node}`, k: "sentence", lo: v.say[0], r: v.say[1], m: `${p.title}: ${v.say[2]}` });
  (v.opts || []).forEach((o, n) => add("stories", { id: `tp-${p.id}-${node}-${n + 1}`, k: "sentence", lo: o[0], r: o[1], m: `${p.title} (you): ${o[2]}` }));
}));

// 5. Letter names.
glyphs.filter((i) => !laoOnly.has(i.id) && !i.sign).forEach((i) => add("letters", { id: i.id, k: "letter", lo: i.lo, th: i.th || "", r: i.loRoman, m: i.meaning }));

// 6. Words spelt like Thai, with the meaning the Thai word has.
words.filter((i) => !meaningRisk(i)).forEach((i) => add("words", wordRow(i)));

// 7. Tone questions: the two places Lao speakers vary (LAO-12).
const word = (l) => words.find((i) => i.lo === l);
[["ກາ", "Does mid-class live ກາ (and ໄປ) have the same rising tone as high-class ຂາ?"], ["ໄປ", "Same question: does ໄປ rise like ຂາ?"], ["ບໍ່", "Does ◌່ sound mid on every class: ບໍ່ (mid class), ແມ່ and ພໍ່ (low class)?"], ["ແມ່", "Same question for ແມ່."], ["ພໍ່", "Same question for ພໍ່."]].forEach(([l, q]) => {
  const i = word(l);
  if (i) add("tones", { id: `tone-${i.id}`, k: "word", lo: i.lo, th: i.th, r: i.loRoman, m: i.meaning, t: tones(i), n: q });
});

const SECS = [
  { id: "swapped", title: "Sentences made word for word from Thai", note: "Each Thai word was swapped for its Lao twin, so the grammar may be Thai. The app keeps these out of reviews until you mark them. Please write the natural Lao." },
  { id: "meanings", title: "Lao meanings", note: "Words that differ from Thai, meanings written for Lao, and cards that hold more than one meaning. Is the English right for the Lao word?" },
  { id: "signs", title: "Lao vowels, marks and letters Thai doesn't have", note: "The sign and its name." },
  { id: "lines", title: "Sentences written by hand", note: "Short lines from the lessons and the Word Garden." },
  { id: "stories", title: "Stories, signs and conversations", note: "Lantern Library stories, street signs, market chat and the guesthouse conversation." },
  { id: "letters", title: "Letter names", note: "Each consonant with its name word." },
  { id: "words", title: "Words spelt like Thai", note: "Lower risk: these share the Thai spelling. Check the spelling, reading and tone." },
  { id: "tones", title: "Tone questions", note: "Two places where speakers differ. A note is most helpful here." },
];
const used = new Set(rows.map((r) => r.s));
const ids = rows.map((r) => r.id);
if (new Set(ids).size !== ids.length) throw new Error(`duplicate row ids: ${ids.filter((x, i) => ids.indexOf(x) !== i).slice(0, 5).join(", ")}`);
const { version } = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
console.log(JSON.stringify({ version, secs: SECS.filter((s) => used.has(s.id)), rows }));
