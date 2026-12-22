// Tone and course checks. Run with `npm test`; the Pages workflow runs it before
// every deploy, so a change that breaks a tone never reaches the phone.
import { build } from "esbuild";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const root = new URL("..", import.meta.url).pathname;
const tmp = mkdtempSync(join(tmpdir(), "sk-test-"));
const out = join(tmp, "app.mjs");
await build({
  entryPoints: [join(root, "SuvarnaKani.jsx")], bundle: true, format: "esm", platform: "node", jsx: "automatic",
  outfile: out, nodePaths: [join(root, "node_modules")], logLevel: "error",
  define: { "process.env.NODE_ENV": '"production"' },
});
const T = (await import(pathToFileURL(out).href)).__test;
// The speech watchdogs run 20 times faster here: the fake speech engine answers in milliseconds (TST-10).
const SPEECH_REAL = { ...T.SPEECH_TIMING };
Object.keys(T.SPEECH_TIMING).forEach((k) => { T.SPEECH_TIMING[k] = Math.round(T.SPEECH_TIMING[k] / 20); });

let failed = 0, passed = 0;
const check = (ok, msg) => { if (ok) passed += 1; else { failed += 1; console.error("✗ " + msg); } };
const eq = (a, b, msg) => check(JSON.stringify(a) === JSON.stringify(b), `${msg}: got ${JSON.stringify(a)}, want ${JSON.stringify(b)}`);

// 1. Every single-syllable Thai item with tone parts matches the engine.
let toned = 0;
for (const it of T.CURRICULUM) {
  if (!it.parts) continue;
  toned += 1;
  const got = T.computeTone(it.parts).tone;
  check(it.tone?.[0] === got || (it.tone?.length > 1 && it.tone.includes(got)), `${it.id} ${it.th}: engine says ${got}, item says ${it.tone}`);
}
check(toned >= 40, `expected at least 40 items with tone parts, found ${toned}`);

// 2. The tone rule table (Bangkok).
const R = (cls, live, long, mark, hn) => T.computeTone({ cls, live, long, mark, hn }).tone;
eq(R("mid", true, true, "none"), "mid", "mid live");
eq(R("high", true, true, "none"), "rising", "high live");
eq(R("low", true, true, "none"), "mid", "low live");
eq(R("mid", false, false, "none"), "low", "mid dead");
eq(R("high", false, true, "none"), "low", "high dead");
eq(R("low", false, false, "none"), "high", "low dead short");
eq(R("low", false, true, "none"), "falling", "low dead long");
eq(R("mid", true, true, "ek"), "low", "mid ek");
eq(R("low", true, true, "ek"), "falling", "low ek");
eq(R("mid", true, true, "tho"), "falling", "mid tho");
eq(R("low", true, true, "tho"), "high", "low tho");
eq(R("mid", true, true, "tri"), "high", "mid tri");
eq(R("mid", true, true, "jat"), "rising", "mid jattawa");
eq(R("low", true, true, "none", true), "rising", "ห นำ promotes low to high");

// 3. Lao syllables and Vientiane tones.
eq(T.laoSyllables("ສະບາຍດີ"), ["ສະ", "ບາຍ", "ດີ"], "split ສະບາຍດີ");
eq(T.laoSyllables("ຕະຫຼາດ"), ["ຕະ", "ຫຼາດ"], "split ຕະຫຼາດ");
const lt = (w) => T.laoSyllables(w).map((s) => T.laoSyllable(s)?.tone);
eq(lt("ມາ"), ["lo_high"], "ມາ low live");
eq(lt("ໝາ"), ["lo_rising"], "ໝາ high live");
eq(lt("ປາ"), ["lo_rising"], "ປາ mid live");
eq(lt("ມ້າ"), ["lo_highfall"], "ມ້າ low + tho");
eq(lt("ຂ້າ"), ["lo_lowfall"], "ຂ້າ high + tho");
eq(lt("ປ່າ"), ["lo_mid"], "ປ່າ ek");
const lao = T.courseItems("lo");
const untoned = lao.filter((it) => it.tier !== "glyph" && !(it.tone?.length));
check(untoned.length <= 3, `Lao words without tones: ${untoned.map((i) => i.lo).join(" ")}`);
check(lao.every((it) => it.tier !== "glyph" || !it.tone.length), "Lao glyphs carry no tone");
for (const it of lao) for (const t of it.tone || []) check(!!T.TONES[t]?.lao, `${it.id} has non-Lao tone ${t}`);

// 4. Course integrity.
const ids = T.CURRICULUM.map((i) => i.id);
check(new Set(ids).size === ids.length, "item ids are unique");
for (const it of T.CURRICULUM) check(it.accept?.length && it.meaning && it.level >= 1, `${it.id} has accept, meaning and level`);

// 5. Scheduling sanity: a correct answer pushes the next review out.
const s1 = T.scheduleItem({}, { read: 3 }, 0);
const s2 = T.scheduleItem(s1, { read: 3 }, s1.next);
check(s2.next - s1.next > s1.next, "second success waits longer than the first");

// 6. Particles and backups.
eq(T.politeLine({ th: "ไม่ครับ เท่าไรครับ", r: "mâi khráp, thâo-rai khráp", syl: ["mâi", "khráp", "thâo", "rai", "khráp"], tones: ["falling", "high", "falling", "mid", "high"] }, "female"),
  { th: "ไม่ค่ะ เท่าไรคะ", r: "mâi khâ, thâo-rai khá", syl: ["mâi", "khâ", "thâo", "rai", "khá"], tones: ["falling", "falling", "falling", "mid", "high"] }, "female particles");
eq(T.politeLine({ th: "ขอบคุณครับ" }, "unset").th, "ขอบคุณครับ/ค่ะ", "unset shows both");
eq(T.loadPrefs(undefined).particle, "male", "ครับ is the default particle");
eq(T.loadPrefs({ particle: "unset" }).particle, "male", "old unpicked saves move to ครับ");
eq(T.loadPrefs({ particle: "unset", particleSet: true }).particle, "unset", "a chosen Show both is kept");
eq(T.loadPrefs({ particle: "female" }).particle, "female", "a chosen female particle is kept");
const b = T.makeBackup({ srs: { a: { stage: 2 } } });
eq(T.readBackup(JSON.stringify(b)).state, { srs: { a: { stage: 2 } } }, "backup round trip");
let threw = false; try { T.readBackup("{\"x\":1}"); } catch { threw = true; }
check(threw, "a non-backup file is refused");
// Damaged saves are repaired instead of white-screening the app (K1).
{
  const now = 1_800_000_000_000;
  const r = T.sanitizeState({ onboarded: true, mode: "xx", garden: {}, log: [], trials: 5, prefs: null,
    srs: { a: null, b: { stage: 2, next: null }, c: { stage: 7, next: "soon" }, d: { stage: 5, next: null }, e: { stage: 3, next: NaN, fsrs: 4 }, f: { stage: 1, next: now + 5 }, __new: { n: 2 } },
    sentSrs: { s1: "x", s2: { stage: 4, next: null } }, prodSrs: [] }, now);
  check(!r.broken, "a readable save with damaged parts still opens");
  check(!("a" in r.state.srs), "a card saved as null is dropped");
  eq(r.state.srs.b.next, now, "a live card whose date was lost comes due now");
  check(r.state.srs.c.stage === 5 && r.state.srs.c.next === Infinity, "an out-of-range stage is clamped and a broken date on a finished card stays finished");
  check(r.state.srs.d.next === Infinity, "a finished card saved as null stays finished");
  check(r.state.srs.e.next === now && !("fsrs" in r.state.srs.e), "a NaN date comes due now and a broken memory record is dropped");
  eq(r.state.srs.f.next, now + 5, "a healthy card is untouched");
  eq(r.state.srs.__new, { n: 2 }, "deck counters are kept");
  check(!("s1" in r.state.sentSrs) && r.state.sentSrs.s2.next === now, "sentence cards are repaired the same way");
  check(!("garden" in r.state) && !("log" in r.state) && !("trials" in r.state) && !("prodSrs" in r.state) && !("mode" in r.state) && !("prefs" in r.state), "parts with the wrong type are left out");
  eq([...r.problems].sort(), ["garden", "log", "mode", "prodSrs", "sentSrs s1", "srs a", "srs c", "srs e", "trials"], "every repair is named");
  eq(T.sanitizeState({ srs: { a: { stage: 2, next: now } }, garden: ["people", 4] }).problems, [], "garden ids that aren't text are dropped quietly");
  check(T.sanitizeState([]).broken && T.sanitizeState(null).broken && T.sanitizeState("x").broken, "a save that isn't a record can't be read");
}
// Backup files are checked before they replace anything (K2).
{
  const good = { srs: { a: { stage: 2, next: 5 } }, log: { "2026-11-01": { reviews: 3 } } };
  const refuses = (obj, msg, re) => { let m = ""; try { T.readBackup(typeof obj === "string" ? obj : JSON.stringify(obj)); } catch (e) { m = e.message; } check(re.test(m), `${msg}: got "${m}"`); };
  refuses("not json", "a file that isn't JSON is refused", /isn't JSON/);
  refuses({ app: "suvarnakani", state: [] }, "a backup whose progress is a list is refused", /isn't a SuvarṇaKani backup/);
  refuses({ ...T.makeBackup(good), schema: T.SCHEMA + 1 }, "a backup from a newer version is refused", /newer version/);
  refuses(T.makeBackup({}), "a backup with no progress is refused", /no progress/);
  refuses(T.makeBackup({ ...good, log: "x", garden: 3 }), "a backup with damaged parts is refused", /damaged: its log, garden parts are unreadable/);
  eq(T.makeBackup(good).schema, T.SCHEMA, "backups carry the schema version");
  const lying = { ...T.makeBackup(good), summary: { started: 900, burned: 900, days: 900 } };
  eq(T.readBackup(JSON.stringify(lying)).summary, { started: 1, burned: 0, days: 1 }, "the summary is worked out from the progress, not taken from the file");
  const extra = { ...T.makeBackup(good),
    voices: [{ key: "th:ก", type: "audio/webm", data: "AAAA" }, { key: 4, type: "audio/webm", data: "AAAA" }, { key: "x", type: "text/html", data: "AAAA" }, { key: "y", type: "audio/mp4", data: "<script>" }],
    reviews: [{ t: 1, id: "a", track: "read", g: 3 }, { t: "x", id: "a", track: "read", g: 3 }, null] };
  const rb = T.readBackup(JSON.stringify(extra));
  eq(rb.voices.map((v) => v.key), ["th:ก"], "only well-formed audio recordings are restored");
  eq(rb.reviews.length, 1, "only well-formed review records are restored");
  eq(rb.skipped, 3, "skipped recordings are counted");
  eq(T.readBackup(JSON.stringify(T.makeBackup(good))).reviews, null, "an older backup without a review log leaves the log alone");
  eq(T.backupSummary(null), { started: 0, burned: 0, days: 0 }, "a summary of nothing is empty");
  check(/update to 0\.45\.0/.test(T.snapshotLabel({ kind: "update", label: "0.45.0", at: 0 })), "update snapshots name the version");
}
check(T.verCmp("0.20.0", "0.9.0") > 0, "version compare is numeric");

// 7. Thai reading engine: syllable splits, romanisation and tones from spelling alone.
const READS = {
  "กิน": "kin:mid", "บ้าน": "bâan:falling", "ช้าง": "cháang:high", "สวัสดี": "sà:low wàt:low dii:mid", "ขอบคุณ": "khɔ̀ɔp:low khun:mid",
  "รัก": "rák:high", "รถ": "rót:high", "ประเทศ": "prà:low thêet:falling", "เด็ก": "dèk:low", "กลับ": "klàp:low", "ขวา": "khwǎa:rising",
  "ความ": "khwaam:mid", "ทราย": "saai:mid", "สร้าง": "sâang:falling", "จริง": "jing:mid", "อยาก": "yàak:low", "อยู่": "yùu:low",
  "ตลาด": "tà:low làat:low", "สนาม": "sà:low nǎam:rising", "ขนม": "khà:low nǒm:rising", "ห้องน้ำ": "hɔ̂ng:falling náam:high",
  "เปิด": "pə̀ət:low", "ครับ": "khráp:high", "ค่ะ": "khâ:falling", "ไหม": "mǎi:rising", "หนังสือ": "nǎng:rising sʉ̌ʉ:rising",
  "ข้าวผัดกุ้ง": "khâaw:falling phàt:low kûng:falling", "เรียน": "rian:mid", "เมือง": "mʉang:mid", "ไทย": "thai:mid", "เขา": "khǎo:rising",
  "ภาษา": "phaa:mid sǎa:rising", "จันทร์": "jan:mid", "สมุด": "sà:low mùt:low", "ผู้หญิง": "phûu:falling yǐng:rising", "สบาย": "sà:low baai:mid",
  "ขอโทษ": "khɔ̌ɔ:rising thôot:falling", "ผลไม้": "phǒn:rising lá:high mái:high", "ก็": "kɔ̂:falling", "เก้า": "kâao:falling",
};
for (const [w, want] of Object.entries(READS)) eq(T.readThai(w).map((x) => `${x.roman}:${x.tone}`).join(" "), want, `read ${w}`);
// Golden readings (0.51, X7/TONE-12): the words the engine used to get wrong. Months and linking
// syllables, leading consonants, the ร rules, silent letters, words said short and loanwords.
const GOLDEN = {
  "มีนาคม": "mii:mid naa:mid khom:mid", "ตุลาคม": "tù:low laa:mid khom:mid", "ธันวาคม": "than:mid waa:mid khom:mid",
  "สิงหาคม": "sǐng:rising hǎa:rising khom:mid", "เมษายน": "mee:mid sǎa:rising yon:mid", "กันยายน": "kan:mid yaa:mid yon:mid",
  "มิถุนายน": "mí:high thù:low naa:mid yon:mid", "มกราคม": "mók:high kà:low raa:mid khom:mid", "กรกฎาคม": "kà:low rá:high kà:low daa:mid khom:mid",
  "พฤษภาคม": "phrʉ́t:high sà:low phaa:mid khom:mid", "พฤศจิกายน": "phrʉ́t:high sà:low jì:low kaa:mid yon:mid",
  "มีความสุข": "mii:mid khwaam:mid sùk:low", "ไปรษณีย์": "prai:mid sà:low nii:mid", "ฉลาด": "chà:low làat:low", "ตลก": "tà:low lòk:low",
  "ขยะ": "khà:low yà:low", "สนิท": "sà:low nìt:low", "ผลิต": "phà:low lìt:low", "สลัด": "sà:low làt:low", "ขยับ": "khà:low yàp:low",
  "ฉลอง": "chà:low lɔ̌ɔng:rising", "ขนุน": "khà:low nǔn:rising", "ขโมย": "khà:low mǒoi:rising", "สามารถ": "sǎa:rising mâat:falling",
  "บริษัท": "bɔɔ:mid rí:high sàt:low", "ญาติ": "yâat:falling", "กรุณา": "kà:low rú:high naa:mid", "โทรศัพท์": "thoo:mid rá:high sàp:low",
  "สกปรก": "sòk:low kà:low pròk:low", "ภรรยา": "phan:mid rá:high yaa:mid", "บัตร": "bàt:low", "ภูมิใจ": "phuum:mid jai:mid",
  "ภาษาอังกฤษ": "phaa:mid sǎa:rising ang:mid krìt:low", "แผนก": "phà:low nɛ̀ɛk:low", "เลย": "ləəi:mid", "เคย": "khəəi:mid", "เนย": "nəəi:mid",
  "พร": "phɔɔn:mid", "ละคร": "lá:high khɔɔn:mid", "นคร": "ná:high khɔɔn:mid", "อักษร": "àk:low sɔ̌ɔn:rising", "ศร": "sɔ̌ɔn:rising",
  "จราจร": "jà:low raa:mid jɔɔn:mid", "ธรรม": "tham:mid", "กรรม": "kam:mid", "พรรค": "phák:high", "บรรทัด": "ban:mid thát:high",
  "ธรรมดา": "tham:mid má:high daa:mid", "ธรรมชาติ": "tham:mid má:high châat:falling", "เพชร": "phét:high", "มิตร": "mít:high", "จักร": "jàk:low",
  "สมุทร": "sà:low mùt:low", "บริการ": "bɔɔ:mid rí:high kaan:mid", "ชาติ": "châat:falling", "เหตุ": "hèet:low", "ธาตุ": "thâat:falling",
  "เกียรติ": "kìat:low", "ประวัติ": "prà:low wàt:low", "คุณภาพ": "khun:mid ná:high phâap:falling", "ราชการ": "râat:falling chá:high kaan:mid",
  "สุขภาพ": "sùk:low khà:low phâap:falling", "ปกติ": "pòk:low kà:low tì:low", "จักรยาน": "jàk:low krà:low yaan:mid", "ตุ๊กตา": "túk:high kà:low taa:mid",
  "วิทยาลัย": "wít:high thá:high yaa:mid lai:mid", "โทรทัศน์": "thoo:mid rá:high thát:high", "ประวัติศาสตร์": "prà:low wàt:low tì:low sàat:low",
  "มหาวิทยาลัย": "má:high hǎa:rising wít:high thá:high yaa:mid lai:mid", "แสดง": "sà:low dɛɛng:mid", "เสมอ": "sà:low mə̌ə:rising",
  "เฉพาะ": "chà:low phɔ́:high", "เสด็จ": "sà:low dèt:low", "อังกฤษ": "ang:mid krìt:low", "ทฤษฎี": "thrít:high sà:low dii:mid",
  "ประพฤติ": "prà:low phrʉ́t:high", "เก่ง": "kèng:low", "เล่น": "lên:falling", "ห้อง": "hɔ̂ng:falling", "เปล่า": "plàao:low",
  "หนาว": "nǎaw:rising", "ด้วย": "dûai:falling", "ช่วย": "chûai:falling", "สวย": "sǔai:rising",
};
for (const [w, want] of Object.entries(GOLDEN)) eq(T.readThai(w).map((x) => `${x.roman}:${x.tone}`).join(" "), want, `golden ${w}`);
check(T.segmentThai("ฉลองวันเกิด")[0].syllables.map((x) => x.tone).join(" ") === "low rising", "ฉ leads ลอง even though ลอง is a known word");
// Every word the app knows reads in as many syllables as its course reading, with no unreadable pieces.
for (const [w, e] of T.thaiLexicon()) {
  const n = (e.roman || "").split(/[-\s]+/).filter(Boolean).length;
  const rd = T.readThai(w);
  check(rd.length === n && !rd.some((x) => x.raw), `${w} reads as ${n} syllables (${e.roman}), got ${rd.map((x) => x.raw ? "RAW" : x.roman).join("-")}`);
  const sg = T.segmentThai(w).flatMap((x) => x.syllables);
  check(sg.length === n, `${w} segments into ${n} syllables, got ${sg.length}`);
}
// No sentence, sign or story has a piece the reader can't read, except digits and ๆ/ฯ.
{
  const texts = [];
  T.SENTENCES.filter((x) => x.script === "th").forEach((x) => texts.push([`sentence ${x.id}`, x.words.map((w) => w.w).join("")]));
  T.STREET_PACKS.filter((p) => p.script === "th").forEach((p) => p.lines.forEach((l) => texts.push([`street ${p.id}`, l.map((t) => t.t).join(" ")])));
  T.LIBRARY.forEach((st) => T.storyText(st, "th").forEach((se) => texts.push([`story ${st.id}`, se.tokens.map((t) => t.t).join("")])));
  check(texts.length > 250, `scanned the Thai texts (${texts.length})`);
  for (const [where, t] of texts) {
    const raws = T.segmentThai(t).flatMap((w) => w.syllables).filter((y) => y.raw && !/^[๐-๙0-9ๆฯ]+$/.test(y.text)).map((y) => y.text);
    check(!raws.length, `${where}: unreadable pieces ${raws.join(" ")} in ${t}`);
  }
}
// One spelling across the course (TONE-11): k not g, ɔɔ not aw in letter names, ng not ŋ, -i glides.
for (const it of [...T.CURRICULUM, ...T.GARDEN_ITEMS]) {
  const [main, name] = (it.thRoman || "").split(" · ").map((x) => (x || "").normalize("NFD"));
  if (it.tier === "glyph") {
    if (name) check(!/ŋ|(^|\s)g|aw\b/.test(name.replace(/[\u0300-\u036f]/g, "")), `letter name ${it.id}: ${name}`);
    continue;
  }
  if (it.sign) continue;
  check(/^[a-zɛɔʉə\u0300-\u036f -]+$/.test(main) && !/(^|[\s-])g/.test(main), `${it.id} reading is in the course spelling: ${main}`);
  check(!/y(?![a-zɛɔʉə])/.test(main.replace(/[\u0300-\u036f]/g, "")), `${it.id} writes a final glide as i: ${main}`);
}
// Each syllable explains its tone, or says the word is said against its spelling.
eq(T.readThai("กิน").map(T.thaiFormula), ["Middle class + live + no mark → Mid tone"], "formula from the rule");
check(/against its spelling/.test(T.thaiFormula(T.readThai("ก็")[0])), "ก็ is said against its spelling");
eq(T.readThai("เพชร").map(T.thaiFormula), ["Low class + dead short + no mark → High tone"], "a syllable said short takes the short-vowel rule");
check(T.readThai("ผลไม้")[1].link && T.readThai("ผลไม้")[1].shown === "ล", "the linking ล of ผลไม้ is shown again");
const seg = T.segmentThai("ฉันอยากกินข้าวผัดกุ้ง");
check(seg.map((w) => w.text).join("") === "ฉันอยากกินข้าวผัดกุ้ง", "segmentation keeps every letter");
check(seg.find((w) => w.text === "กิน")?.known, "กิน is recognised as a course word");
eq(T.romanize("khâaw-phàt", "rtgs"), "khao-phat", "RTGS drops tones and length");
eq(T.romanize("khɔ̀ɔp-khun", "rtgs"), "khop-khun", "RTGS ɔ → o");
eq(T.romanize("jai", "rtgs"), "chai", "RTGS j → ch");
eq(T.romanize("náam", "ipa"), "naːm˦˥", "IPA with Chao letters");
eq(T.romanize("luŋ", "rtgs"), "lung", "RTGS writes ng");
eq(T.romanize("dûay", "rtgs"), "duai", "RTGS final glide is i");
eq(T.romanize("nʉ̀ai", "rtgs"), "nueai", "RTGS ʉa → uea");
eq(T.romanize("khəəy", "ipa"), "kʰɤːj˧", "IPA final glide is j");
eq(T.romanize("rɔ́ɔi", "ipa"), "rɔːj˦˥", "IPA ɔːj");
eq(T.romanize("khǎo", "ipa"), "kʰaw˩˦", "IPA ao → aw");
eq(T.romanize("ná", "ipa"), "naʔ˦˥", "IPA short open syllable ends in ʔ");
eq(T.romanize("sà-baai", "ipa"), "saʔ˨˩-baːj˧", "IPA two syllables");

// 8. Slicer sentences: every Thai word's tones agree with the reading engine where it is sure.
for (const sen of T.SENTENCES.filter((x) => x.script === "th")) {
  for (const w of sen.words) {
    const rd = T.readThai(w.w);
    if (rd.some((x) => x.guess || x.raw) || rd.length !== w.tone.length) continue;
    eq(rd.map((x) => x.tone), w.tone, `slicer ${sen.id} ${w.w}`);
  }
}
const senIds = new Set(T.SENTENCES.map((x) => x.id));
check(senIds.size >= 150 && T.SENTENCES.length >= 300, `150 lines per script (got ${T.SENTENCES.length})`);
eq(T.SENTENCE_GAPS, [], "every garden line is made of course or garden words");
{
  const course = T.courseItems("th");
  const line = T.SENTENCES.find((s) => s.id === "gl1" && s.script === "th");
  const ids = line.words.map((w) => course.find((i) => i.th === w.w && i.tier !== "glyph").id);
  const fresh = (stage) => T.sentenceSession(T.sentenceCards({ mode: "th", course, stageOf: () => stage }), {}, Date.now(), false).fresh;
  const lineCard = (stages) => T.sentenceCards({ mode: "th", course, stageOf: (id) => stages[id] || 0 }).find((c) => c.id === "sen-gl1-th");
  check(!lineCard({}).ready && !fresh(0).some((c) => c.id.startsWith("sen-gl")), "a garden line waits until its words are known");
  check(lineCard(Object.fromEntries(ids.map((id) => [id, 2]))).ready, "a garden line is ready once every word is at Novice Monk");
}
check(T.SENTENCES.filter((s) => s.script === "lo").every((s) => s.words.every((w) => w.w && w.r && /^[ก-๛]+$/.test(w.tts))), "Lao lines have Lao words, readings and Thai-script voice text");

// 9. Word Garden: unique ids, no clash with the course, tones from the reading agree with the engine.
// Read by segmentation, or spoken against the spelling (ตำรวจ tam-rùat, ประโยค prà-yòok).
const GARDEN_KNOWN = new Set(["มีความสุข", "ภูมิใจ", "ตำรวจ", "ประโยค"]);
check(T.GARDEN_BEDS.length === 15, "fifteen garden beds (Signs and notices 0.59, Phone and messages 0.60)");
check(T.GARDEN_ITEMS.length >= 450, `at least 450 garden words (got ${T.GARDEN_ITEMS.length})`);
eq(T.GARDEN_CHECK, { missing: [], unplaced: [] }, "every garden word sits in exactly one box");
for (const b of T.GARDEN_BEDS) for (const x of b.boxes) check(x.size >= 5 && x.size <= 15, `box ${b.id}/${x.title} has 5 to 15 words (${x.size})`);
// Regrouping keeps every 0.27 word's id, so saved progress follows the word to its new box.
// Garden ids are positional, so every id is pinned to its word (tests/garden-ids.json). A moved or
// deleted line would hand one word's progress to another. New words: run node scripts/pin-garden-ids.mjs.
{
  const pinned = JSON.parse(readFileSync(join(root, "tests/garden-ids.json"), "utf8"));
  const nowById = Object.fromEntries(T.GARDEN_ITEMS.map((i) => [i.id, i.th]));
  for (const [id, th] of Object.entries(pinned)) check(nowById[id] === th, `garden id ${id} must stay ${th} (now ${nowById[id] ?? "gone"})`);
  const unpinned = T.GARDEN_ITEMS.filter((i) => pinned[i.id] === undefined).map((i) => i.id);
  check(!unpinned.length, `new garden ids not pinned yet (${unpinned.slice(0, 5).join(", ")}): run node scripts/pin-garden-ids.mjs`);
}
// Boxes open in order: the first at once, the next at 80% Novice Monk; started boxes stay open.
{
  const course = T.courseItems("th");
  const chain = T.unlockChain({}, "th", true);
  const bed = T.GARDEN_BEDS[0];
  const box0 = course.filter((i) => i.garden === bed.id && i.box === 0);
  let open = T.gardenBoxes(course, {}, chain);
  check(open.has(`${bed.id}:0`) && !open.has(`${bed.id}:1`), "only the first box of a bed is open at the start");
  const srs = Object.fromEntries(box0.slice(0, Math.floor(box0.length * 0.8)).map((i) => [i.id, { stage: 2 }]));
  open = T.gardenBoxes(course, srs, chain);
  check(open.has(`${bed.id}:1`) && !open.has(`${bed.id}:2`), "80% of box 1 at Novice Monk opens box 2");
  const box2 = course.find((i) => i.garden === bed.id && i.box === 2);
  open = T.gardenBoxes(course, { [box2.id]: { stage: 1 } }, chain);
  check(open.has(`${bed.id}:2`), "a started box stays open");
  check(!T.gardenBoxes(course, {}, T.unlockChain({}, "th", false)).has(`${bed.id}:1`), "a box whose words all wait on letters keeps the next box shut");
  check(T.gardenBoxes(course, {}, chain, true).size === T.GARDEN_BEDS.reduce((a, b) => a + b.boxes.length, 0), "sandbox opens every box");
}
const allIds = [...T.CURRICULUM, ...T.LAO_ONLY_ITEMS, ...T.GARDEN_ITEMS].map((i) => i.id);
eq(allIds.length, new Set(allIds).size, "item ids are unique");
const courseTh = new Set(T.CURRICULUM.map((i) => i.th));
for (const it of T.GARDEN_ITEMS) {
  check(!courseTh.has(it.th), `garden ${it.th} is not already a course item`);
  check(it.tone.length === it.thRoman.split("-").length && it.loRoman && it.ttsLo && it.example?.th, `garden ${it.id} has tones, Lao reading and an example`);
  check(/^[ก-๛]+$/.test(it.ttsLo), `garden ${it.id} ttsLo is Thai script: ${it.ttsLo}`);
  if (GARDEN_KNOWN.has(it.th)) continue;
  const rd = T.readThai(it.th);
  if (rd.some((x) => x.guess || x.raw) || rd.length !== it.tone.length) continue;
  eq(rd.map((x) => x.tone), it.tone, `garden ${it.th} (${it.thRoman})`);
}
check(T.courseItems("lo").some((i) => i.garden) && T.courseItems("th").some((i) => i.garden), "garden words are in both courses");
eq(T.laoToThai("ເຂົ້າໜຽວ"), "เข้าเหนียว", "Lao → Thai letters: ◌ົາ and ◌ຽ");
eq(T.laoToThai("ເຜັດ"), "เผ็ด", "Lao → Thai letters: ເ◌ັ");
eq(T.laoToThai("ມື້ນີ້"), "มื้อนี้", "Lao → Thai letters: open ◌ື");
eq(T.laoToThai("ບໍ່"), "บ่อ", "Lao → Thai letters: ◌ໍ");
eq(T.laoToThai("ເບຍ"), "เบีย", "Lao → Thai letters: open ເ◌ຍ");

// L13 (0.53): the ways people romanise, meanings in other words, and notes that name the real mix-up.
{
  const th = T.courseItems("th");
  const lo = T.courseItems("lo");
  const w = (x, c = th) => c.find((i) => i.th === x && i.tier !== "glyph");
  const g = (x) => th.find((i) => i.th === x && i.tier === "glyph");
  check(T.isCorrect(g("ต"), "dt") && T.isCorrect(g("ป"), "bp"), "dt is ต and bp is ป (ONB-10)");
  check(!T.isCorrect(g("บ"), "bp") && !T.isCorrect(g("ด"), "dt"), "bp is not บ, dt is not ด");
  check(T.isCorrect(g("ต"), "dtor dtao") && T.isCorrect(g("ป"), "bpor bplaa"), "dtor dtao and bpor bplaa");
  for (const [x, typed] of [["ใจ", "jay"], ["ไม่", "may"], ["ได้", "day"], ["เรา", "raw"]]) eq(T.soundSlip(w(x), typed), null, `${typed} for ${x} is no length slip (ANS-12)`);
  eq(T.soundSlip(w("ข้าว"), "khao"), "length", "khao for ข้าว still asks long or short");
  for (const [x, m] of [["หมา", "dogs"], ["ตา", "eyes"], ["เทา", "gray"], ["กางเกง", "pants"], ["เครื่องบิน", "aeroplane"], ["มอเตอร์ไซค์", "motorcycle"], ["ร้าน", "store"], ["ร้านขายยา", "chemist"], ["แท็กซี่", "cab"],
    ["โทรศัพท์", "phone"], ["ยาย", "grandma"], ["ย่า", "grandma"], ["ปู่", "grandpa"], ["สวัสดี", "bye"], ["สวัสดี", "goodbye"], ["ใหญ่", "large"], ["เล็ก", "little"], ["สวย", "pretty"], ["พูด", "talk"]]) check(T.meaningMatch(w(x), m), `${m} for ${x} (ANS-13)`);
  check(!T.meaningMatch(w("แก้ว"), "glasses"), "glasses is not แก้ว");
  check(!T.meaningMatch(w("หมา"), "cats"), "cats is still not หมา");
  eq(T.meaningCanon("buses"), "buse", "plural folding is plain (only used when no card owns the word)");
  // ANS-10: notes name another card of the same kind, in the course's script, or the sound that differs.
  check(/^"khao" is เข/.test(T.diagnoseTyped(w("ข้าว"), "khao")), "khao for ข้าว names a word");
  eq(T.diagnoseTyped(g("ก"), "hok"), null, "a letter card never names a digit");
  check(/is ข/.test(T.diagnoseTyped(g("ก"), "kh") || ""), "kh for ก names ข");
  check(/is แมว/.test(T.diagnoseTyped(w("หมา"), "cat", "meaning") || ""), "a meaning miss names the word that means it");
  check(/^"kai" is ໄກ່/.test(T.diagnoseTyped(w("หมา", lo), "kai", "reading", "lo") || ""), "the Lao course names the Lao word");
  eq(T.diagnoseTyped(w("ช้าง"), "chaan"), "it ends in -ng (ง), not -n.", "a final slip is named");
  eq(T.diagnoseTyped(w("กิน"), "pin"), "it starts with k (ก), not p.", "an onset slip is named");
  // ANS-11: a tone miss on a word without hand-written parts still gets the rule.
  const pho = w("พ่อ");
  check(!pho.parts && /Mai Ek mark decides/.test(T.diagnoseTone(pho, "mid")), "พ่อ explains the mark from the reading engine");
  check(/silent ห in front lifts น/.test(T.diagnoseTone(w("หน้า"), "high")), "หน้า names the lifted น");
}
// X9 (0.54): Lao content. The splitter, Lao-only notes, Lao meanings, one card per spelling,
// and the word-for-word Lao lines kept out of reviews until the native check.
{
  // LAO-1: ◌ວ◌, ເ◌ືອ and front vowel + ຫ + sonorant.
  const want = { ຄວນ: "lo_high", ພວກເຮົາ: "lo_highfall lo_high", ເສືອ: "lo_rising", ເພື່ອ: "lo_mid", ໃຫຍ່: "lo_mid", ປະໂຫຍກ: "lo_high lo_lowfall", ຫຼວງພະບາງ: "lo_rising lo_mid lo_rising",
    ໝາກກ້ວຍ: "lo_lowfall lo_highfall", ຂວດ: "lo_lowfall", ຊ່ວຍ: "lo_mid", ເມື່ອໃດ: "lo_mid lo_rising", ເອື້ອຍ: "lo_highfall", ເຄື່ອງນຸ່ງ: "lo_mid lo_mid", ເຫງົາ: "lo_rising", ແຫວນ: "lo_rising", ໄຫວ້: "lo_lowfall", ຕຳຫຼວດ: "lo_rising lo_lowfall", ເຮືອ: "lo_high", ເກືອ: "lo_rising", ສວນ: "lo_rising", ໝວກ: "lo_lowfall", ງ່ວງ: "lo_mid", ຖ້ວຍ: "lo_lowfall" };
  for (const [w, t] of Object.entries(want)) eq(T.laoSyllables(w).map((x) => T.laoSyllable(x)?.tone || null).join(" "), t, `Lao tones of ${w}`);
  eq(T.laoSyllables("ເຫງົາ"), ["ເຫງົາ"], "ເຫງົາ is one syllable");
  eq(T.laoSyllables("ພວກເຮົາ"), ["ພວກ", "ເຮົາ"], "ພວກເຮົາ splits after ພວກ");
  const lo = T.courseItems("lo");
  const words = lo.filter((i) => i.tier !== "glyph");
  check(words.every((i) => i.tone.length), `every Lao word has tones (missing: ${words.filter((i) => !i.tone.length).map((i) => i.lo).join(" ")})`);
  // LAO-2: notes carried over from the Thai card never teach Thai tones or show Thai script.
  const src = new Map([...T.CURRICULUM, ...T.GARDEN_ITEMS].map((i) => [i.id, i]));
  const thaiTone = /\b(Low|Mid|High|Falling|Rising)\b(?! class)|= (High|Mid|Low)/;
  const inherited = lo.flatMap((i) => ["mnemonic", "trap"].filter((f) => i[f] && i[f] === src.get(i.id)?.[f]).map((f) => [i, f]));
  const bad = inherited.filter(([i, f]) => thaiTone.test(i[f]) || (i.tier !== "glyph" && /[ก-๛]/.test(i[f])));
  check(!bad.length, `Lao cards show no Thai tone notes (${bad.slice(0, 4).map(([i, f]) => `${i.lo} ${f}`).join(", ")})`);
  const nok = words.find((i) => i.lo === "ນົກ");
  check(!/High/.test(nok.mnemonic || "") || /Vientiane/.test(nok.mnemonic), "ນົກ no longer says = High");
  // LAO-4: Lao meanings.
  const card = (l) => words.find((i) => i.lo === l);
  eq(card("ຂ້ອຍ").meaning, "I (everyday, either sex)", "ຂ້ອຍ is I, for anyone");
  check(!/hair/.test(card("ຂ້ອຍ").meaning) && /hair/.test(card("ຜົມ").meaning), "hair is ຜົມ, not ຂ້ອຍ");
  check(!/she/.test(card("ເຈົ້າ").meaning) && !/female|male/.test(card("ເຈົ້າ").meaning), "Lao ເຈົ້າ has no gender");
  check(T.meaningMatch(card("ເຈົ້າ"), "you") && T.meaningMatch(card("ເຈົ້າ"), "polite"), "ເຈົ້າ takes you and polite");
  check(!T.meaningMatch(card("ໂຕ"), "big") && T.meaningMatch(card("ໂຕ"), "body"), "Lao ໂຕ is body, not big");
  check(/please/.test(card("ແດ່").meaning) && !/please/.test(card("ນຳ").meaning), "Lao please is ແດ່, not ນຳ");
  check(!/guava/.test(card("ຝະລັ່ງ").meaning) && !/party/.test(card("ວຽກ").meaning), "no Thai-only senses on ຝະລັ່ງ and ວຽກ");
  for (const id of Object.keys(T.LAO_LETTER_WORDS)) {
    const g = lo.find((i) => i.id === id);
    check(g && !/[ก-๛]/.test(g.meaning) && /[\u0E80-\u0EFF]/.test(g.meaning), `${id}: the Lao letter's name word is Lao (${g?.meaning})`);
    check(g && T.isCorrect(g, g.meaning.match(/· ([a-z ]+) \(/)[1]), `${id}: takes its Lao name word`);
  }
  check(!T.isCorrect(lo.find((i) => i.lo === "ນ"), "mouse") && T.isCorrect(lo.find((i) => i.lo === "ນ"), "bird"), "ນ is bird (ນົກ), not mouse");
  check(!T.isCorrect(lo.find((i) => i.lo === "ຊ"), "ch") && T.isCorrect(lo.find((i) => i.lo === "ຊ"), "s"), "Lao ຊ is s, not ch");
  // CUR-10, TST-2: one card per spelling in either course, holding every meaning.
  const shared = (list, key) => { const m = new Map(); list.forEach((i) => m.set(i[key], (m.get(i[key]) || 0) + 1)); return [...m].filter(([, n]) => n > 1).map(([k]) => k); };
  eq(shared(words, "lo"), [], "no two Lao word cards share a spelling");
  eq(shared(T.courseItems("th").filter((i) => i.tier !== "glyph" && !i.sense), "th"), [], "no two Thai word cards share a spelling, except marked second meanings");
  // VOC-10: a second meaning (spelling#sense) has its own card beside the word's first card, with a hint.
  const senses = T.courseItems("th").filter((i) => i.sense);
  check(senses.length >= 5 && senses.every((i) => T.courseItems("th").some((b) => b.th === i.th && !b.sense && b.meaning !== i.meaning) && T.SENSE_HINTS[i.sense]), "VOC-10: every second meaning sits beside its first, with a hint");
  check(T.meaningMatch(card("ເຂົ້າ"), "rice") && T.meaningMatch(card("ເຂົ້າ"), "enter"), "ເຂົ້າ takes rice and enter");
  check(T.meaningMatch(card("ຖ້າ"), "if") && T.meaningMatch(card("ຖ້າ"), "wait"), "ຖ້າ takes if and wait");
  eq(card("ຫຼາຍ").meaning, "many / very / a lot", "ຫຼາຍ joins its meanings without repeats");
  eq(T.joinMeanings("delicious (spicy-tasty)", "delicious"), "delicious (spicy-tasty)", "a meaning already there isn't added twice");
  // CUR-10: a level with only a few letters also counts its words.
  const chainLo = T.unlockChain({}, "lo", true);
  const g4 = T.levelGoal(4, lo, {}, chainLo);
  check(g4.total > 5 && g4.need > 1, `Lao Level 4 needs more than one card (${g4.need} of ${g4.total})`);
  const th = T.courseItems("th");
  const chainTh = T.unlockChain({}, "th", true);
  for (const n of [1, 2, 3, 4, 5, 7, 9]) eq(T.levelGoal(n, th, {}, chainTh).total, th.filter((i) => i.level === n && i.tier === "glyph").length, `Thai Level ${n} still counts its letters`);
  // LAO-5, X9: word-for-word Lao lines stay out of reviews and examples; the clear errors are fixed by hand.
  const loLines = T.SENTENCES.filter((x) => x.script === "lo" && x.garden);
  check(loLines.every((x) => !!x.handLo !== !!x.swapped), "every Lao garden line is either written by hand or swapped word for word");
  const swappedIds = new Set(loLines.filter((x) => x.swapped).map((x) => `sen-${x.id}-lo`));
  const hand = loLines.filter((x) => x.handLo).map((x) => x.words.map((w) => w.w).join(" "));
  const handText = new Set(hand.map((l) => l.replace(/\s+/g, "")));
  const loCards = T.sentenceCards({ mode: "lo", course: lo, stageOf: () => 3 });
  check(loCards.length > 50 && !loCards.some((c) => swappedIds.has(c.id)), "Lao sentence cards hold no word-for-word lines");
  const pool = T.examplePool("lo");
  check(pool.every((e) => ["slicer", "story"].includes(e.src) || (e.src === "garden" && handText.has(e.text.replace(/\s+/g, "")))), "Lao example lines are hand-written ones only");
  for (const l of ["ນີ້ ແມ່ນ ເມຍ ຂອງ ຂ້ອຍ", "ນັ້ນ ແມ່ນ ໃຜ", "ອັນນີ້ ແມ່ນ ຫຍັງ", "ຂ້ອຍ ມາ ຊ້າ", "ລູກ ໃຫຍ່ ແລ້ວ", "ຈ່າຍ ດ້ວຍ ບັດ ໄດ້ ບໍ", "ຂ້ອຍ ຈະ ໂທ ຫາ ເຈົ້າ", "ລາວ ສ້າງ ບ້ານ"]) check(hand.includes(l), `hand-written Lao line ${l}`);
  check(!hand.some((l) => /ທ່ານ|ເຂົາ|ສວາຍ|ອັນນີ້ ຄື/.test(l)), "hand-written Lao lines use ເຈົ້າ and ລາວ, ມາ ຊ້າ and ແມ່ນ");
  check(!loLines.some((x) => /woman (asking|speaking)/.test(x.gloss)), "Lao lines don't say a woman is asking");
  const all = T.SENTENCES.filter((x) => x.script === "lo").map((x) => x.words.map((w) => w.w).join(""));
  check(T.examplesFor(card("ກິນ"), "lo").every((e) => all.includes(e.text.replace(/\s+/g, "")) || e.src === "story"), "ກິນ's Lao examples are hand-written lines or stories");
  const fifty = T.LIBRARY.flatMap((st) => T.storyText(st, "lo")).find((l) => l.tokens.some((t) => t.t === "ຫ້າສິບພັນ"));
  eq(fifty?.en, "50,000 kip.", "the Lao story line says 50,000 kip");
  const gh = T.TALK_PATHS.find((t) => t.id === "guesthouse");
  check(JSON.stringify(gh).includes(T.numberWords(180000, "lo")) && !JSON.stringify(gh).includes("ໝື່ນ"), "the guesthouse says 180,000 as ໜຶ່ງແສນແປດສິບພັນ");
  // BUGR-8: the Lao "Try it" beat always keeps the card being taught.
  const tryBad = lo.filter((i) => [...Array(12)].some(() => !T.tryChoices(i, "lo").some((o) => o.id === i.id)));
  check(!tryBad.length, `Lao Try it always has the right answer (${tryBad.slice(0, 5).map((i) => i.lo).join(" ")})`);
  check(new Set(T.tryChoices(card("ໂຕ"), "lo").map((o) => o.label)).size === T.tryChoices(card("ໂຕ"), "lo").length, "Try it shows each reading once");
  // TTS-5: Lao text with no Thai spelling still speaks.
  const eng = Object.create(T.SuvarnaMobileAudioEngine.prototype);
  eng.speakSequence = (list) => list;
  eq(eng.speakHumanVoice("", "ສະບາຍດີ")[0].th, T.laoToThai("ສະບາຍດີ"), "Lao text with no Thai spelling is read through its Thai spelling");
}

// 10. Forgiving romanisation (D5) and numbers.
const naam = T.CURRICULUM.find((i) => i.id === "v-naam");
check(T.isCorrect(naam, "nam") && T.isCorrect(naam, "náam"), "náam accepts nam");
const khaaw = T.CURRICULUM.find((i) => i.id === "v-khaaw");
check(T.isCorrect(khaaw, "kao") && T.isCorrect(khaaw, "khao"), "khâaw accepts kao and khao");
check(!T.isCorrect(khaaw, "kin"), "khâaw does not accept kin");
eq(T.numberWords(21), "ยี่สิบเอ็ด", "21");
eq(T.numberWords(11), "สิบเอ็ด", "11");
eq(T.numberWords(1500), "หนึ่งพันห้าร้อย", "1,500");
eq(T.numberWords(10000, "lo"), "ສິບພັນ", "Lao 10,000");
eq(T.numberWords(20, "lo"), "ຊາວ", "Lao 20");
eq(T.clockPhrase(14, 30).text, "บ่ายสองโมงครึ่ง", "14:30");
eq(T.clockPhrase(19, 0).text, "หนึ่งทุ่ม", "19:00");
eq(T.clockPhrase(2, 0).text, "ตีสอง", "02:00");
eq(T.clockPhrase(17, 0).text, "ห้าโมงเย็น", "17:00");
// With minutes the period word drops (THC-1).
eq(T.clockPhrase(7, 30).text, "เจ็ดโมงครึ่ง", "07:30");
eq(T.clockPhrase(17, 15).text, "ห้าโมงสิบห้านาที", "17:15");
eq(T.clockPhrase(7, 0).text, "เจ็ดโมงเช้า", "07:00 keeps เช้า");
eq(T.clockPhrase(14, 30).text, "บ่ายสองโมงครึ่ง", "14:30 keeps บ่าย");
eq(T.clockPhrase(20, 30).text, "สองทุ่มครึ่ง", "20:30");
// Garden lines: a word's meaning in context (THC-3), and Lao written by hand where word-for-word is wrong.
{
  const line = (id, sc) => T.SENTENCES.find((x) => x.id === id && x.script === sc);
  const glossOf = (id, w) => line(id, "th").words.find((x) => x.w === w).m;
  const findLine = (text) => T.SENTENCES.find((x) => x.script === "th" && x.garden && x.words.map((w) => w.w).join(" ") === text);
  eq(findLine("ไม่ ใส่ น้ำแข็ง").words[1].m, "put in", "ใส่ is put in, in no ice");
  eq(findLine("ไป ไหน คะ").words[1].m, "where", "ไป ไหน is where");
  eq(findLine("ช่วย ด้วย").words[1].m, "please", "ช่วย ด้วย is please");
  check(T.SENTENCES.filter((x) => x.script === "th" && x.garden && x.words.some((w) => (w.w === "ไหน" && w.m === "where") || (w.w === "ด้วย" && w.m === "please")))
    .every((x) => line(x.id, "lo").handLo), "a garden line with ไหน (where) or ด้วย (please) has its Lao written by hand");
  check(line(findLine("คุณ มา จาก ไหน").id, "lo").words.map((w) => w.w).join(" ") === "ເຈົ້າ ມາ ແຕ່ ໃສ", "Lao asks where you are from with ແຕ່ໃສ");
  void glossOf;
}
// Each garden word's own example reads with the word as a token (VOC-8).
for (const it of T.GARDEN_ITEMS) if (it.example?.th) check(T.segmentThai(it.example.th).some((w) => w.text === it.th), `${it.th}: its example ${it.example.th} reads with ${it.th} as a word`);
// ฉัน is for women (and writing); a man's ผม counts in the production track (THC-6).
{
  const th = T.courseItems("th");
  const chan = th.find((i) => i.th === "ฉัน");
  check(T.isCorrect(chan, "I"), "ฉัน still takes I");
  const srs = Object.fromEntries(th.map((i) => [i.id, { stage: 3 }]));
  check(T.prodCards(th, srs, "th").find((c) => c.itemId === chan.id).accept.includes(T.prodNorm("ผม")), "ผม is accepted for ฉัน");
  check(T.LIBRARY.find((x) => x.id === "temple").raw.every((l) => !l.th.includes("ฉัน")), "the temple story (with ครับ) says ผม");
}
check(T.BRIDGE_LAWS.flatMap((l) => l.words).filter((w) => ["ผัว", "เมีย"].includes(w.th)).every((w) => w.register), "ผัว and เมีย carry a register note");
// Female particle: คะ after นะ and in questions, ค่ะ in statements (GRM-7).
for (const [say, want] of [["ทำไมครับ", "ทำไมคะ"], ["ไปก่อนนะครับ", "ไปก่อนนะคะ"], ["ขอบคุณนะครับ", "ขอบคุณนะคะ"], ["ไม่ไปไหนครับ", "ไม่ไปไหนค่ะ"], ["ชาหรือกาแฟก็ได้ครับ", "ชาหรือกาแฟก็ได้ค่ะ"], ["ไม่ทราบว่าห้องน้ำอยู่ที่ไหนครับ", "ไม่ทราบว่าห้องน้ำอยู่ที่ไหนคะ"], ["ไปไหนครับ", "ไปไหนคะ"]]) eq(T.politeLine({ th: say }, "female").th, want, `female ${say}`);
eq(T.interleave([1, 2, 3, 4], ["a", "b", "c"], 3, 2), [1, 2, 3, "a", "b", 4, "c"], "lesson interleave");
const cards = T.sentenceCards({ mode: "th", saved: [{ th: "ซอย", meaning: "lane", script: "th" }, { th: "ถนน", script: "th" }] });
check(cards.some((c) => c.id === "dw-ซอย") && !cards.some((c) => c.id === "dw-ถนน"), "saved words become sentence cards only with a meaning");

// 11. Signs, the daily menu, Ride the line and the Lantern Library: every word has a reading and a meaning,
// and readings written by hand agree with the engine's tones where it is sure.
const handTone = (tk, where) => {
  if (!tk.tone || tk.num) return;
  const rd = T.readThai(tk.t);
  if (rd.some((x) => x.guess || x.raw) || rd.length !== tk.tone.length) return;
  eq(rd.map((x) => x.tone), tk.tone, `${where} ${tk.t} (${tk.r})`);
};
const signPacks = T.SIGN_PACKS();
check(signPacks.length >= 15, `at least 15 new signs (got ${signPacks.length})`);
for (const p of [...signPacks, T.dailyMenu(1), T.dailyMenu(99)]) {
  p.lines.forEach((l, k) => l.forEach((tk) => {
    check(!!tk.id || (tk.r && tk.m), `sign ${p.id} line ${k}: ${tk.t} has a reading and meaning`);
    if (p.script === "th" && !tk.id) handTone(tk, `sign ${p.id}`);
  }));
  if (!p.id.startsWith("menu")) check(p.glosses.every(Boolean), `sign ${p.id} has a gloss on every line`);
}
for (const sc of ["th", "lo"]) {
  const run = T.rideRun(sc);
  check(run.length >= 4 && run.every((s) => s.opts.length === 4 && s.opts.includes(s.answer)), `ride ${sc}: stops with four options`);
}
check(T.LIBRARY.filter((s) => !s.level).length === 12 && T.LIBRARY.filter((s) => !s.level).every((s) => s.raw.length >= 6 && s.raw.length <= 10), "twelve stories of six to ten sentences");
check(T.LEVEL_STORIES.length === 9 && T.LEVEL_STORIES.every((s, i) => s.level === i + 1 && s.raw.length >= 5 && s.raw.length <= 8), "nine level stories of five to eight sentences");
for (const s of T.LIBRARY) for (const sc of ["th", "lo"]) T.storyText(s, sc).forEach((se, i) => se.tokens.forEach((tk) => {
  check(tk.r && tk.m, `story ${s.id} ${sc} ${i}: ${tk.t} has a reading and meaning`);
  if (sc === "th" && !tk.item) handTone(tk, `story ${s.id}`);
}));
const mined = T.sentenceCards({ mode: "th", mined: ["morning:0:th", "morning:1:lo"] });
check(mined.some((c) => c.id === "lib-morning:0:th") && !mined.some((c) => c.id === "lib-morning:1:lo"), "library sentences join the Thai deck by script");

// Real sign text (L1, RWB-1, TTS-9): abbreviations and numbers read as Thai reads them.
{
  const say = (s) => T.readSignText(s).speech;
  const kinds = (s) => T.readSignText(s).tokens.map((t) => t.numKind || (t.kind === "abbr" ? `abbr:${t.sense?.say}` : t.kind)).join(" ");
  eq(say("พ.ศ. ๒๕๖๙"), "พอศอ สองพันห้าร้อยหกสิบเก้า", "พ.ศ. is said by its letters and the year as a number");
  eq(say("ถ.สุขุมวิท ซ.11"), "ถนนสุขุมวิท ซอยสิบเอ็ด", "road and soi");
  eq(say("รพ."), "โรงพยาบาล", "รพ. is hospital, not róp");
  eq(say("กทม."), "กรุงเทพมหานคร", "กทม. is Bangkok");
  eq(say("เปิด จ.-ศ. 08.30-16.30 น."), "เปิด วันจันทร์ถึงวันศุกร์ แปดนาฬิกาสามสิบนาทีถึงสิบหกนาฬิกาสามสิบนาที", "opening hours: days, a range read ถึง, น. folded into the time");
  eq(say("ฯลฯ"), "และอื่นๆ", "ฯลฯ is etc.");
  eq(say("฿350"), "สามร้อยห้าสิบบาท", "฿ before a price");
  eq(say("120.-"), "หนึ่งร้อยยี่สิบบาท", ".- after a price");
  eq(say("35 บาท"), "สามสิบห้า บาท", "a price before บาท doesn't say บาท twice");
  eq(say("ลด 20%"), "ลด ยี่สิบเปอร์เซ็นต์", "per cent");
  eq(say("1.5 กม."), "หนึ่งจุดห้า กิโลเมตร", "a decimal and a unit");
  eq(say("โทร. 02-123-4567"), "โทรศัพท์ ศูนย์สองหนึ่งสองสามสี่ห้าหกเจ็ด", "a phone number digit by digit");
  eq(say("กรุงเทพมหานคร"), "กรุงเทพมหานคร", "the long name of Bangkok reads whole");
  eq(T.segmentThai("กรุงเทพมหานคร").length, 1, "and segments as one word");
  eq(kinds("อ.เมือง จ.เชียงใหม่"), "abbr:อำเภอ word abbr:จังหวัด word", "อ. and จ. before a name are district and province");
  eq(kinds("จ.-ศ."), "abbr:วันจันทร์ dash abbr:วันศุกร์", "จ. next to another day is Monday");
  eq(kinds("500 ม."), "number abbr:เมตร", "ม. after a number is metres");
  eq(kinds("ม.5"), "abbr:หมู่ number", "ม. before a number is a village number");
  eq(kinds("ม.เกษตร"), "abbr:มหาวิทยาลัย word", "ม. before a name is a university");
  eq(kinds("100 บ."), "price abbr:บาท", "บ. after a number is baht, and makes it a price");
  eq(kinds("บ.สยาม"), "abbr:บริษัท word", "บ. before a name is a company");
  check(T.readSignText("ร.ร.").tokens[0].alt.some((x) => x.say === "โรงแรม"), "a spelling with two senses shows the other one");
  check(T.readSignText("ข.ค.").tokens[0].unknown, "an unknown letter-dot pattern is flagged, not read letter by letter");
  const d = T.readSignText("29 พ.ย. 69").tokens;
  eq(d.map((t) => t.date), ["29 November 2026", "29 November 2026", "29 November 2026"], "29 พ.ย. 69 is 29 November 2026");
  eq(T.readSignText("หมดอายุ 25/11/69").tokens.pop().date, "25 November 2026 (2569 BE)", "a slashed date with a short Buddhist-era year");
  eq(T.readSignText("EXP 05/27").tokens.pop().date, "May 2027 (2570 BE)", "a slashed date with a short AD year");
  const tm = T.readSignText("๑๔.๓๐ น.").tokens[0];
  check(tm.numKind === "time" && tm.h === 14 && tm.m === 30 && tm.everyday.th === "บ่ายสองโมงครึ่ง", "a time in Thai digits, with the everyday reading");
  eq(T.readSignText("16.30").tokens[0].numKind, "decimal", "a number with a point and no time around it is a decimal");
  eq(T.ttsClean("ราคา 120 บาท"), "ราคา 120 บาท", "speech keeps digits");
  eq(T.ttsClean("เปิด 8:00-17:00 น."), "เปิด 8:00-17:00 น.", "and times with their dots and dashes");
  eq(T.ttsClean("ລາຄາ 25,000 ກີບ", "lo"), "ລາຄາ 25,000 ກີບ", "and Lao prices");
  eq(T.ttsClean("ก ◌่ abc - ข"), "ก ่ ข", "but drops Latin letters, ◌ and loose punctuation");
  check(T.TH_MONTHS.length === 12 && [...T.THAI_ABBR.values()].flat().length >= 60, "twelve months and about 60 abbreviation senses");
}
// Written prices, times and dates in Market Clock (L2, RWB-2).
{
  let seed = 11;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (let k = 0; k < 60; k += 1) {
    const p = T.signPriceRound(rnd);
    const tok = T.readSignText(p.text).tokens.find((t) => t.kind === "num");
    check(tok && Math.floor(tok.value ?? Number(String(tok.text).replace(/[^\d]/g, ""))) === Number(p.answer) || /^[๐-๙]/.test(p.text), `price tag ${p.text} reads as ${p.answer}`);
    check(p.say.length > 0 && !/[0-9]/.test(p.say), `price tag ${p.text} is said in words`);
    const t = T.signTimeRound(rnd);
    check(t.opts.length === 4 && new Set(t.opts).size === 4 && t.opts.includes(t.answer), `time board ${t.text}: four different options with the answer`);
    check(!/[0-9๐-๙]/.test(t.say) && t.say.includes("นาฬิกา"), `time board ${t.text} is said with นาฬิกา`);
    const dt = T.signDateRound(rnd);
    check(dt.opts.length === 4 && new Set(dt.opts).size === 4 && dt.opts.includes(dt.answer), `date ${dt.text}: four different options with the answer`);
    const ce = Number(dt.answer.slice(-4));
    check(ce >= 2025 && ce <= 2029, `date ${dt.text} answers with an AD year (${dt.answer})`);
  }
}
// Signs (L3, L5): first-week packs, chat screens, $ in 0-9 and $$ in Thai digits, the Signs bed.
{
  const packs = T.SIGN_PACKS();
  for (const id of ["doors", "taxi", "nogo", "fire", "atm", "seven", "hours", "mall", "toilet", "careful"]) check(packs.some((p) => p.id === id) && T.RIDE_ROUTES.th.stops.includes(id), `sign pack ${id} exists and is a ride stop`);
  check(["line-th", "grab-th"].every((id) => T.STREET_PACKS.some((p) => p.id === id && p.style === "chat")), "LINE and Grab screens");
  const cart = packs.find((p) => p.id === "cart").lines[0].find((t) => t.price && t.num);
  const beer = packs.find((p) => p.id === "nightmarket").lines[1].find((t) => t.price && t.num);
  check(cart.t === "๕๐" && beer.t === "90", "$$ prices keep Thai digits, $ prices print 0-9 as most tags do");
  const hours = packs.find((p) => p.id === "hours").lines[1];
  check(hours.length === 2 && hours[1].t === "08.30-16.30 น." && !/นาฬิกา.*นาฬิกา.*นาฬิกา/.test(hours[1].tts), "a time and its น. are one token, said once");
  const signs = T.GARDEN_ITEMS.filter((i) => i.garden === "signs");
  eq(signs.map((i) => i.id), Array.from({ length: 16 }, (_, k) => `w-signs-${k + 1}`), "the Signs bed has 16 words in its own section");
  check(signs.every((i) => i.lo && i.example?.th), "every sign word has Lao and an example");
  check(T.STREET_PACKS.find((p) => p.id === "bts").lines[2].slice(1).every((t) => t.id?.startsWith("w-signs-")), "ชาย and หญิง on the Skytrain are cards now");
  const run = T.rideRun("th");
  check(run.length <= 10, `a ride is ten stops at most (got ${run.length})`);
  const order = run.map((s) => T.RIDE_ROUTES.th.stops.indexOf(s.pack.id));
  check(order.every((x, k) => !k || x > order[k - 1]), "and keeps the route order");
}
// Loanwords (L4, RWB-3): English in Thai letters, read like Sound it out, gated on letters.
{
  const L = T.LOANS;
  check(L.length >= 70, `about 80 loanwords (got ${L.length})`);
  eq(new Set(L.map((l) => l.id)).size, L.length, "loan ids are unique");
  eq(new Set(L.map((l) => l.meaning)).size, L.length, "no two loans share an English meaning");
  check(L.every((l) => /^[ก-๎]+$/.test(l.th) && /^[a-zA-Z0-9 ()'.-]+$/.test(l.meaning.normalize("NFD").replace(/[̀-ͯ]/g, ""))), "every loan is Thai letters with an English meaning");
  const lex = T.thaiLexicon();
  for (const l of L) {
    const rd = T.readThai(l.th);
    check(rd.length === l.tone.length && !rd.some((s) => s.raw), `loan ${l.th} reads as ${l.tone.length} syllables (got ${rd.map((s) => s.roman || "?").join("-")})`);
    check(!!lex.get(l.th), `loan ${l.th} is in the Decoder's word list`);
  }
  const seg = T.segmentThai("ไวไฟฟรี");
  eq(seg.map((w) => w.text), ["ไวไฟ", "ฟรี"], "the Decoder splits ไวไฟฟรี into two loans");
  eq(seg[1].roman, "fríi", "and reads ฟรี the way it is said");
  const free = T.loanNotes(L.find((l) => l.th === "ฟรี"));
  check(free.toneDiff && free.spelt === "frii", "ฟรี: the spelling gives frii, people say fríi");
  eq(T.loanNotes(L.find((l) => l.th === "ลิฟต์")).silent, ["ต"], "ลิฟต์: ์ silences ต");
  check(!T.loanNotes(L.find((l) => l.th === "เค้ก")).toneDiff, "เค้ก is said as spelt");
  check(T.loanNotes(L.find((l) => l.th === "ฟาร์ม")).whole, "ฟาร์ม is read whole");
  check(L.every((l) => { const n = T.loanNotes(l); return !n.toneDiff || T.readThai(l.th, null, false).every((s, i) => s.tone === l.tone[i] || ["high", "falling"].includes(l.tone[i])); }), "where a loan's tone differs from its spelling it is high or falling, as the note says");
  eq(T.loanDeck({}, false).open.length, 0, "a new learner can read no loans yet");
  check(!T.loanDeck({}, false).ready && T.loanDeck({}, true).ready, "the deck waits for letters, Test mode opens it");
  const all = {}; T.courseItems("th").forEach((i) => { all[i.id] = { stage: 1, next: 0 }; });
  eq(T.loanDeck(all, false).open.length, L.length, "every loan opens by the end of the course");
  const gate = T.letterGate(all, "th");
  check(T.loanDeck(all, false).open.every((l) => gate.ready(l.th)), "open loans use only met letters");
  let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const round = T.loanRound(L, {}, rnd);
  eq(round.length, T.LOAN_ROUND, "a round is ten words");
  check(round.every((r) => r.opts.length === 4 && new Set(r.opts).size === 4 && r.opts.includes(r.meaning)), "each word has four different English choices with the answer");
  check(round.every((r) => r.opts.filter((o) => L.find((l) => l.meaning === o).group === r.group).length >= 3), "the wrong choices come from the word's own group");
  const missed = L[5]; const stats = Object.fromEntries(L.map((l) => [l.id, [1, 1, 1]])); stats[missed.id] = [0, 1, 0];
  eq(T.loanRound(L, stats, rnd)[0].id, missed.id, "a word missed last time comes first");
  eq(T.loanRound(L.slice(0, 5), {}, rnd).length, 5, "a round never repeats a word");
  check(T.loanBetter({ score: 9, of: 10 }, { score: 8, of: 10 }) && !T.loanBetter({ score: 4, of: 5 }, { score: 8, of: 10 }), "best round: more right in proportion, then the longer round");
}
// The ear (H1–H4): Lao respelt for the Thai voice, tone partners, talkers, fading mix-ups, the hardest pair.
{
  const HUE = { lo_rising: "rising", lo_high: "high", lo_mid: "mid", lo_lowfall: "low", lo_highfall: "falling" };
  let syl = 0; let hit = 0;
  T.courseItems("lo").filter((i) => i.tier !== "glyph" && i.lo).forEach((it) => it.lo.split(/\s+/).filter(Boolean).forEach((w) => {
    const want = T.laoSyllables(w).map((s) => HUE[T.laoSyllable(s)?.tone]);
    if (want.some((x) => !x)) return;
    const got = T.readThai(T.laoTts(w), null, false);
    syl += want.length;
    if (got.length === want.length) hit += got.filter((r, k) => r.tone === want[k]).length;
  }));
  check(syl > 800 && hit / syl >= 0.9, `the Thai voice reads at least 90% of Lao syllables with the card's tone (${hit}/${syl})`);
  const tonesOf = (lo) => T.readThai(T.laoTts(lo), null, false).map((r) => r.tone).join(" ");
  eq(tonesOf("ມາ"), "high", "ມາ is read high, as Vientiane says it");
  eq(tonesOf("ກາ"), "rising", "ກາ is read rising");
  eq(tonesOf("ສະບາຍດີ"), "high rising rising", "ສະບາຍດີ keeps the card's tones");
  check(T.laoTts("ສະບາຍດີ ຫຼາຍ").includes(" "), "spaces between Lao words stay");
  for (const set of T.EAR_LAO_SETS) {
    const tones = set.words.map((w) => tonesOf(w.lo));
    eq(new Set(tones).size, set.words.length, `Lao set ${set.label}: every word sounds different through the Thai voice`);
  }
  // Minimal sets (EAR-8): each word's tone is what the engine reads, and no two in a set share one.
  check(T.EAR_SETS.length >= 16, `at least 16 single-syllable sets (got ${T.EAR_SETS.length})`);
  for (const set of T.EAR_SETS) {
    eq(new Set(set.words.map((w) => w.tone)).size, set.words.length, `Ear set ${set.label}: no two words share a tone`);
    for (const w of set.words) { const r = T.readThai(w.th); check(r.length === 1 && r[0].tone === w.tone, `Ear set word ${w.th} reads ${w.tone}`); }
  }
  // Tone partners (H2).
  const th = (w) => T.courseItems("th").find((i) => i.th === w);
  check(T.tonePartners(th("ใกล้"), "th").some((x) => x.th === "ไกล"), "ใกล้ has ไกล as a tone partner");
  eq(T.tonePartners(th("เท่าไร"), "th").length, 0, "two spellings of one word are not partners");
  eq(T.hearOptions(th("ใกล้"), "th")[0].th, "ไกล", "a hear-it turn offers the tone partner first");
  eq(T.hearOptions(th("ใกล้"), "th").length, 3, "and three choices in all");
  eq(T.toneSlip(th("ใกล้"), th("ไกล"), "th"), "falling>mid", "picking ไกล for ใกล้ is a falling-heard-as-mid slip");
  eq(T.toneSlip(th("ใกล้"), th("กล้วย"), "th"), null, "a different word is not a tone slip");
  check(T.courseItems("th").filter((i) => i.tier !== "glyph" && T.tonePartners(i, "th").length).length >= 60, "the Thai course has 60 or more words with a tone partner");
  // Talkers (H3).
  let seed = 3; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const ear0 = { tones: {}, confusions: {}, ladders: { single: 3 } };
  const talks = Array.from({ length: 50 }, () => T.earTalker(null, ear0, "single", [], rnd));
  check(talks.every((t) => t.pitch >= 0.9 && t.pitch <= 1.12 && t.rate >= 0.88 && t.rate <= 1.12), "talkers stay in a natural pitch and speed range");
  check(new Set(talks.map((t) => t.pitch)).size >= 4 && new Set(talks.map((t) => t.rate)).size >= 10, "and vary from trial to trial");
  check(talks.every((t) => t.synth), "with no recordings for the set, the device voice plays");
  const steady = T.earTalker(null, { ...ear0, varyVoices: false }, "single", [], rnd);
  check(steady.pitch === 1 && steady.rate === 1, "one steady voice when variety is off");
  check(!("voice" in T.earEntry({ lo: "ມາ" }, talks[0])) && T.earEntry({ th: "มา" }, talks[0]).pitch === talks[0].pitch, "Lao entries keep the Lao voice; Thai entries carry the talker");
  // Fading mix-ups (H4, EAR-4).
  let e = { tones: {}, confusions: {} };
  for (let k = 0; k < 40; k += 1) e = T.earScore(e, "falling", k < 20 ? "high" : "falling");
  eq(e.recent.falling.length, 30, "the recent window keeps 30 answers");
  eq(e.tones.falling, [20, 40], "lifetime totals still count everything");
  check(T.earRecentAccuracy(e, "falling") > 0.6 && T.earRecentAccuracy(e, "falling") > 20 / 40, "weights read the recent window, not the lifetime");
  eq(T.decayConfusions({ "falling>high": 10, "mid>low": 0.5 }), { "falling>high": 8.5 }, "mix-ups fade 15% a session and small ones drop");
  eq(T.earSessionEnd({ confusions: { "a>b": 2 }, sessions: 4 }).sessions, 5, "a session end counts the session");
  // The hardest pair (H4, EAR-7).
  const pair = T.topConfusedPair({ confusions: { "falling>high": 4, "high>falling": 2, "mid>low": 1 } });
  eq(pair?.key, T.tonePairKey("falling", "high"), "the top pair counts both directions");
  eq(T.topConfusedPair({ confusions: { "falling>high": 1, "mid>low": 1 } }), null, "too few mix-ups offer no focus");
  const trials = T.focusTrials(pair.tones, rnd);
  eq(trials.length, 20, "a focus session is 20 trials");
  eq(trials.filter((t) => t.kind === "id").length, 10, "ten name-the-tone, ten same-or-different");
  check(trials.every((t) => pair.tones.includes(t.word.tone) && (t.kind === "id" || (t.second === t.word) === t.same)), "every trial uses only the pair's two tones");
  let f = { tones: {}, confusions: { "falling>high": 4, "high>falling": 2 } };
  f = T.focusOutcome(f, pair.key, 19, 20);
  check(f.focus[pair.key].passes === 1 && f.confusions["falling>high"] === 4, "one pass at 90% counts");
  f = T.focusOutcome(f, pair.key, 18, 20);
  check(!f.confusions["falling>high"] && !f.confusions["high>falling"] && f.focus[pair.key].cleared, "two passes clear the pair");
  check(T.focusOutcome({ confusions: {} }, pair.key, 10, 20).focus[pair.key].passes === 0, "a session under 90% isn't a pass");
}
// 12. Wave E: Sound Dojo sets keep one tone; Talk Path lines read the way the engine reads them.
for (const s of T.SOUND_SETS) {
  // A length pair differs only in length (EAR-1: ขน/ขาน also differed in vowel).
  if (s.kind === "length") check(new Set(s.words.map((w) => T.plainRoman(w.r).replace(/(.)\1/g, "$1").replace(/w$/, "o"))).size === 1, `length set ${s.id} differs only in vowel length`);
  const tones = s.words.map((w) => T.readThai(w.th).map((x) => x.tone).join(","));
  check(new Set(tones).size === 1, `sound set ${s.id} keeps one tone (${tones.join(" | ")})`);
  for (const w of s.words) eq(T.readThai(w.th).map((x) => x.tone).join(","), T.talkLine([w.th, w.r, w.m]).tones.join(","), `sound ${w.th} reading ${w.r}`);
}
for (const p of T.TALK_PATHS.filter((x) => x.script === "th")) {
  for (const [id, n] of Object.entries(p.nodes)) {
    for (const o of n.opts) {
      const line = T.talkLine(o);
      const rd = T.segmentThai(o[0]).flatMap((w) => w.syllables || []).filter((x) => !x.raw);
      check(rd.length === line.syl.length, `talk ${p.id} ${id} "${o[0]}": ${line.syl.length} syllables in the reading, ${rd.length} in the spelling`);
      if (rd.length === line.syl.length) rd.forEach((x, k) => { if (!x.guess) check(x.tone === line.tones[k], `talk ${p.id} ${o[0]} syllable ${k + 1}: engine ${x.tone}, reading ${line.tones[k]}`); });
      if (o[5]) check(!!p.nodes[o[5]], `talk ${p.id} ${id} leads to an existing node`);
    }
  }
}
check(T.phraseTrials().length >= 40, `tones-in-phrases has at least 40 trials (got ${T.phraseTrials().length})`);
eq(T.climbLadder({ ladder: 1 }, 18, 20), 2, "ladder climbs at 90%");
eq(T.climbLadder({ ladder: 1 }, 10, 20), 0, "ladder drops at 50%");
eq(T.climbLadder({ ladder: 5 }, 20, 20), 5, "ladder tops out");
check(T.voiceBankLists("th").every((l) => l.items.length && l.items.every((x) => x.key.startsWith(x.script + ":"))), "voice bank lists have keys");

// 13. Wave F: keyboard layouts cover every letter, dictation words are typeable, palettes swap cleanly.
const thLetters = [..."กขฃคฅฆงจฉชซฌญฎฏฐฑฒณดตถทธนบปผฝพฟภมยรลวศษสหฬอฮ"];
const thMarks = [..."ะัาำิีึืุู็่้๊๋์เแโใไๆฯฤฦ๐๑๒๓๔๕๖๗๘๙"];
for (const ch of [...thLetters, ...thMarks]) check(!!T.keyFor(ch, "th"), `Kedmanee has ${ch}`);
const allKeys = (sc) => [T.KEYMAPS[sc].rows, T.KEYMAPS[sc].shift, T.KEYMAPS[sc].digits || []].flatMap((page) => page.flatMap((r) => (Array.isArray(r) ? r : [...r]))).filter((k) => [...k].length === 1);
for (const sc of ["th", "lo"]) { const k = allKeys(sc); check(new Set(k).size === k.length, `${sc} layout has no duplicate keys`); }
eq(T.KEYMAPS.th.rows.map((r) => [...r].length), [12, 13, 11, 10], "Kedmanee row lengths");
eq(T.KEYMAPS.th.shift.map((r) => [...r].length), [12, 13, 11, 10], "Kedmanee shifted row lengths");
eq(T.keyFor("ก", "th"), { row: 2, col: 2, shift: false }, "ก sits on the D key");
eq(T.keyFor("ซ", "th"), { row: 2, col: 9, shift: true }, "ซ is shifted ;");
for (const ch of [..."ກຂຄງຈສຊຍດຕຖທນບປຜຝພຟມຢຣລວຫອຮໜໝ"]) check(!!T.keyFor(ch, "lo"), `Lao layout has ${ch}`);
for (const mode of ["th", "lo"]) {
  const pool = T.dictationPool(mode, {});
  check(pool.words.length >= 20, `${mode} dictation has at least 20 words (got ${pool.words.length})`);
  check(pool.words.every((w) => T.typeable(w[pool.script], pool.script)), `${mode} dictation words are all typeable`);
  const syl = T.syllableTargets(mode);
  check(syl.length >= 20 && syl.every((x) => !/\s/.test(x.g) && [...x.g].length <= 5), `${mode} syllable targets are single short syllables (${syl.length})`);
  check(T.traceTargets(mode).every((t) => t.tts && t.tts[0]), `${mode} trace targets can be spoken`);
}
check(Object.keys(T.ANATOMY).every((g) => T.ANATOMY[g].marks.every((m) => m.length === 4 && m[0] > 0 && m[0] < 320 && m[1] > 0 && m[1] < 320)), "anatomy marks sit inside the trace box");
check(Object.values(T.ANATOMY).every((a) => !!T.ANATOMY[a.vs] || a.vs === "ภ"), "anatomy lookalikes are marked too");
eq(T.SRS_STAGES.map((s) => s.icon), ["lock", "seed", "monk", "naga", "guardian", "stupa"], "stage icons");
const before = JSON.stringify(T.TONES);
T.applyTonePalette("light");
eq(T.TONES.high.ink, T.TONES_LIGHT_BASE.high.ink, "daylight High ink");
eq(T.TONES.lo_high.color, T.TONES_LIGHT_BASE.high.color, "Lao tones follow the daylight palette");
T.applyTonePalette("dark");
eq(JSON.stringify(T.TONES), before, "dark palette restores exactly");
// Daylight inks must read on paper (#FAF7F0): WCAG contrast of at least 4.5.
const lum = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
for (const [k, t] of Object.entries(T.TONES_LIGHT_BASE)) check(contrast(t.ink, "#FAF7F0") >= 4.5, `daylight ${k} ink contrast ${contrast(t.ink, "#FAF7F0").toFixed(2)}`);

// Letter gate: practice modes only show letters you have had lessons on.
for (const mode of ["th", "lo", "dual"]) {
  const sc = mode === "lo" ? "lo" : "th";
  const upTo = (L) => { const srs = {}; T.courseItems(mode).filter((i) => i.level <= L).forEach((i) => { srs[i.id] = { stage: 1, next: 0 }; }); return srs; };
  const fresh = T.letterGate({}, mode);
  check(!fresh.ready("ก") && !fresh.ready("ກ") && fresh.ready("abc"), `${mode}: a new learner knows no letters, and Latin text never blocks`);
  eq(T.bridgeAccess(upTo(2), mode).open.size, 0, `${mode}: Mekong Predictor stays locked before Level 3`);
  const l3 = T.bridgeAccess(upTo(3), mode);
  check(l3.open.size > 0, `${mode}: Level 3 opens some Mekong laws`);
  const g3 = T.letterGate(upTo(3), mode);
  for (const law of T.BRIDGE_LAWS) for (const w of l3.words[law.id]) check(g3.ready(w.th, w.lo), `${mode}: open bridge word ${w.th} uses only met letters`);
  const all = T.bridgeAccess(upTo(99), mode);
  eq([...all.open].length, T.BRIDGE_LAWS.length, `${mode}: every Mekong law opens by the end of the course`);
  eq(T.bridgeAccess({}, mode, true).open.size, T.BRIDGE_LAWS.length, `${mode}: sandbox opens every law`);
  eq(T.streetPacks(mode).filter((p) => T.packReady(p, T.letterGate(upTo(99), mode))).length, T.streetPacks(mode).length, `${mode}: every sign opens by the end of the course`);
  eq(T.streetPacks(mode).filter((p) => T.packReady(p, fresh)).length, 0, `${mode}: no signs before any lessons`);
  check(T.rideStops(sc, T.letterGate(upTo(99), mode)).length === T.RIDE_ROUTES[sc].stops.length, `${mode}: every ride stop opens by the end`);
  for (const stop of T.rideRun(sc, g3)) check(g3.ready(stop.line.map((t) => t.t).join("")), `${mode}: ride line at Level 3 uses only met letters`);
  check(!T.corralFor(sc, fresh).open && T.corralFor(sc, T.letterGate(upTo(99), mode)).open, `${mode}: Classifier Corral opens with the course`);
  for (const it of T.corralFor(sc, g3).items) check(g3.ready(it[1], it[3]), `${mode}: corral noun ${it[1]} uses met letters`);
  for (let d = 0; d < 8; d += 1) {
    const tp = T.todayPractice({ srs: {}, mode, bridgeSched: {}, log: {}, now: Date.UTC(2026, 10, 2 + d, 12) });
    check(tp?.kind !== "mekong" && tp?.kind !== "sign", `${mode}: Today Path skips Mekong and signs before their letters (day ${d} got ${tp?.kind})`);
    check(tp?.kind !== "shadow", `${mode}: Today Path never plans shadowing before a tone is open (day ${d})`);
  }
  const kinds = new Set([0, 1, 2, 3, 4, 5, 6, 7].map((d) => T.todayPractice({ srs: upTo(99), mode, bridgeSched: {}, log: {}, now: Date.UTC(2026, 10, 2 + d, 12) }).kind));
  check(kinds.size >= 1, `${mode}: Today Path still picks a practice late in the course`);
}

// Apprentice ladder: new items climb 4h, 8h, 1d, 2d before FSRS; misses drop a rung.
{
  const H = 3600 * 1000, t0 = Date.UTC(2026, 10, 2, 8);
  let it = { stage: 1, next: t0 + 4 * H, ladder: 0 };
  let t = t0 + 4 * H;
  const waits = [];
  for (let k = 0; k < 4; k += 1) {
    it = T.scheduleItem(it, { read: 3, second: 3 }, t, { ladder: true });
    waits.push(Math.round((it.next - t) / H));
    if (k < 3) { check(it.stage === 1, `ladder rung ${k + 1}: still Lotus Seed (got ${it.stage})`); t = it.next; }
  }
  eq(waits.slice(0, 3), [8, 24, 48], "ladder waits 8h, 1d, 2d after each right answer");
  check(it.ladder === null && it.grad && it.stage >= 2, `climbing off the top rung earns Novice Monk (stage ${it.stage})`);
  // A miss after graduating comes back in 10 minutes, then on the 8-hour rung.
  const miss = T.scheduleItem(it, { read: 1, second: 3 }, t + 5 * 24 * H, { ladder: true });
  check(miss.stage === 1 && miss.ladder === 1 && miss.next - (t + 5 * 24 * H) === 10 * 60 * 1000 && miss.lastMiss, "a miss drops a graduated item to the 8h rung with a 10-minute relearn");
  const relearned = T.scheduleItem(miss, { read: 3, second: 3 }, miss.next, { ladder: true });
  check(relearned.ladder === 1 && relearned.next - miss.next === 8 * H, "the relearn answer doesn't climb; the item waits 8 hours");
  const onLadder = T.scheduleItem({ stage: 1, next: 0, ladder: 2 }, { read: 1 }, t0, { ladder: true });
  eq(onLadder.ladder, 1, "a miss on the ladder drops one rung");
  const practice = T.scheduleItem({ stage: 1, next: t0 + 9 * H, ladder: 2 }, { spell: 3 }, t0);
  check(practice.ladder === 2 && practice.next === t0 + 9 * H, "practice outside reviews leaves the ladder and due time alone");
  const legacy = T.scheduleItem({ stage: 1, next: 0 }, { read: 3 }, t0, { ladder: true });
  check(legacy.ladder === null, "items from before the ladder stay on FSRS until a miss");
  const sentence = T.scheduleItem({ stage: 1, next: 0 }, { read: 3 }, t0);
  check(sentence.ladder === null, "the sentence deck doesn't use the ladder");
  // X1: a review finishes the item for the day, and the two directions take turns.
  const D = 24 * H;
  const known = { stage: 3, ladder: null, grad: true, next: t0 - H, fsrs: { read: { S: 12, D: 5, last: t0 - 14 * D, lapses: 2 }, second: { S: 12, D: 5, last: t0 - 14 * D, lapses: 0 } } };
  eq(T.reviewDirection(known, null, false), "spell", "a known item with no spelling track gets a spelling turn");
  const spelled = T.scheduleItem(known, { spell: 3 }, t0, { ladder: true });
  check(spelled.next >= t0 + T.REVIEW_GAP_MS, `a right spelling turn doesn't leave the item due the same day (due in ${((spelled.next - t0) / H).toFixed(1)} h)`);
  check(spelled.fsrs.spell.lapses === 0 && spelled.fsrs.spell.last === t0 && spelled.fsrs.spell.S === 12, "a new track starts from the reading's memory as of now, without its misses");
  eq(T.reviewDirection(spelled, null, false), "read", "the next turn is the reading");
  const toneOnlyDue = { ...known, fsrs: { ...known.fsrs, read: { S: 200, D: 5, last: t0, lapses: 0 }, spell: { S: 30, D: 5, last: t0 - 5 * D, lapses: 0 } } };
  eq(T.reviewDirection(toneOnlyDue, null, false), "read", "a due tone track counts for the reading direction");
  {
    let it = known, t = t0, sameDay = 0, turns = 0;
    const dirs = [];
    while (t < t0 + 180 * D && turns < 60) {
      const dir = T.reviewDirection(it, null, false);
      dirs.push(dir);
      it = T.scheduleItem(it, dir === "read" ? { read: 3, second: 3 } : { spell: 3 }, t, { ladder: true });
      if (it.next - t < 20 * H) sameDay += 1;
      turns += 1;
      t = it.next;
    }
    eq(sameDay, 0, "a perfect learner never sees an item twice in a day");
    // S3: retiring now takes about six months, so late on a track that is due first can come twice;
    // the first five turns (all of them before S3) still alternate.
    check(dirs.length >= 4 && dirs.slice(0, 5).every((d, k) => d === (k % 2 ? "read" : "spell")), `directions alternate (got ${dirs})`);
  }
  // SRS-2: a first miss on a new skill keeps the word where it was.
  const firstMiss = T.scheduleItem(known, { spell: 1 }, t0, { ladder: true });
  check(firstMiss.stage === 3 && firstMiss.ladder === null && !firstMiss.lastMiss && firstMiss.fsrs.read.lapses === 2 && firstMiss.fsrs.spell.lapses === 0, "a first miss on a new skill keeps the stage, rung and miss count");
  check(firstMiss.next > t0 + H && firstMiss.next < t0 + D, "...and brings the new skill back within a day");
  const secondMiss = T.scheduleItem(firstMiss, { spell: 1 }, firstMiss.next, { ladder: true });
  check(secondMiss.ladder === 1 && secondMiss.lastMiss, "a later miss on that skill is a real miss");
  const guessed = T.scheduleItem(known, { spell: 2 }, t0, { ladder: true });
  check(guessed.fsrs.spell.S === 6 && guessed.stage >= 2, "a guessed first answer starts the new skill at half the reading's memory");
  // BUGR-4: outside reviews, a miss never moves an item on the ladder.
  const rung = T.scheduleItem({ stage: 1, next: t0 + 30 * H, ladder: 3, fsrs: { read: { S: 2, D: 5, last: t0 - H, lapses: 0 } } }, { read: 1 }, t0);
  check(rung.next === t0 + 30 * H && rung.ladder === 3, "a miss outside reviews leaves a ladder item's rung and due time alone");
  const passportMiss = { stage: 1, ladder: 3, next: t0, relearn: true, fsrs: { read: { S: 2, D: 5, last: t0 - D, lapses: 0 } } };
  const afterPassport = T.scheduleItem(passportMiss, { read: 3, second: 3 }, t0 + 2 * 60e3, { ladder: true });
  check(afterPassport.ladder === 3 && !afterPassport.grad, "after a passport miss the next right review re-runs the rung instead of climbing");
  // X3: Keyboard Dojo keeps its own memory and never serves the word just typed.
  const words = [{ id: "a" }, { id: "b" }, { id: "c" }];
  for (let k = 0; k < 20; k += 1) check(T.keyboardPick(words, {}, "a").id !== "a", "the word just typed doesn't come straight back");
  const kbItems = { a: { S: 10, D: 5, last: t0 }, b: { S: 10, D: 5, last: t0 } };
  for (let k = 0; k < 10; k += 1) eq(T.keyboardPick(words, kbItems, null, t0 + H).id, "c", "an untyped word comes before ones typed today");
  eq(T.keyboardPick([{ id: "a" }], {}, "a").id, "a", "with one word, it repeats");
  // Review order: recent misses and leeches first.
  const q = [{ id: "a" }, { id: "b" }, { id: "c" }, { id: "d" }];
  for (let k = 0; k < 10; k += 1) {
    const o = T.reviewOrder(q, { c: { stage: 1, lastMiss: t0 - H } }, t0).map((i) => i.id);
    check(o[0] === "c" && o.length === 4, `recent miss goes first (got ${o})`);
  }
  eq(T.reviewOrder(q, { c: { stage: 1, lastMiss: t0 - 30 * H } }, t0).length, 4, "old misses shuffle with the rest");
}

// Unlock chain: syllables and words wait for their letters to reach Novice Monk.
for (const mode of ["th", "lo", "dual"]) {
  const course = T.courseItems(mode);
  const none = T.unlockChain({}, mode);
  const glyphs = course.filter((i) => i.tier === "glyph");
  check(glyphs.every((g) => none.ready(g)), `${mode}: letters never wait`);
  const words = course.filter((i) => i.tier !== "glyph" && i.level === 1);
  check(words.some((w) => !none.ready(w)), `${mode}: Level 1 words wait for their letters`);
  const allGlyphs = Object.fromEntries(glyphs.map((g) => [g.id, { stage: 2 }]));
  const full = T.unlockChain(allGlyphs, mode);
  check(course.every((i) => full.ready(i)), `${mode}: with every letter at Novice Monk nothing waits`);
  check(T.unlockChain({}, mode, true).ready(words[0]), `${mode}: sandbox skips the chain`);
  const started = words.find((w) => !none.ready(w));
  check(T.unlockChain({ [started.id]: { stage: 1 } }, mode).ready(started), `${mode}: an item already started never waits`);
  // Levels: 90% of the level's letters opens the next one, and every level can open.
  const l1 = glyphs.filter((g) => g.level === 1);
  const most = Object.fromEntries(l1.slice(0, Math.max(1, Math.floor(l1.length * 0.9))).map((g) => [g.id, { stage: 2 }]));
  check(T.levelPassed(1, course, most, T.unlockChain(most, mode)), `${mode}: 90% of Level 1 letters passes it`);
  const few = Object.fromEntries(l1.slice(0, Math.max(1, Math.floor(l1.length * 0.9)) - 1).map((g) => [g.id, { stage: 2 }]));
  check(!T.levelPassed(1, course, few, T.unlockChain(few, mode)), `${mode}: fewer letters doesn't`);
  // Simulate a learner who takes every open lesson and gets each item to Novice Monk: the whole course opens.
  let srs = {};
  for (let round = 0; round < 60; round += 1) {
    const ch = T.unlockChain(srs, mode);
    let open = 1;
    for (let n = 2; n <= 9; n += 1) { if (T.levelPassed(n - 1, course, srs, ch)) open = n; else break; }
    const fresh = course.filter((i) => !i.garden && i.level <= open && !srs[i.id] && ch.ready(i));
    if (!fresh.length) break;
    fresh.forEach((i) => { srs[i.id] = { stage: 2 }; });
  }
  const core = course.filter((i) => !i.garden);
  eq(core.filter((i) => !srs[i.id]).map((i) => i.th), [], `${mode}: a steady learner reaches every core item`);
}

// Guardian Trials: levels open by passing the previous level's trial.
for (const mode of ["th", "lo"]) {
  const course = T.courseItems(mode);
  const H = 3600 * 1000;
  const lv = (n) => course.filter((i) => i.level === n && !i.garden);
  const learned = (levels, stage = 2) => Object.fromEntries(course.filter((i) => levels.includes(i.level) && !i.garden).map((i) => [i.id, { stage, fsrs: { read: { S: 3, D: 5, last: 0 } } }]));
  eq([...T.openLevels({}, mode)], [1], `${mode}: a new learner has Level 1 only`);
  const l1 = learned([1]);
  eq([...T.openLevels(l1, mode)], [1], `${mode}: meeting the letter goal alone doesn't open Level 2`);
  const chain = T.unlockChain(l1, mode);
  eq(T.trialState(1, mode, l1, {}, chain).status, "ready", `${mode}: the Level 1 trial is ready at the letter goal`);
  eq(T.trialState(1, mode, {}, {}, T.unlockChain({}, mode)).status, "learning", `${mode}: no trial before the goal`);
  const passed = { [T.trialKey(mode, 1)]: { passed: 1 } };
  check(T.openLevels(l1, mode, false, passed).has(2), `${mode}: passing the Level 1 trial opens Level 2`);
  check(T.openLevels({}, mode, true).size >= 9, `${mode}: sandbox opens everything`);
  // Failing: the trial is owed until each missed item is right in a real review again.
  const miss = lv(1)[0];
  const failedAt = 10 * 24 * H;
  const trials = { [T.trialKey(mode, 1)]: { failed: failedAt, owed: [miss.id] } };
  const relearned = { ...l1, [miss.id]: { stage: 1, lastMiss: failedAt, fsrs: { read: { S: 1, D: 5, last: failedAt + 10 * 60 * 1000 } } } };
  eq(T.trialState(1, mode, relearned, trials, chain).status, "owed", `${mode}: the 10-minute relearn doesn't bring the guardian back`);
  const reviewed = { ...l1, [miss.id]: { stage: 1, lastMiss: failedAt, fsrs: { read: { S: 1, D: 5, last: failedAt + 8 * H } } } };
  eq(T.trialState(1, mode, reviewed, trials, chain).status, "ready", `${mode}: a right review after the 8-hour rung brings the guardian back`);
  const missedAgain = { ...l1, [miss.id]: { stage: 1, lastMiss: failedAt + 8 * H, fsrs: { read: { S: 1, D: 5, last: failedAt + 8 * H } } } };
  eq(T.trialState(1, mode, missedAgain, trials, chain).status, "owed", `${mode}: missing it again keeps the trial owed`);
  // Prompts: 12, four rounds, only started items from the level, tone answers valid.
  for (let n = 1; n <= 9; n += 1) {
    const srs = learned([n], 1);
    if (!lv(n).length) continue;
    for (let k = 0; k < 3; k += 1) {
      const ps = T.buildTrial([n], mode, srs);
      eq(ps.length, T.TRIAL_SIZE, `${mode} L${n}: a trial has ${T.TRIAL_SIZE} prompts`);
      check(ps.every((p) => p.item.level === n && srs[p.item.id]), `${mode} L${n}: prompts use only started items of the level`);
      check(["recognise", "listen", "read"].every((r) => ps.some((p) => p.round === r)), `${mode} L${n}: recognise, listen and read rounds are there`);
      for (const p of ps) {
        if (p.options) check(p.options.length >= 2 && p.options.some((o) => o.id === p.item.id) && new Set(p.options.map((o) => o.id)).size === p.options.length, `${mode} L${n}: ${p.round} options include the answer once`);
        if (p.round === "tone") check(p.kind === "class" ? ["high", "mid", "low"].includes(p.answer) : !!T.TONES[p.answer], `${mode} L${n}: tone prompt for ${p.item.th} has a valid answer (${p.answer})`);
        if (p.round === "read") check(p.meanings.some((o) => o.id === p.item.id), `${mode} L${n}: read prompt offers the right meaning`);
      }
      check(ps.slice(-3).every((p) => p.round === "read"), `${mode} L${n}: the trial ends on the read round`);
    }
  }
  eq(T.buildTrial([2], mode, {}).length, 0, `${mode}: no prompts from items you haven't started`);
  const river = T.buildTrial([1, 2, 3], mode, {}, { size: T.RIVER_SIZE, onlyStarted: false });
  eq(river.length, T.RIVER_SIZE, `${mode}: a river run has ${T.RIVER_SIZE} prompts`);
  check(river.every((p) => [1, 2, 3].includes(p.item.level)), `${mode}: river prompts come from the skipped levels`);
  eq(T.riverLevels(5, new Set([1, 2])), [2, 3, 4], `${mode}: a river run to 5 from Level 2 covers 2 to 4`);
  // Legacy: levels opened under 0.27 stay open.
  const old = learned([1, 2]);
  const leg = T.legacyTrials(old);
  check(T.openLevels(old, mode, false, leg).has(3), `${mode}: a learner from 0.27 keeps Level 3`);
  check(!T.openLevels(old, mode, false, leg).has(4), `${mode}: but not levels the old rule hadn't opened`);
}
for (const it of T.courseItems("th").concat(T.courseItems("lo"))) check(!/[\u0E00-\u0EFF]/.test(T.trialCue(it)) && T.trialCue(it).length > 0, `trial cue for ${it.id} has no Thai or Lao text: ${T.trialCue(it)}`);
// Scoring: 3 lanterns, no relighting.
const runOf = (n, miss) => Array.from({ length: n }, (_, i) => ({ ok: !miss.includes(i) }));
check(T.trialOutcome(runOf(12, []), 3, 12).gold, "12 right is gold");
check(T.trialOutcome(runOf(12, [2, 7]), 3, 12).passed && !T.trialOutcome(runOf(12, [2, 7]), 3, 12).gold, "two misses pass without gold");
check(!T.trialOutcome(runOf(9, [1, 4, 8]), 3, 12).passed, "a third miss fails, even with right answers in between");
check(!T.trialOutcome(runOf(5, [4]), 1, 20).passed, "one miss ends a river run");
check(!T.trialOutcome(runOf(11, []), 3, 12).passed, "an unfinished trial doesn't pass");

// Production track (opt-in, 0.30).
{
  eq(T.DEFAULT_PREFS.production, false, "production track is off by default");
  const th = T.courseItems("th");
  const word = th.find((i) => i.id === "v-kin");
  const glyph = th.find((i) => i.tier === "glyph");
  const srs = { [word.id]: { stage: 3 }, [glyph.id]: { stage: 4 }, "s-dii": { stage: 2 } };
  const cards = T.prodCards(th, srs, "th");
  eq(cards.map((c) => c.id), ["v-kin:th"], "only non-letter items at Naga Adept become production cards");
  eq(cards[0].word, "กิน", "card asks for the Thai spelling");
  const lo = T.prodCards(T.courseItems("lo"), srs, "lo");
  check(lo.length === 1 && lo[0].word === "ກິນ" && lo[0].id === "v-kin:lo", "Lao mode produces the Lao word, with its own card id");
  eq(T.prodCards(th, srs, "dual")[0].script, "th", "Thai + Lao mode produces Thai");
  const now = Date.UTC(2026, 10, 4, 12);
  let deck = {};
  let sess = T.prodSession(cards, deck, now);
  check(sess.fresh.length === 1 && sess.due.length === 0 && sess.queue.length === 1, "a new card is offered");
  eq(T.prodDirection(deck["v-kin:th"]), "type", "the first production card builds the word");
  deck = T.prodAnswer(deck, cards[0], "type", 3, now);
  check(deck["v-kin:th"].ladder === 1 && deck["v-kin:th"].next === now + T.LADDER_HOURS[1] * 3600e3, "a right first build climbs the Apprentice ladder");
  check(srs[word.id].stage === 3 && !srs[word.id].fsrs, "producing never touches the reading item");
  eq(T.prodDirection(deck["v-kin:th"]), "say", "after building comes saying");
  eq(deck.__day.n, 1, "today's production count goes up");
  eq(T.prodSession(cards, deck, now).queue.length, 0, "a card isn't due again straight away");
  eq(T.prodSession(cards, deck, now, true).due.length, 0, "test mode doesn't make started cards due early");
  const missed = T.prodAnswer(deck, cards[0], "say", 1, now + 1000);
  check(missed["v-kin:th"].stage === 1 && missed["v-kin:th"].next - (now + 1000) <= 10 * 60e3, "a miss comes back in ten minutes");
  check(missed.__new.n === 1, "a second answer on the same card isn't counted as new");
  // The daily cap: ten in all, five new.
  const many = th.filter((i) => i.tier !== "glyph").slice(0, 30);
  const srsMany = Object.fromEntries(many.map((i) => [i.id, { stage: 3 }]));
  const cm = T.prodCards(th, srsMany, "th");
  const s0 = T.prodSession(cm, {}, now);
  check(s0.fresh.length === T.PROD_NEW_PER_DAY && s0.queue.length <= T.PROD_DAILY, "at most five new production cards a day");
  // Tiles hold every letter of the word plus a wrong tone mark.
  for (const it of th.filter((i) => i.tier !== "glyph").slice(0, 80)) {
    const tiles = T.prodTiles(it.th, "th").map((x) => x.ch);
    const need = [...T.prodNorm(it.th)];
    const left = [...tiles];
    check(need.every((c) => { const k = left.indexOf(c); if (k < 0) return false; left.splice(k, 1); return true; }), `tiles spell ${it.th}`);
    check(left.length >= 3, `tiles for ${it.th} include distractors`);
  }
  eq(T.prodNorm("น้ํา"), T.prodNorm("น้ำ"), "sara am typed in two parts still matches");
  eq(T.prodNorm("ชา เย็น"), "ชาเย็น", "spaces don't matter");
}

// Male and female voices (0.31).
{
  const V = (name, lang = "th-TH", voiceURI = name) => ({ name, lang, voiceURI });
  eq(T.voiceGender(V("Microsoft Premwadee Online (Natural) - Thai (Thailand)")), "female", "Premwadee is female");
  eq(T.voiceGender(V("Microsoft Niwat Online (Natural) - Thai (Thailand)")), "male", "Niwat is male");
  eq(T.voiceGender(V("Google ไทย")), null, "a voice that doesn't say has no gender");
  eq(T.voiceGender(V("Thai female")), "female", "'female' isn't read as 'male'");
  const a = new T.SuvarnaMobileAudioEngine();
  // One unnamed voice, as on Chrome for Android: the male voice is a pitch shift.
  a.voices = [V("th-TH-language")];
  eq(a.resolveVoice("th", null).pitch, 1, "the narrator keeps the device voice");
  eq(a.resolveVoice("th", "male").pitch, T.PITCH_MALE, "one voice: male is pitched down");
  eq(a.resolveVoice("th", "female").pitch, 1, "one voice: an unnamed voice counts as female");
  a.vp = { ...a.vp, gender: "male" };
  eq(a.resolveVoice("th", null).pitch, 1, "a male narrator with no male voice keeps the device voice, so drills are never shifted (TTS-6)");
  check(T.PITCH_MALE >= 0.8 && T.PITCH_MALE < 1, `the dialogue male shift is gentle (${T.PITCH_MALE})`);
  const u = {};
  a.dress(u, { th: "มา", voice: V("th-TH-language"), pitch: 1.06, rate: 0.9 }, false);
  check(u.pitch === 1.06 && u.rate === 0.9, "an Ear Dojo talker's pitch and speed reach the utterance");
  a.vp = { ...a.vp, gender: "auto", speakers: false };
  eq(a.resolveVoice("th", "male").pitch, 1, "with one voice per dialogue, speakers don't change it");
  eq(a.resolveVoice("th", "male", true).pitch, T.PITCH_MALE, "the Settings test button still forces it");
  // Real voices for both: no pitch shift, the right voice.
  a.vp = { gender: "auto", th: "", lo: "", speakers: true };
  a.voices = [V("Microsoft Premwadee"), V("Microsoft Niwat"), V("Microsoft Keomany", "lo-LA"), V("Microsoft Chanthavong", "lo-LA")];
  const m = a.resolveVoice("th", "male");
  check(m.voice.name === "Microsoft Niwat" && m.pitch === 1, "a real male voice wins over a pitch shift");
  eq(a.resolveVoice("lo", "male").voice.name, "Microsoft Chanthavong", "Lao picks a Lao male voice");
  a.vp = { ...a.vp, th: "Microsoft Niwat" };
  eq(a.thaiVoice().name, "Microsoft Niwat", "a chosen voice becomes the Thai voice");
  eq(a.resolveVoice("th", "female").voice.name, "Microsoft Premwadee", "a female speaker still gets the female voice");
  a.vp = { ...a.vp, th: "gone" };
  eq(a.thaiVoice().name, "Microsoft Premwadee", "a chosen voice that's gone falls back to the first");
  // Who speaks each dialogue line.
  const counter = T.SHADOW_DIALOGUES[0].lines;
  eq(T.speakerGender(counter[0], "male"), "female", "the barista's ค่ะ line is female");
  eq(T.speakerGender(counter[1], "male"), "male", "your ครับ line is male");
  eq(T.speakerGender(counter[1], "female"), "female", "with ค่ะ chosen your line is female");
  eq(T.speakerGender({ who: "Driver", th: "ไปไหนครับ" }, "male"), "male", "a ครับ driver is male");
  eq(T.speakerGender({ who: "Owner", th: "ສະບາຍດີ" }, "male"), "female", "an unmarked speaker gets the other voice");
  eq(T.speakerGender({ who: "Owner", th: "ສະບາຍດີ" }, "female"), "male", "…whichever yours is");
  for (const p of T.TALK_PATHS) for (const n of Object.values(p.nodes)) if (n.say) check(["male", "female"].includes(T.speakerGender({ who: p.who, th: n.say[0] }, "male")), `${p.id} line has a speaker`);
}

// Extra practice: only started, not-due items; weakest first; burned items get a few slots.
{
  const now = Date.now(), DAY = 86400000;
  const items = Array.from({ length: 30 }, (_, k) => ({ id: `p${k}`, level: k < 15 ? 1 : 2 }));
  const fs = (S) => ({ read: { S, D: 5, last: now - DAY, lapses: 0 } });
  const srs = {};
  items.forEach((it, k) => {
    if (k < 3) return; // never started
    if (k < 5) srs[it.id] = { stage: 3, next: now - 1000, fsrs: fs(5) }; // due now
    else if (k < 8) srs[it.id] = { stage: 5, next: Infinity, fsrs: fs(200) }; // burned
    else if (k === 8) srs[it.id] = { stage: 3, next: now + DAY, fsrs: fs(20), lastMiss: now - 2 * DAY }; // recent miss
    else srs[it.id] = { stage: k < 20 ? 2 : 4, next: now + DAY, fsrs: fs(k) };
  });
  const before = JSON.stringify(srs);
  const all = T.practicePool(items, srs, now, { size: Infinity });
  eq(all.length, 25, "pool = started and not due (burned included)");
  check(all.every((i) => srs[i.id] && !(srs[i.id].next <= now && srs[i.id].stage < 5)), "no due or unstarted items in practice");
  const round = T.practicePool(items, srs, now);
  eq(round.length, T.PRACTICE_SIZE, "a round is PRACTICE_SIZE");
  check(round.some((i) => i.id === "p8"), "a recent miss is always in the round");
  check(round.some((i) => srs[i.id].stage === 5), "burned items get a slot");
  check(!round.some((i) => i.id === "p29"), "the strongest live item waits");
  const l1 = T.practicePool(items, srs, now, { level: 1, size: Infinity });
  check(l1.length > 0 && l1.every((i) => i.level === 1), "level filter");
  eq(JSON.stringify(srs), before, "building a round never changes srs");
  eq(T.practiceDirection({ stage: 1 }), "read", "new items practise reading");
}

// T3: the quick counts the Learn and Practice screens use agree with the full builders.
{
  const now = Date.now();
  const course = T.courseItems("th");
  for (const [label, srs] of [["fresh", {}], ["some started", Object.fromEntries(course.slice(0, 60).map((it, k) => [it.id, { stage: 1 + (k % 5), next: k % 3 ? now + 86400e3 : now - 1000 }]))]]) {
    eq(T.practiceCount(course, srs, now), T.practicePool(course, srs, now, { size: Infinity }).length, `${label}: practiceCount matches the practice pool`);
    eq(T.practiceCount(course, srs, now, 1), T.practicePool(course, srs, now, { level: 1, size: Infinity }).length, `${label}: practiceCount with a level filter matches`);
    for (const sandbox of [false, true]) {
      eq(T.decodeReady(srs, sandbox), T.decodeKit(srs, sandbox).ready, `${label}${sandbox ? " (test mode)" : ""}: decodeReady matches decodeKit`);
      eq(T.sprintReady(srs, sandbox), T.sprintDecks(srs, sandbox, () => 0.5)[0].ready, `${label}${sandbox ? " (test mode)" : ""}: sprintReady matches the first sprint deck`);
    }
    check(T.knownLetters(srs, "th") === T.knownLetters(srs, "th"), `${label}: known letters are worked out once per save`);
  }
}

// M3 and M1: inline accent colours and tier cards read in both themes.
{
  const lum = (h) => { const n = parseInt(h.slice(1, 7), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255].reduce((a, c, i) => { const v = c / 255; return a + (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4) * [0.2126, 0.7152, 0.0722][i]; }, 0); };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
  const accents = [...Object.values(T.COLORS), ...T.LEVELS.map((l) => l.accent), ...Object.values(T.TIER).map((t) => t.color), ...Object.values(T.CLASSES).map((c) => c.color), ...T.GARDEN_BEDS.map((b) => b.color).filter(Boolean), "#34D399", "#F43F5E"];
  check(accents.length > 20, `accent list covers the app (${accents.length})`);
  T.applyTonePalette("dark");
  check(accents.every((c) => T.ink(c) === c), "at night ink() keeps every accent as it is");
  T.applyTonePalette("light");
  for (const c of new Set(accents)) {
    const d = T.ink(c);
    check(/^#[0-9A-F]{6}$/i.test(d) && ratio(d, T.PAPER) >= 4.5, `daylight ink for ${c} is ${d} at ${ratio(d, T.PAPER).toFixed(2)}:1 on paper (needs 4.5)`);
  }
  eq(T.ink(`${T.COLORS.gold}aa`), T.ink(T.COLORS.gold), "an accent with alpha gets the same daylight ink");
  eq(T.ink("rgb(1 2 3)"), "rgb(1 2 3)", "non-hex colours pass through");
  const goldHue = T.ink(T.COLORS.gold);
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(goldHue.slice(i, i + 2), 16));
  check(r > g && g > b, `daylight gold stays amber (${goldHue})`);
  for (const theme of ["dark", "light"]) {
    T.applyTonePalette(theme);
    for (const tier of ["glyph", "syllable", "vocab"]) {
      const { background, color } = T.tierSurface(tier);
      const stops = background.match(/#[0-9A-F]{6}/gi);
      const worst = Math.min(...stops.map((s) => ratio(color, s)));
      check(stops.length === 2 && worst >= 3.9, `${theme} ${tier} card: ink ${color} is at least ${worst.toFixed(2)}:1 on both stops`);
    }
  }
  T.applyTonePalette("dark");
  // Single letters show bigger than words, and stacked marks get room.
  const course = T.courseItems("th");
  const ko = course.find((i) => i.th === "ก");
  eq(T.heroFit(ko, "th").size, "text-9xl", "a lone letter is a 9xl hero");
  eq(T.heroFit(ko, "dual").size, "text-8xl", "a lone letter pair is an 8xl hero in Thai + Lao");
  check(T.heroFit(course.find((i) => i.tier === "vocab" && [...i.th].length > 4), "th").size !== "text-9xl", "a word is not a 9xl hero");
  eq(T.TIER.glyph.label, "Letters & signs", "plain tier names");
}

// 0.33: two-part reviews. English alone must not pass the reading; the meaning box takes English.
{
  const all = [...T.courseItems("th"), ...T.courseItems("lo")];
  const find = (th) => all.find((i) => i.th === th && i.tier !== "glyph");
  const baan = find("บ้าน");
  check(T.twoPartReview(baan) && !T.twoPartReview(all.find((i) => i.tier === "glyph")), "words are two-part, letters are not");
  check(T.readingMatch(baan, "baan") && !T.readingMatch(baan, "house"), "บ้าน: baan is the reading, house is not");
  check(T.meaningMatch(baan, "house") && T.meaningMatch(baan, "hosue") && T.meaningMatch(baan, "a house") && !T.meaningMatch(baan, "baan"), "บ้าน: meaning with typo and article");
  const khaa = find("ขา");
  check(T.readingMatch(khaa, "kha") && T.meaningMatch(khaa, "leg") && !T.readingMatch(khaa, "leg"), "ขา reading and meaning");
  const kaa = find("กา");
  check(T.meaningMatch(kaa, "crwo") && !T.meaningMatch(kaa, "cow"), "กา: a swapped pair passes, a different word doesn't");
  const sawat = find("สวัสดี");
  check(T.readingMatch(sawat, "sawasdee") && T.meaningMatch(sawat, "hi") && !T.readingMatch(sawat, "hello"), "สวัสดี spellings");
  // Across the course, every item's own reading and first meaning pass their own box.
  let leaks = 0, misses = 0;
  for (const it of all.filter(T.twoPartReview)) {
    const first = it.meaning.split(/[/·,(]/)[0].trim();
    if (!T.meaningMatch(it, first)) misses += 1;
    if (!T.readingMatch(it, it.thRoman.split(" ·")[0]) && !T.readingMatch(it, it.loRoman)) misses += 1;
    // An English meaning should not pass as a reading, except loanwords (menu, baht).
    if (/^[a-z ]{4,}$/.test(first) && T.readingMatch(it, first) && !/menu|baht|kip|kilo/.test(first)) leaks += 1;
  }
  eq(misses, 0, "own reading and meaning always pass");
  eq(leaks, 0, "English meanings never pass as readings");
}

// 0.48 (X6): an answer checker that is fair both ways.
{
  const th = T.courseItems("th"), lo = T.courseItems("lo");
  const word = (s) => th.find((i) => i.th === s && i.tier !== "glyph");
  const glyph = (s) => th.find((i) => i.th === s && i.tier === "glyph");
  // ANS-1: ɔ, ə and ŋ are kept, so the textbook reading passes and another word's doesn't.
  check(T.readingMatch(word("ลุง"), "lung") && !T.readingMatch(word("ลุง"), "ruu") && !T.readingMatch(word("ลุง"), "lu"), "ลุง takes lung, not ruu or lu");
  check(T.readingMatch(word("ถึง"), "thueng") && !T.readingMatch(word("ถึง"), "thue"), "ถึง takes thueng, not thue (ถือ)");
  check(T.isCorrect(word("ลุง"), "lung"), "the lesson quiz takes lung for ลุง too");
  check(!T.isCorrect(glyph("◌อ"), "sara aa") && !T.isCorrect(glyph("◌ะ"), "sara aa") && T.isCorrect(glyph("◌อ"), "aw"), "vowel cards keep ɔɔ, aa and a apart");
  // Common English spellings of a reading pass: aw / or for ɔɔ, er / oe for əə, b / d finals.
  for (const [w, inp] of [["พ่อ", "phaw"], ["พ่อ", "por"], ["เดิน", "dern"], ["เดิน", "doen"], ["เงิน", "ngern"], ["ขอบคุณ", "khob khun"], ["ครับ", "kap"], ["รถ", "rod"]]) check(T.readingMatch(word(w), inp), `${w} takes "${inp}" as its reading`);
  check(!T.meaningMatch(word("ขอบคุณ"), "khob khun") && !T.meaningMatch(word("ครับ"), "kap"), "a reading filed in accept is not a meaning (ANS-4)");
  // ANS-2: digits.
  check(T.isCorrect(glyph("๘"), "8") && !T.isCorrect(glyph("๘"), "3"), "๘ takes 8, not 3");
  check(T.meaningMatch(word("แปด"), "8") && T.meaningMatch(word("สิบ"), "10") && !T.meaningMatch(word("แปด"), "3"), "number words take their digit as a meaning");
  check(!T.isCorrect(glyph("◌่"), "tone mark 2") && T.isCorrect(glyph("◌้"), "tone mark 2") && T.isCorrect(glyph("◌่"), "tone mark 1"), "tone-mark numbers are not interchangeable");
  // ANS-3: typo slack never turns one real word into another; bracket notes aren't answers.
  for (const [w, inp] of [["ม้า", "house"], ["บ้าน", "horse"], ["แปด", "night"], ["แปด", "right"], ["สาม", "tree"], ["ยาย", "grandfather"], ["ปู่", "grandmother"], ["สาย", "morning"], ["เบา", "weight"], ["ผม", "male"]]) check(!T.meaningMatch(word(w), inp), `${w} doesn't take "${inp}"`);
  for (const [w, inp] of [["ม้า", "hrose"], ["ม้า", "a horse"], ["แปด", "eigth"], ["สาย", "late"], ["พา", "take along"], ["พา", "take someone along"], ["ยาย", "grandmother"]]) check(T.meaningMatch(word(w), inp), `${w} still takes "${inp}"`);
  let other = 0;
  const two = th.filter(T.twoPartReview);
  const dict = new Map();
  for (const it of two) for (const m of T.answerSplit(it).meanings) { const k = m.toLowerCase().replace(/[^a-z]/g, ""); if (k.length >= 3) dict.set(k, it); }
  for (const it of two) {
    const mine = new Set(T.answerSplit(it).meanings.map((m) => m.toLowerCase().replace(/[^a-z]/g, "")));
    for (const [k, owner] of dict) if (owner.id !== it.id && !mine.has(k) && T.meaningMatch(it, k)) other += 1;
  }
  eq(other, 0, "no card's meaning box takes another card's meaning");
  // ANS-6: letter cards don't take the partner letter's name, or the Lao name word.
  check(T.isCorrect(glyph("ก"), "kaw kai") && T.isCorrect(glyph("ก"), "gor gai") && !T.isCorrect(glyph("ข"), "kaw kai") && !T.isCorrect(glyph("ข"), "gaw gai"), "kaw kai is ก, not ข");
  check(T.isCorrect(glyph("ข"), "khor khai") && T.isCorrect(glyph("ข"), "kh") && !T.isCorrect(glyph("ข"), "k"), "ข takes its own name and sound");
  check(!T.isCorrect(glyph("ต"), "thor") && !T.isCorrect(glyph("ป"), "phor") && !T.isCorrect(glyph("จ"), "chaw") && !T.isCorrect(glyph("ร"), "lor"), "plain and puffed, j and ch, r and l stay apart");
  check(T.isCorrect(glyph("ป"), "bpaw bplaa") && T.isCorrect(glyph("ต"), "dtaw dtao") && T.isCorrect(glyph("ธ"), "thaw thong"), "bp / dt spellings and ŋ names pass");
  check(!T.isCorrect(glyph("น"), "bird") && T.isCorrect(glyph("น"), "mouse") && !T.isCorrect(glyph("ม"), "cat") && T.isCorrect(glyph("ม"), "horse"), "Thai letter cards take the Thai name word, not the Lao one");
  check(!T.isCorrect(glyph("◌ิ"), "sara ii") && !T.isCorrect(glyph("◌า"), "sara") && !T.isCorrect(glyph("◌ุ"), "sara ue") && T.isCorrect(glyph("◌ี"), "sara ii"), "a vowel card doesn't take its long or short partner's name");
  // ANS-8: the trial's reading box wants the reading; the lesson quiz still takes either.
  check(!T.readingMatch(word("หมา"), "dog") && T.isCorrect(word("หมา"), "dog") && T.readingMatch(word("หมา"), "maa"), "หมา: dog is the meaning, not the reading");
  // ANS-7 / LAO-3: the Lao course doesn't take the Thai reading.
  const lw = (l) => lo.find((i) => i.lo === l && i.tier !== "glyph");
  for (const [l, inp] of [["ຫຍັງ", "arai"], ["ແຊບ", "aroi"], ["ປາ", "plaa"], ["ຮັກ", "rak"], ["ເກີບ", "rongthaaw"]]) check(!T.readingMatch(lw(l), inp), `${l} doesn't take the Thai "${inp}"`);
  check(T.readingMatch(lw("ຫຍັງ"), "yang") && T.readingMatch(lw("ປາ"), "paa") && T.readingMatch(lw("ຮັກ"), "hak") && T.readingMatch(lw("ໄປ"), "pai"), "the Lao readings pass");
  const outline = (s) => T.looseRoman(s.replace(/x/g, "s")).replace(/[aeiouh]/g, "");
  let thaiInLao = 0;
  for (const it of lo.filter((i) => i.tier !== "glyph" && i.thRoman && i.loRoman)) {
    const t = it.thRoman.split(/\s*·\s*|\s*\/\s*/)[0];
    if (outline(t) !== outline(it.loRoman.split(/\s*·\s*|\s*\/\s*/)[0]) && (T.readingMatch(it, t) || T.isCorrect(it, t))) thaiInLao += 1;
  }
  eq(thaiInLao, 0, "Lao words that read differently in Thai never take the Thai reading");
  // Every card still takes its own reading (plain, without tone marks) and its accepted answers in the Thai course.
  let ownMiss = 0;
  for (const it of th) {
    const f = T.twoPartReview(it) ? T.readingMatch : T.isCorrect;
    const p = (it.thRoman || "").split(" ·")[0].split(" / ")[0].normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    if (p && !f(it, p) && it.tier !== "glyph") ownMiss += 1;
  }
  eq(ownMiss, 0, "every Thai word takes its own plain reading");
  // B2 slip chips now see ɔ words: "po" for พ่อ is a slip, "phaw" is right.
  eq(T.soundSlip(word("พ่อ"), "phaw"), null, "phaw is a spelling of phɔ̂ɔ, not a slip");
  check(T.soundSlip(word("พ่อ"), "paw") === "aspiration", "paw for พ่อ is an aspiration slip");
}

// 0.34: aspiration and vowel-length checks, streak rest days and vacation, practice tools.
{
  const all = T.courseItems("th");
  const find = (th) => all.find((i) => i.th === th && i.tier !== "glyph");
  eq(T.soundSlip(find("ข้าว"), "khao"), "length", "khao for ข้าว asks long or short");
  eq(T.soundSlip(find("ข้าว"), "khaaw"), null, "khaaw for ข้าว is exact");
  eq(T.soundSlip(find("ขา"), "kaa"), "aspiration", "kaa for ขา asks puffed or plain");
  eq(T.soundSlip(find("กา"), "kaa"), null, "g/k stays forgiven");
  const ch = T.slipChoices(find("ข้าว"), "khao", "length");
  check(ch.length === 2 && ch.some((o) => o.right && o.label === "khaaw") && ch.some((o) => !o.right && o.label === "khao"), "ข้าว chips: khaaw vs khao");
  let own = 0;
  for (const it of all.filter((i) => i.tier !== "glyph")) if (T.soundSlip(it, it.thRoman.split(" ·")[0])) own += 1;
  eq(own, 0, "an item's own reading never asks");
  const DAY = 86400000, now = new Date(2026, 10, 17, 12).getTime();
  const key = (t) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  const log = {};
  [0, 1, 3, 4, 5].forEach((n) => { log[key(now - n * DAY)] = { reviews: 1 }; });
  eq(T.computeStreak(log, now, null), 5, "one missed day is a free rest day");
  log[key(now - 7 * DAY)] = { reviews: 1 }; log[key(now - 8 * DAY)] = { reviews: 1 };
  eq(T.computeStreak(log, now, null), 5, "a second miss in the same week ends the streak");
  const vac = {}; [6, 7].forEach((n) => { vac[key(now - n * DAY)] = { reviews: 1 }; });
  eq(T.computeStreak(vac, now, now - 5 * DAY), 2, "vacation days hold the streak");
  check(T.PRACTICE_TOOLS.find((t) => t.id === "talk").level === 8 && T.PRACTICE_TOOLS.find((t) => t.id === "bridge").level === 3, "tools open with their levels");
}

// 0.35: hear-it reviews (B4) and native voice clips (C1).
{
  const word = T.courseItems("th").find((i) => i.tier !== "glyph" && i.th === "ข้าว");
  const glyph = T.courseItems("th").find((i) => i.tier === "glyph");
  const st = (stage, spellN = 0) => ({ stage, fsrs: { read: { last: 0, S: 5 } }, stats: { spell: [0, spellN] } });
  eq(T.hearOrSpell(st(2), word), "spell", "Novice Monk keeps the text on spelling turns");
  eq(T.hearOrSpell(st(3, 0), word), "hear-spell", "Naga Adept words: hear it, pick the spelling");
  eq(T.hearOrSpell(st(3, 1), word), "hear-meaning", "then hear it, pick the meaning");
  eq(T.hearOrSpell(st(4, 1), glyph), "hear-spell", "letters always ask for the spelling");
  eq(T.hearOrSpell(st(4), word, false), "spell", "hear-it off in Settings");
  eq(T.reviewDirection(st(3), word), "hear-spell", "a first spelling turn past Novice Monk is hear-it");
  eq(T.reviewDirection({ stage: 1 }, word), "read", "new items stay on reading");
  const opts = T.hearMeaningOptions(word, T.courseItems("th").filter((i) => i.tier !== "glyph" && i.id !== word.id).slice(0, 8));
  check(opts.length === 4 && opts[0] === word && new Set(opts.map((o) => T.plainMeaning(o.meaning).toLowerCase())).size === 4, "four distinct meanings, the word's own included");
  eq(T.plainMeaning("child (เด็ก)"), "child", "meaning choices hide Thai in brackets");

  eq(T.nativeKey("สวัสดี ครับ!"), "สวัสดีครับ", "native keys drop spaces and non-Thai");
  eq(T.nativeKey("ท\u0E4Dางาน"), "ทำงาน", "sara am written as two marks matches ำ");
  eq(T.nativeKey("น\u0E4D\u0E49\u0E32"), "น้ำ", "with a tone mark between");
  T.applyNativeIndex({ source: "test", clips: { "กิน": [["a.mp3", "s1", "f"], ["b.mp3", "s2", "m"]], "ห้อง น้ำ": [["c.mp3", "s1", "f"]] } }, "v/");
  check(T.nativeInfo.loaded && T.nativeInfo.words === 2 && T.nativeInfo.speakers === 2 && T.nativeInfo.clips === 3, "index counts words, clips and speakers");
  eq([T.nativeClip("กิน").f, T.nativeClip("กิน").f, T.nativeClip("กิน").f], ["v/a.mp3", "v/b.mp3", "v/a.mp3"], "plays rotate speakers");
  eq(T.nativeClip("กิน", "male").f, "v/b.mp3", "a dialogue speaker gets a clip of their gender");
  eq(T.nativeClip("ห้องน้ำ")?.f, "v/c.mp3", "keys ignore spacing");
  eq(T.nativeClip("ข้าว"), null, "no clip, phone voice");
  T.runtimePrefs.nativeVoices = false;
  eq(T.nativeClip("กิน"), null, "native voices off in Settings");
  T.runtimePrefs.nativeVoices = true;
  T.applyNativeIndex({ clips: {} });
}

// 0.36.1: Thai letter cards don't take Lao-only readings.
{
  const cho = T.courseItems("th").find((i) => i.th === "ช" && i.tier === "glyph");
  check(T.isCorrect(cho, "ch") && T.isCorrect(cho, "chaw") && T.isCorrect(cho, "elephant"), "ช takes ch, chaw, elephant");
  check(!T.isCorrect(cho, "s") && !T.isCorrect(cho, "x"), "ช in the Thai course does not take the Lao s or x");
  const so = T.courseItems("th").find((i) => i.th === "ซ" && i.tier === "glyph");
  check(T.isCorrect(so, "s"), "ซ still takes s");
  const xo = T.courseItems("lo").find((i) => i.lo === "ຊ" && i.tier === "glyph");
  check(T.isCorrect(xo, "s") || T.isCorrect(xo, "x"), "Lao ຊ still takes s or x");
  let leaks = 0;
  T.courseItems("th").filter((i) => i.tier === "glyph").forEach((i) => T.thaiLetterOnly(i, i.accept).length !== i.accept.length && (leaks += 1));
  // Pinned, so a new letter card that loses answers is a choice someone made (TST-10).
  eq(leaks, 19, "Thai letter cards with Lao-only answers dropped");
}

// 0.36.2: the Thai course takes only Thai readings, and letters only their own sound.
{
  const th = T.courseItems("th");
  const g = (c) => th.find((i) => i.th === c && i.tier === "glyph");
  const w = (c) => th.find((i) => i.th === c && i.tier !== "glyph");
  check(!T.isCorrect(g("ข"), "k") && T.isCorrect(g("ข"), "kh"), "ข is kh, not k");
  check(!T.isCorrect(g("พ"), "p") && T.isCorrect(g("พ"), "ph"), "พ is ph, not p");
  check(!T.isCorrect(g("ท"), "t") && T.isCorrect(g("ท"), "th"), "ท is th, not t");
  check(!T.isCorrect(g("จ"), "ch") && T.isCorrect(g("จ"), "j"), "จ is j, not the ch of ช");
  check(T.isCorrect(g("ฑ"), "d"), "ฑ keeps its d reading");
  check(!T.readingMatch(w("พูด"), "wao") && !T.isCorrect(w("พูด"), "wao"), "พูด does not take the Lao word wao");
  check(!T.readingMatch(w("ทำ"), "het"), "ทำ does not take the Lao het");
  check(T.readingMatch(w("จบ"), "chop") && T.readingMatch(w("ข้าว"), "khaaw"), "loose Thai spellings still pass");
  const xo = T.courseItems("lo").find((i) => i.lo === "ເວົ້າ");
  if (xo) check(T.readingMatch(xo, "wao"), "the Lao course still takes wao");
}

// 0.37.0 C3: readable examples and their fill-the-gap cards.
{
  const th = T.courseItems("th");
  const w = (c) => th.find((i) => i.th === c && i.tier !== "glyph");
  const words = th.filter((i) => i.tier !== "glyph");
  const none = words.filter((i) => !T.examplesFor(i, "th").length).map((i) => i.th);
  check(none.length <= 3, `almost every Thai word has an example line (missing: ${none.join(" ")})`);
  const kin = T.examplesFor(w("กิน"), "th", () => 0);
  check(kin.length === 3 && kin.every((e) => e.words.some((x) => x.w === "กิน")), "กิน gets three lines that use it");
  check(new Set(kin.map((e) => e.use)).size === 3, "the three lines show กิน next to different words");
  check(kin.some((e) => !e.readable) && T.examplesFor(w("กิน"), "th", () => 1).every((e) => e.readable), "a line is readable once its other words are started");
  const readFirst = T.examplesFor(w("ไป"), "th", (id) => (id === w("ฉัน").id ? 1 : 0));
  check(readFirst.length > 0, "ไป has example lines");
  const lo = T.courseItems("lo").filter((i) => i.tier !== "glyph");
  // Since 0.54 Lao examples are hand-written lines and stories only (X9), so fewer words have one.
  check(lo.filter((i) => T.examplesFor(i, "lo").length).length >= lo.length * 0.35, "a third of Lao words have a hand-written Lao example line");
  check(T.examplePool("lo").every((e) => e.words.every((x) => !/[ก-๛]/.test(x.w))), "Lao lines hold no Thai letters");
  check(T.SENTENCE_GAPS.length === 0, "every garden line parses into course words");
  const none2 = T.sentenceCards({ mode: "th", course: th, stageOf: () => 2 }).filter((c) => c.id.startsWith("gy-"));
  check(none2.length === 0, "no example gap cards before Naga Adept");
  const cards = T.sentenceCards({ mode: "th", course: th, stageOf: () => 3 });
  const gy = cards.filter((c) => c.id.startsWith("gy-"));
  check(gy.length > 50 && gy.every((c) => c.words.includes(c.gap)), "Naga Adept words get fill-the-gap lines with the word as the gap");
  check(new Set(cards.map((c) => c.id)).size === cards.length, "sentence card ids are unique");
  check(T.textKey("ฉัน กิน") === T.textKey("ฉันกิน"), "text keys ignore spaces");
}

// 0.37.0 C4: Thai patterns deck.
{
  check(T.PATTERNS.length >= 40, `about forty patterns (${T.PATTERNS.length})`);
  check(new Set(T.PATTERNS.map((p) => p.id)).size === T.PATTERNS.length, "pattern ids are unique");
  T.PATTERNS.forEach((p) => {
    check(p.ex.length >= 3 && p.ex.length <= 4 && p.name && p.note, `pattern ${p.id} has a name, a note and three or four examples`);
    p.ex.forEach((e) => check(e.gap && e.words.includes(e.gap) && e.en && !/[\[\]]/.test(e.text), `pattern ${p.id}: "${e.text}" has its gap`));
  });
  const q = T.patternQuestion(T.patternCards()[0], 1, () => 0.3);
  check(q.opts.length === 4 && q.opts.includes(q.answer) && new Set(q.opts).size === 4 && q.prompt.includes("＿＿"), "a pattern question has four different choices and a blank");
  T.patternCards().forEach((c) => [0, 1, 2].forEach((r) => {
    const qq = T.patternQuestion(c, r);
    check(qq.opts.filter((o) => o === qq.answer).length === 1 && qq.opts.filter((o) => o !== qq.answer).every((o) => !qq.words.includes(o)), `${c.id}: no choice also fits by appearing in the line`);
  }));
  check(T.patternCards(() => 0).every((c) => !c.ready), "patterns are closed before the Little words bed");
  const grammar = new Set(T.GARDEN_ITEMS.filter((i) => i.garden === "grammar").map((i) => i.id));
  const all2 = T.patternCards((id) => 2);
  check(all2.every((c) => c.ready), "every pattern opens once its words are learned");
  const s = T.patternSession(all2, {}, Date.now(), false);
  check(s.fresh.length === T.PATTERN_NEW_PER_DAY && s.due.length === 0, "three new patterns a day");
  // GRM-3: the Little words bed alone opens nothing; with the first ten levels' words too, some patterns open.
  const onlyGrammar = T.patternCards((id) => (grammar.has(id) ? 2 : 0));
  check(onlyGrammar.every((c) => !c.ready), "the Little words bed alone doesn't open a pattern whose lines use words you haven't met");
  const early = new Set(T.courseItems("th").filter((i) => i.level <= 10).map((i) => i.id));
  const withEarly = T.patternCards((id) => (grammar.has(id) || early.has(id) ? 2 : 0));
  check(withEarly.some((c) => c.ready) && withEarly.some((c) => !c.ready), `the Little words bed and Levels 1–10 open some patterns (${withEarly.filter((c) => c.ready).length}), not all`);
  // 0.52 (GRM-1, GRM-2, THC-8): the header doesn't give the answer, choices come from the same family,
  // and a word that is also right (ไหม for หรือเปล่า, เป็น for คือ) is never offered as wrong.
  T.PATTERNS.forEach((p) => check(p.label && !/[ก-๛]/.test(p.label) && p.family, `pattern ${p.id} has a Thai-free label and a family`));
  let seed2 = 11; const rnd2 = () => ((seed2 = (seed2 * 16807) % 2147483647) / 2147483647);
  T.patternCards().forEach((c) => {
    let kin = 0;
    for (let r = 0; r < 30; r += 1) {
      const qq = T.patternQuestion(c, r, rnd2);
      check(!qq.label.includes(qq.answer), `${c.id}: the header doesn't name ${qq.answer}`);
      const also = T.PATTERN_ALSO_OK[qq.answer] || [];
      check(!qq.opts.some((o) => also.includes(o)), `${c.id}: ${also.join(" ")} is never a wrong choice for ${qq.answer}`);
      const fam = new Set(T.PATTERNS.filter((x) => x.family === c.pattern.family && x.id !== c.pattern.id).flatMap((x) => x.ex.map((e) => e.gap)));
      if (qq.opts.some((o) => o !== qq.answer && fam.has(o))) kin += 1;
      check(qq.opts.length === 4 && new Set(qq.opts).size === 4, `${c.id}: four different choices`);
    }
    check(kin >= 20, `${c.id}: most questions offer a same-family contrast (${kin}/30)`);
  });
}

// 0.39.0: the shipped voice pack: every clip exists, LOTUS clips come first.
{
  const { existsSync } = await import("node:fs");
  const idx = JSON.parse(readFileSync(join(root, "voices/th/index.json"), "utf8"));
  const lists = Object.values(idx.clips);
  const files = lists.flat().map((c) => c[0]);
  check(files.every((f) => existsSync(join(root, "voices/th", f))), "every clip in the voice index exists");
  check(new Set(files).size === files.length, "no clip is listed twice");
  check(lists.every((l) => { const k = l.findIndex((c) => !c[1].startsWith("L")); return k === -1 || l.slice(k).every((c) => !c[1].startsWith("L")); }), "LOTUS clips come before Common Voice clips");
  check(lists.filter((l) => l[0][1].startsWith("L")).length >= 250 && /LOTUS/.test(idx.source), "about 260 words have LOTUS clips and the source credits LOTUS");
  check(lists.every((l) => new Set(l.map((c) => c[1])).size === l.length), "one clip per speaker per word");
}

// 0.40.0: letter pictures for all 44 Thai consonants.
{
  const cons = [..."กขฃคฅฆงจฉชซฌญฎฏฐฑฒณดตถทธนบปผฝพฟภมยรลวศษสหฬอฮ"];
  check(cons.every((c) => T.LETTER_PICS[c]) && Object.keys(T.LETTER_PICS).length === 44, "every Thai consonant has a picture");
  Object.entries(T.LETTER_PICS).forEach(([c, p]) => {
    check(p.word && p.en && p.d.startsWith("M") && p.art.length >= 2 && p.vb.length === 3 && p.vb[2] >= 960, `${c}: picture has a word, outline, strokes and a square frame`);
    check(p.art.every(([k, a]) => (k === "path" && /^M/.test(a)) || (k === "circle" && a.length === 3) || (k === "ellipse" && a.length === 4)), `${c}: picture strokes are well formed`);
  });
  const ko = T.CURRICULUM ? Object.values(T.CURRICULUM).flat().find?.((i) => i?.th === "ก" && i.tier === "glyph") : null;
  const item = ko || { tier: "glyph", th: "ก" };
  check(T.letterPicFor(item, "th")?.word === "ไก่" && T.letterPicFor(item, "dual") && !T.letterPicFor(item, "lo"), "ก shows the chicken in Thai and dual mode, not in Lao-only mode");
  check(!T.letterPicFor({ tier: "word", th: "ไก่" }, "th"), "words get no letter picture");
}

// 0.41.0: vowel and tone-mark cards (R1) and script first (R5).
{
  const signs = T.CURRICULUM.filter((i) => i.sign);
  check(signs.length === 31, `31 sign cards, found ${signs.length}`);
  check(new Set(T.CURRICULUM.map((i) => i.id)).size === T.CURRICULUM.length, "course ids stay unique");
  for (const mode of ["th", "lo"]) {
    const course = T.courseItems(mode);
    const field = mode;
    const signLevel = {};
    course.filter((i) => i.tier === "glyph").forEach((i) => [...T.glyphUnits(i, field)].forEach((c) => { signLevel[c] = Math.min(signLevel[c] ?? 99, i.level); }));
    // No core word waits on a vowel or mark card from a later level (consonants already overlap levels on purpose).
    const signChars = new Set(course.filter((i) => i.sign).flatMap((i) => T.glyphUnits(i, field)));
    course.filter((i) => i.tier !== "glyph" && !i.garden).forEach((i) => {
      const late = [...(i[field] || "")].filter((c) => signChars.has(c) && signLevel[c] > i.level);
      check(!late.length, `${mode} ${i.id} ${i[field]} waits on ${late.join(" ")} from a later level`);
    });
  }
  const lo = T.courseItems("lo");
  check(!lo.some((i) => i.id === "mk-karan" || i.id === "mk-taikhu"), "Thai-only signs have no Lao card");
  check(lo.find((i) => i.id === "vw-ee").level === 2 && T.courseItems("th").find((i) => i.id === "vw-ee").level === 4, "loLevel moves ເ◌ earlier in the Lao course only");
  const aa = signs.find((i) => i.id === "vw-aa");
  check(T.isCorrect(aa, "aa") && T.isCorrect(aa, "sara aa") && !T.isCorrect(aa, "ii"), "◌า takes aa, not ii");
  check(T.secondPrompt(aa) === "length" && T.secondPrompt(signs.find((i) => i.id === "mk-ek")) === "tone" && T.secondPrompt(signs.find((i) => i.id === "mk-karan")) === null, "vowels ask long or short, marks ask the tone");
  check(T.secondPrompt(lo.find((i) => i.id === "mk-ek")) === null, "Lao tone-mark cards skip the Thai tone question");
  signs.filter((i) => i.mark).forEach((i) => check(T.computeTone({ cls: "mid", live: true, long: true, mark: i.mark }).tone === i.tone[0], `${i.id} tone matches the engine on a Middle letter`));
  const ko = T.CURRICULUM.find((i) => i.th === "อ" && i.tier === "glyph");
  check(T.isCorrect(ko, "o"), "the consonant อ still takes o after the vowel cards");
  const wordWait = T.unlockChain({}, "th").waiting(T.CURRICULUM.find((i) => i.id === "s-kaa"));
  check(wordWait.includes("า"), "กา waits for the ◌า card");
  const ex = T.signExample(signs.find((i) => i.id === "vw-uea"), "th");
  check(ex && ex.th.includes("ือ"), "เ◌ือ finds an example word");
  // Script first
  const order = T.scriptOrder("th");
  check(order.length === T.courseItems("th").filter((i) => i.tier === "glyph" && !i.garden).length, "script order covers every letter card");
  check(order.slice(0, 12).some((i) => i.th === "◌า") && order.slice(0, 12).some((i) => i.th === "น"), "most-used letters come first");
  // ฬ comes in the last quarter (นาฬิกา, 0.60, made it a little less rare).
  check(order.indexOf(order.find((i) => i.th === "ฬ")) > order.length * 0.75, "rare letters come last");
  const first = T.scriptFirstLessons({}, "th");
  check(first.length === T.SCRIPT_WAVE, "a fresh start gets one wave");
  const young = Object.fromEntries(first.map((i) => [i.id, { stage: 1, ladder: 1 }]));
  check(T.scriptFirstLessons(young, "th").length === 0, "no new letters while the wave is young");
  const grown = Object.fromEntries(first.map((i, n) => [i.id, { stage: 1, ladder: n < 3 ? 2 : 1 }]));
  const next = T.scriptFirstLessons(grown, "th");
  check(next.length === 3 && next.every((i) => !grown[i.id]), "letters past their 8-hour review make room for new ones");
}

// 0.42.0: Sound it out (R2) and Tone in three taps (R4).
{
  const none = T.decodeKit({}, false);
  check(!none.ready, "Sound it out stays locked with no letters");
  const kit = T.decodeKit({}, true);
  check(kit.ready && kit.cons.length >= 40 && kit.vowels.length >= 20 && kit.marks.length === 4, "sandbox opens every letter, vowel and mark");
  eq(T.composeSyllable("เ◌ือ", "ส", "่", "น"), "เสื่อน", "a mark goes after an above vowel");
  eq(T.composeSyllable("◌า", "ก", "้", "ง"), "ก้าง", "a mark goes on the consonant before า");
  eq(T.composeSyllable("เ◌", "ห" + "ม", "", ""), "เหม", "ห นำ onsets compose");
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const round = T.decodeRound(kit, 200, rnd);
  check(round.length >= 150, `made a long round (${round.length})`);
  round.forEach((it) => {
    check(T.TONES[it.tone], `${it.text}: has a tone`);
    check(T.readThai(it.text).length === 1, `${it.text}: reads as one syllable`);
    const opts = T.decodeOptions(it.roman, rnd);
    check(opts.includes(T.plainRoman(it.roman)) && new Set(opts).size === opts.length && opts.length >= 2, `${it.text}: options hold the right reading once`);
    if (it.parse?.mark && ["tri", "jat"].includes(it.parse.mark)) check(it.parse.cls === "mid", `${it.text}: mai tri and jattawa only on Middle letters`);
    check(!T.TH_EXCEPTIONS[it.text] && !T.TH_SHORTENED[it.text], `${it.text}: not a syllable said against its spelling`);
    check(opts.length >= 3, `${it.text} (${it.roman}): at least three reading choices (${opts.join(" ")})`);
  });
  check(round.some((i) => !i.real) && round.some((i) => i.real), "rounds mix real and made-up syllables");
  // Only letters you have met.
  const srs = { "g-ko": { stage: 1 }, "g-do": { stage: 1 }, "g-to": { stage: 1 }, "g-bo": { stage: 1 }, "vw-aa": { stage: 1 }, "vw-ii": { stage: 1 } };
  const small = T.decodeKit(srs, false);
  check(small.ready, "four consonants and two vowels open the drill");
  const allowed = new Set([..."กดตบาี"]);
  T.decodeRound(small, 30, rnd).forEach((it) => check([...it.text].every((c) => allowed.has(c)), `${it.text}: only met letters`));
  // Tone help fades and comes back.
  let st = {};
  for (let i = 0; i < 8; i += 1) st = T.decodeLevel(st, true);
  check(st.level === 1, "eight right drops a tone step");
  st = T.decodeLevel(T.decodeLevel(st, false), false);
  check(st.level === 0, "two misses bring the step back");
  const plan = T.planToday({ srs: {}, reviewCount: 0, lessonQueue: [], leeches: [], log: {}, dailyMinutes: 20, decode: true });
  check(plan.planned.some((s) => s.id === "decode" && s.tool === "decode"), "Today plan has a Sound it out step");
}

// 0.43.0: one-minute sprints (R3, R7).
{
  let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const all = T.sprintDecks({}, true, rnd);
  eq(all.map((d) => d.id), ["letters", "vowels", "marks", "syllables", "words", "meanings", "signs", "numbers", "loans"], "five decks in ladder order, Meanings (0.89), then the three real-world decks (0.75)");
  check(all.every((d) => d.ready && d.items.length >= 4), "sandbox fills every deck");
  check(T.sprintOpen(all, {}, true).size === all.length, "sandbox opens every deck");
  const none = T.sprintDecks({}, false, rnd);
  check(!none[0].ready, "no letters, no sprint");
  // Ladder: deck 2 opens after two fluent days on deck 1.
  const srs = {}; T.CURRICULUM.filter((i) => i.level <= 2).forEach((i) => { srs[i.id] = { stage: 1 }; });
  const decks = T.sprintDecks(srs, false, rnd);
  check(decks[0].ready && decks[1].ready, "levels 1-2 give letters and vowels");
  check(!T.sprintOpen(decks, {}, false).has("vowels"), "vowels wait for fluent letters");
  check(T.sprintOpen(decks, { fluent: { letters: ["2026-11-01", "2026-11-02"] } }, false).has("vowels"), "two fluent days open vowels");
  // Options: four, one right, distinct labels; hear mode offers letters.
  for (const d of all) {
    for (let i = 0; i < 20; i += 1) {
      const it = T.sprintPick(d.items, {}, null, rnd);
      for (const mode of ["see", "hear"]) {
        const o = T.sprintOptions(d, it, mode, rnd);
        check(o.filter((x) => x.right).length >= 1 && new Set(o.map((x) => x.label)).size === o.length && o.length >= 4, `${d.id} ${mode} ${it.text}: options ok`);
      }
    }
  }
  // Slow items come up more.
  const letters = all[0].items;
  const slow = letters[3].key;
  const speed = Object.fromEntries(letters.map((x) => [x.key, { ms: 600, n: 3 }]));
  speed[slow] = { ms: 3000, n: 3, miss: true };
  let hits = 0; for (let i = 0; i < 2000; i += 1) if (T.sprintPick(letters, speed, null, rnd).key === slow) hits += 1;
  check(hits > (2000 / letters.length) * 3, `a slow, missed letter comes up more (${hits} of 2000)`);
  // Recording: best, ghost, fluent days.
  let st = T.sprintRecord({}, { deck: "letters", mode: "see", score: 42, misses: 1, times: [1, 2], speed: { a: { ms: 800 } }, day: "2026-11-20", target: 40 });
  check(st.best["letters:see"] === 42 && st.ghost["letters:see"].length === 2 && st.fluent.letters.includes("2026-11-20"), "a fluent run is recorded");
  st = T.sprintRecord(st, { deck: "letters", mode: "see", score: 45, misses: 5, times: [1], speed: {}, day: "2026-11-21", target: 40 });
  check(st.fluent.letters.length === 1 && st.best["letters:see"] === 45, "too many misses is not fluent, but still a best");
  st = T.sprintRecord(st, { deck: "letters", mode: "say", score: 60, misses: 0, times: [], speed: {}, day: "2026-11-22", target: 40 });
  check(st.fluent.letters.length === 1, "say-it runs don't count as fluent days");
  const plan = T.planToday({ srs: {}, reviewCount: 0, lessonQueue: [], leeches: [], log: {}, dailyMinutes: 20, sprint: true });
  check(plan.planned.some((s) => s.id === "sprint" && s.tool === "sprint"), "Today plan has a sprint step");
}

// 0.44.0: script passport (R6).
{
  let seed = 5; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (const test of T.PASSPORT_TESTS) {
    check(T.passportReady(test.id, {}, true) && !T.passportReady(test.id, {}, false), `${test.id}: open in sandbox, closed with no letters`);
    const qs = T.passportQuestions(test.id, {}, true, rnd);
    check(qs.length === 20, `${test.id}: 20 questions (${qs.length})`);
    qs.forEach((q) => q.steps.forEach((st) => check(st.options.filter((o) => o.right).length >= 1 && new Set(st.options.map((o) => o.label)).size === st.options.length, `${test.id} ${q.text}: one right option, distinct labels`)));
  }
  const ans = (n, ok, ms) => Array.from({ length: n }, (_, i) => ({ ok: i < ok, ms }));
  eq(T.passportStamp("consonants", ans(20, 19, 1500)).stamp, "gold", "95% and fast is gold");
  eq(T.passportStamp("consonants", ans(20, 19, 5000)).stamp, "silver", "95% and slow is silver");
  eq(T.passportStamp("consonants", ans(20, 17, 1000)).stamp, null, "85% is no stamp");
  let st = T.passportRecord({}, "vowels", T.passportStamp("vowels", ans(20, 20, 1000)), "2026-11-20");
  st = T.passportRecord(st, "vowels", T.passportStamp("vowels", ans(20, 10, 1000)), "2026-11-21");
  check(st.vowels.stamp === "gold" && st.vowels.tries === 2 && st.vowels.last.right === 10, "a worse retake keeps the best stamp");
}

// Speech engine reliability (0.44.2): dropped utterances, lost end events, stalled clips, Read aloud waiting.
{
  const log = [];
  let fault = "ok";
  let speaks = 0;
  const synth = {
    speaking: false, pending: false, paused: false,
    cancels: 0,
    cancel() { this.cancels += 1; this.queued = null; const u = this.cur; this.cur = null; this.speaking = false; if (u && !u.done) { u.done = true; u.onerror?.({ error: "interrupted" }); } },
    resume() { this.paused = false; },
    speak(u) {
      speaks += 1;
      if (fault === "dropFirst" && speaks === 1) { log.push(`drop:${u.text}`); return; }
      // Chrome after a lost end event: the queue stays busy, so a new utterance waits behind the ghost.
      if (fault === "ghost" && this.cur) { this.queued = u; log.push(`queued:${u.text}`); return; }
      if (fault === "ghost" && speaks === 1) { this.cur = u; this.speaking = true; setTimeout(() => { log.push(`start:${u.text}`); u.onstart?.(); }, 5); return; }
      if (fault === "interruptFirst" && speaks === 1) { setTimeout(() => { log.push(`interrupted:${u.text}`); u.onerror?.({ error: "interrupted" }); }, 5); return; }
      this.cur = u; this.speaking = true;
      setTimeout(() => { if (this.cur !== u) return; log.push(`start:${u.text}`); u.onstart?.(); }, 5);
      if (fault === "noEnd") { setTimeout(() => { if (this.cur === u) { this.speaking = false; this.cur = null; } }, 30); return; }
      setTimeout(() => { if (this.cur !== u || u.done) return; u.done = true; this.cur = null; this.speaking = false; log.push(`end:${u.text}`); u.onend?.(); }, 25);
    },
    getVoices: () => [], addEventListener() {},
  };
  let audioFault = "ok";
  class FakeAudio {
    constructor(url) { this.url = url; this.duration = 0.02; }
    play() {
      if (audioFault === "stall") { log.push(`stall:${this.url}`); return Promise.resolve(); }
      setTimeout(() => { if (this.paused) return; log.push(`clip:${this.url}`); this.onplaying?.(); setTimeout(() => !this.paused && this.onended?.(), 20); }, 5);
      return Promise.resolve();
    }
    pause() { this.paused = true; }
  }
  globalThis.window = { speechSynthesis: synth };
  globalThis.SpeechSynthesisUtterance = class { constructor(t) { this.text = t; } };
  globalThis.Audio = FakeAudio;
  const a = new T.SuvarnaMobileAudioEngine();

  eq(await a.speakSequence([{ th: "กา" }, { th: "ขา" }], 10), true, "a two-part sequence is heard to the end");
  check(log.join() === "start:กา,end:กา,start:ขา,end:ขา", `both parts play in order (${log.join()})`);

  log.length = 0; fault = "dropFirst"; speaks = 0;
  eq(await a.speakHumanVoice("มา"), true, "a dropped utterance is retried");
  check(log.join() === "drop:มา,start:มา,end:มา", `the retry is heard (${log.join()})`);

  log.length = 0; fault = "noEnd";
  eq(await a.speakSequence([{ th: "นา" }, { th: "ตา" }], 10), true, "a lost end event doesn't hang the sequence");
  check(log.join() === "start:นา,start:ตา", `the second part still plays (${log.join()})`);

  log.length = 0; fault = "ok";
  const first = a.speakHumanVoice("ปา");
  await new Promise((r) => setTimeout(r, 10));
  const second = a.speakHumanVoice("ดา");
  eq(await first, false, "a sound cut off by another resolves false");
  eq(await second, true, "the new sound plays");

  // 0.48 (X10, TTS-1): a ghost utterance that never ends is cleared at the cap, so the next part plays.
  log.length = 0; fault = "ghost"; speaks = 0;
  const t0 = Date.now();
  eq(await a.speakSequence([{ th: "ปา" }, { th: "ป้า" }], 10), true, "a ghost end event doesn't swallow the second part");
  check(log.join() === "start:ปา,start:ป้า,end:ป้า", `the engine is cleared before the second part (${log.join()})`);
  check(Date.now() - t0 < 4000, `and it doesn't wait long (${Date.now() - t0} ms)`);
  // TTS-2: an utterance interrupted before it starts is tried once more; a failed part isn't "heard".
  log.length = 0; fault = "interruptFirst"; speaks = 0;
  eq(await a.speakHumanVoice("มา"), true, "an interrupted utterance is retried");
  check(log.join() === "interrupted:มา,start:มา,end:มา", `the retry is heard (${log.join()})`);
  log.length = 0; fault = "ok";
  eq(await a.speakSequence([{ th: "" }, { th: "ขา" }], 10), false, "a sequence with a part that can't be spoken isn't heard");
  synth.cancels = 0;
  a.cancelSpeech();
  eq(synth.cancels, 0, "stopping an idle engine doesn't call cancel(), which drops the next utterance on Android");
  // TTS-7: stopAll ends what is playing.
  const playing = a.speakHumanVoice("กา");
  await new Promise((r) => setTimeout(r, 60));
  a.stopAll();
  eq(await playing, false, "stopAll cuts the sound off");

  T.applyNativeIndex({ clips: { "กิน": [["kin.mp3", "s1", "f"]] } }, "v/");
  log.length = 0; audioFault = "ok";
  eq(await a.speakHumanVoice("กิน"), true, "a native clip plays");
  check(log.join() === "clip:v/kin.mp3", `the clip, not the speech voice, is used (${log.join()})`);
  log.length = 0; audioFault = "stall";
  eq(await a.speakHumanVoice("กิน"), true, "a stalled clip gives way");
  check(log.join() === "stall:v/kin.mp3,start:กิน,end:กิน", `the speech voice reads it instead (${log.join()})`);
  log.length = 0; audioFault = "ok";
  eq(await a.speakHumanVoice("กิน", undefined, { synth: true }), true, "synth-only speech plays");
  check(log.join() === "start:กิน,end:กิน", `synth: true skips the native clip (${log.join()})`);
  T.applyNativeIndex({ clips: {} });

  a.muted = true;
  eq(await a.speakHumanVoice("กา"), false, "muted resolves at once");
  delete globalThis.window; delete globalThis.SpeechSynthesisUtterance; delete globalThis.Audio;
}

// Daily plan budget (0.44.2): filled by priority, so a 12-minute day keeps the Ear set.
{
  const lq = Array.from({ length: 10 }, (_, i) => ({ id: "x" + i }));
  const plan = (mins, rc) => T.planToday({ srs: {}, reviewCount: rc, lessonQueue: lq, leeches: [{ th: "ก" }], log: {}, dailyMinutes: mins, decode: true, sprint: true });
  const ids = (p) => p.planned.map((st) => st.id);
  const p12 = plan(12, 15);
  check(ids(p12).includes("ear"), `12 min with 15 reviews keeps the Ear set (${ids(p12)})`);
  check(p12.total <= 12, "and stays inside 12 minutes");
  // The day in one line on Today (0.88): what is first, what is next, and how much is left.
  const st = (id, label, more = {}) => ({ id, label, ...more });
  eq(T.planLine([st("reviews", "11 reviews"), st("sprint", "One-minute sprint"), st("ear", "Ear set"), st("lessons", "5 new items", { short: "5 new" })]), "11 reviews first, then the one-minute sprint and 2 more steps.", "the plan in one line");
  eq(T.planLine([st("reviews", "Reviews", { done: true }), st("lessons", "5 new items", { short: "5 new", disabled: true }), st("mixups", "Mix-ups"), st("ear", "Ear set")]), "Mix-ups first, then the ear set.", "done and paused steps are left out");
  eq(T.planLine([st("reviews", "Reviews", { done: true }), st("ear", "Ear set")]), "Only the ear set left.", "one step to go");
  eq(T.planLine([st("reviews", "Reviews", { done: true }), st("ear", "Ear set", { done: true })]), "All 2 steps are done.", "a finished day");
  eq([T.learnedShare(undefined), T.learnedShare({ stage: 1, ladder: 0 }), T.learnedShare({ stage: 1, ladder: 3 }), T.learnedShare({ stage: 4 })], [0, 0.2, 0.8, 1], "a card's bar is full once it is learned");
  eq([T.streakText(35, 0, 5), T.streakText(1, 0, 5), T.streakText(0, 2, 5)], ["35 days in a row", "1 day in a row", "2 of 5 full days this week"], "the line under the day's name");
  eq(T.recoverySummary({}, 0, String), null, "nothing about recovery before the first one");
  eq(T.recoverySummary({ a: { done: true, delayedSeen: 3, delayedRight: 2 }, b: { due: 9 } }, 0, (t) => `${t} h`), "Recall recovery: 1 recovered · 2 of 3 later checks right · next check in 9 h", "recovery in one line on Me");
  eq(ids(plan(20, 15)), ["reviews", "sprint", "lessons", "leech", "decode", "ear"], "20 min fits everything in screen order, the sprint straight after reviews");
  const paused = plan(12, 40);
  check(ids(paused).includes("lessons") && paused.total <= 12, "paused lessons are shown but don't use up the day");
  // X2: once the session opens, the day's steps stay put while misses come back (IA-1).
  const morning = T.planToday({ srs: {}, reviewCount: 0, lessonQueue: lq, leeches: [], log: {}, dailyMinutes: 12, decode: true, sprint: true });
  const pin = T.planPinFor(morning, "th", 12);
  const later = T.planToday({ srs: {}, reviewCount: 11, lessonQueue: lq, leeches: [], log: {}, dailyMinutes: 12, decode: true, sprint: true, pinned: pin });
  eq(ids(later), ids(morning), "11 missed cards coming back don't push a step out of a pinned plan");
  eq(later.planned[0].label, "11 reviews", "the reviews step still shows the new count");
  const unpinned = T.planToday({ srs: {}, reviewCount: 11, lessonQueue: lq, leeches: [], log: {}, dailyMinutes: 12, decode: true, sprint: true });
  check(ids(unpinned).length < ids(morning).length, "without the pin the same change would drop a step (the old behaviour)");
  const withTrial = T.planToday({ srs: {}, reviewCount: 0, lessonQueue: lq, leeches: [], log: {}, dailyMinutes: 12, decode: true, sprint: true, pinned: pin, trial: { label: "Guardian Trial · Level 1", onClick() {} } });
  eq(ids(withTrial)[1], "trial", "a trial that becomes ready still joins, straight after reviews");
  const today = T.todayKey();
  const leechPin = T.planPinFor(T.planToday({ srs: {}, reviewCount: 0, lessonQueue: [], leeches: [{ th: "ก" }], log: {}, dailyMinutes: 20 }), "th", 20);
  const cleared = T.planToday({ srs: {}, reviewCount: 0, lessonQueue: [], leeches: [], log: { [today]: { drills: 1, leech: 1 } }, dailyMinutes: 20, pinned: leechPin });
  check(cleared.planned.find((st) => st.id === "leech")?.done, "a leech step whose leeches were cleared today stays, ticked");
  // BUGR-5: only the leech drill ticks the leech step.
  const sprinted = T.planToday({ srs: {}, reviewCount: 0, lessonQueue: [], leeches: [{ th: "ก" }], log: { [today]: { sprint: 1, drills: 1 } }, dailyMinutes: 20 });
  check(!sprinted.planned.find((st) => st.id === "leech").done, "a sprint doesn't tick the leech step");
  // ONB-8: after today's lessons the step keeps their number.
  const learned = T.planToday({ srs: {}, reviewCount: 0, lessonQueue: lq.slice(0, 2), leeches: [], log: { [today]: { lessons: 5 } }, dailyMinutes: 20 });
  const ls = learned.planned.find((st) => st.id === "lessons");
  check(ls.done && ls.label === "5 new items", `the lessons step says what was learned (got ${ls.label})`);
}

// S3–S6 (0.55): stages that mean something, a workload guard that works, catch-up, every deck in the day.
{
  const H = 3600e3, DAY = 24 * H, now = new Date(2026, 10, 29, 12).getTime();
  // S3: Novice Monk under 21 days, Naga Adept 21–60, Temple Guardian 60–180, retired at 180.
  eq([1, 20.9, 21, 59.9, 60, 179, 180].map(T.stageFromStability), [2, 2, 3, 3, 4, 4, 5], "stages follow 21 / 60 / 180 days of memory");
  const early = { stage: 4, grad: true, ladder: null, next: now, fsrs: { read: { S: 50, D: 5, last: now - DAY, lapses: 0 } } };
  const early2 = T.scheduleItem(early, { read: 3 }, now, { ladder: true });
  check(early2.fsrs.read.S < 60 && early2.stage === 4, `a right answer never lowers a stage (S ${early2.fsrs.read.S.toFixed(0)}, stage ${early2.stage})`);
  check(T.scheduleItem(early, { read: 1 }, now, { ladder: true }).stage === 1, "a miss still can");
  {
    // A perfect learner from the lesson: retired after about seven right answers over six months.
    let it = { stage: 1, ladder: 0, next: now + 4 * H, learnedAt: now }, t = now + 4 * H, answers = 0;
    while (it.stage < 5 && answers < 30) { it = T.scheduleItem(it, { read: 3, second: 3 }, t, { ladder: true }); answers += 1; if (it.stage < 5) t = it.next; }
    const days = (t - now) / DAY;
    check(it.stage === 5 && days >= 150 && days <= 240 && answers >= 6 && answers <= 9, `retired after ${answers} right answers over ${days.toFixed(0)} days`);
  }
  // S4: the review budget and the lesson guard.
  eq([T.reviewBudget(12), T.reviewBudget(5), T.reviewBudget(20)], [45, 19, 75], "12 minutes hold 45 reviews, 5 hold 19, 20 hold 75");
  eq(T.mainReviews({ reviews: 30, lines: 10 }), 20, "sentence and pattern cards are not course reviews");
  const k = (n) => T.todayKey(T.calendarDay(now, -n));
  const week = (d) => Object.fromEntries([1, 2, 3, 4, 5, 6, 7].map((n) => [k(n), { ...d }]));
  eq(T.weekAccuracy({ [k(0)]: { reviews: 30, reviewsRight: 20, lines: 10, linesRight: 0 } }, now), 1, "the week's accuracy counts course reviews only (INS-4)");
  eq(T.reviewLoad(week({ reviews: 50 }), now), 50, "load is the average over last week's study days");
  eq(T.reviewLoad({ [k(1)]: { reviews: 90 }, [k(2)]: { reviews: 90 } }, now), null, "under three study days there is no load yet");
  eq(T.reviewLoad(week({ reviews: 70, lines: 40 }), now), 30, "whole-line cards don't count toward the load");
  const guard = (log) => T.lessonGuard({ reviewCount: 0, log, dailyMinutes: 12, now });
  check(guard(week({ reviews: 50, reviewsRight: 50 })).paused && /reviews a day lately/.test(guard(week({ reviews: 50, reviewsRight: 50 })).note), "a week of 50 reviews a day pauses lessons on 12 minutes");
  eq(guard(week({ reviews: 40, reviewsRight: 40 })).batch, 3, "near the line the batch shrinks (40 a day: 3 new)");
  eq(guard(week({ reviews: 20, reviewsRight: 20 })).batch, 5, "well under the line it's the full 5");
  check(!guard(week({ reviews: 90, reviewsRight: 90, lines: 60, linesRight: 60 })).paused, "sentence cards can't pause lessons");
  // S5: catch-up after a break.
  const lq = Array.from({ length: 10 }, (_, i) => ({ id: "x" + i }));
  const today = T.todayKey();
  const plan = (rc, extra = {}) => T.planToday({ srs: {}, reviewCount: rc, lessonQueue: lq, leeches: [], log: {}, dailyMinutes: 12, ...extra });
  const big = plan(121);
  const rv = big.planned[0];
  check(big.catchUp && rv.label === "Catch-up: 45 of 121" && /about 3 days to clear/i.test(rv.note), `121 due on 12 minutes: catch up 45 (${rv.label} · ${rv.note})`);
  check(big.planned.some((st) => st.id === "ear") && big.total <= 12, `catch-up leaves room for the Ear set (${big.planned.map((s) => s.id)}, ${big.total} min)`);
  check(big.lessonsPaused && big.planned.find((st) => st.id === "lessons")?.note === "Paused while you catch up", "lessons wait while catching up");
  const half = T.planToday({ srs: {}, reviewCount: 100, lessonQueue: lq, leeches: [], log: { [today]: { reviews: 50, lines: 20 } }, dailyMinutes: 12 });
  eq(half.planned[0].label, "Catch-up: 15 of 100", "sentence cards done today don't use up the catch-up");
  const done = T.planToday({ srs: {}, reviewCount: 76, lessonQueue: lq, leeches: [], log: { [today]: { reviews: 45 } }, dailyMinutes: 12, comeback: true });
  check(done.planned[0].done && done.planned[0].label === "Catch-up done for today" && !done.planned[0].disabled, "45 done: the step is ticked, and more stay open");
  check(!plan(60).catchUp && plan(60, { comeback: true }).catchUp, "60 due is a normal day, unless a comeback is still under way");
  const srs = {
    a: { stage: 1, ladder: 1, next: now - H },
    b: { stage: 3, next: now - DAY, fsrs: { read: { S: 10, D: 5, last: now - 30 * DAY } } },
    c: { stage: 3, next: now - DAY, fsrs: { read: { S: 100, D: 5, last: now - 30 * DAY } } },
    d: { stage: 1, relearn: true, next: now - H, fsrs: { read: { S: 1, D: 5, last: now - H } } },
    e: { stage: 2, next: now - DAY, fsrs: { read: { S: 30, D: 5, last: now - 30 * DAY }, spell: { S: 2, D: 5, last: now - 30 * DAY } } },
  };
  eq(T.catchUpOrder(["c", "b", "a", "e", "d"].map((id) => ({ id })), srs, now).map((x) => x.id), ["a", "d", "e", "b", "c"], "catch-up order: ladder and relearn, then lowest recall on the weakest track");
  const back = T.lastStudy({ [k(5)]: { reviews: 3 }, [k(9)]: { lessons: 5 } }, now);
  check(back.key === k(5) && back.days === 5 && back.end === new Date(T.calendarDay(now, -4)).setHours(0, 0, 0, 0), "the last study day and the midnight that ended it");
  eq(T.lastStudy({ [k(0)]: { reviews: 3 } }, now), null, "today doesn't count as the last study day");
  // S6: vacation reaches the write and Mekong-law tracks.
  const since = now - 10 * DAY;
  const w = { S: 20, D: 5, last: since - 5 * DAY };
  const moved = T.trackShift(w, T.writeDueAt, since, now);
  eq(T.writeDueAt(moved), T.writeDueAt(w) + 10 * DAY, "a write track due while away moves on by the time away");
  eq(moved.last, w.last, "...and keeps its real last review, so FSRS sees the true gap");
  const old = { S: 1, D: 5, last: since - 20 * DAY };
  eq(T.trackShift(old, T.writeDueAt, since, now), old, "a track already due before leaving stays due");
  const touched = { S: 3, D: 5, last: since + DAY };
  eq(T.trackShift(touched, T.writeDueAt, since, now), touched, "a track studied while away keeps its date");
  check(!("due" in T.fsrsUpdate(moved, 3, now)), "the next review drops the stored date");
  const sched = { [T.BRIDGE_LAWS[0].id]: w };
  eq(T.lawDueAt(T.lawShift(sched, since, now)[T.BRIDGE_LAWS[0].id]), T.lawDueAt(w) + 10 * DAY, "Mekong laws move the same way");
  eq(T.writeShift({ g: { stage: 2, next: 1, write: w } }, since, now).g.write.due, T.writeDueAt(w) + 10 * DAY, "writeShift reaches srs[id].write");
  const trace = T.traceTargets("th")[0];
  const wsrs = { [trace.id]: { stage: 2, next: now + DAY, write: { S: 5, D: 5, last: since - 3 * DAY } } };
  const lawSched = { [T.BRIDGE_LAWS[0].id]: { S: 5, D: 5, last: since - 3 * DAY } };
  check(T.writeDue(wsrs, "th", now).length === 1 && T.lawsDue(lawSched, now).length === 1, "write and law tracks come due");
  T.runtimePrefs.vacationSince = since;
  check(T.writeDue(wsrs, "th", now).length === 0 && T.lawsDue(lawSched, now).length === 0, "...but not on vacation");
  T.runtimePrefs.vacationSince = null;
  // S6: the Sentences step and a strict fill.
  const ids = (p) => p.planned.map((st) => st.id);
  const lines = { count: 5, sent: 3, pat: 2, due: 4, fresh: 1, onClick() {} };
  const withLines = T.planToday({ srs: {}, reviewCount: 0, lessonQueue: [], leeches: [], log: {}, dailyMinutes: 20, lines });
  const ls = withLines.planned.find((st) => st.id === "lines");
  check(ls && ls.label === "Sentences: 3 lines · 2 patterns" && ls.note === "4 due · 1 new" && ls.min === 2, `due sentences and patterns reach the session (${ls?.label})`);
  check(!T.planToday({ srs: {}, reviewCount: 0, lessonQueue: [], leeches: [], log: {}, dailyMinutes: 20, lines: { ...lines, count: 0 } }).planned.some((st) => st.id === "lines"), "no lines, no step");
  const prod = { label: "Build and say 10 words", done: false, note: "0 / 10", onClick() {} };
  const strict = T.planToday({ srs: {}, reviewCount: 20, lessonQueue: lq, leeches: [{ th: "ก" }], log: {}, dailyMinutes: 12, prod, sprint: true });
  eq(ids(strict), ["reviews", "sprint", "lessons", "ear"], "a step that doesn't fit ends the fill (leeches stay out behind production); only the sprint filler still joins");
  const practice = { kind: "mekong", label: "Mekong law", done: false, note: "" };
  const dayEven = Math.floor(new Date(today).getTime() / DAY) % 2 === 0;
  const rot = T.planToday({ srs: {}, reviewCount: 10, lessonQueue: [], leeches: [], log: {}, dailyMinutes: 10, practice, sprint: true, decode: true });
  eq(ids(rot).includes("practice-mekong"), !dayEven, `the practice step goes ahead of the read-faster fillers every other day (${ids(rot)})`);
  // S6: the practice rotation.
  const upTo = (L) => { const s = {}; T.courseItems("th").filter((i) => i.level <= L).forEach((i) => { s[i.id] = { stage: 1, next: 0 }; }); return s; };
  const many = upTo(99);
  const kinds = new Set([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => T.todayPractice({ srs: many, mode: "th", bridgeSched: {}, log: {}, now: Date.UTC(2026, 10, 2 + d, 12), storyOpen: true }).kind));
  check(kinds.size >= 3 && kinds.has("story"), `letters never traced don't take every day, and stories come round (${[...kinds]})`);
  const due3 = { ...many };
  T.traceTargets("th").slice(0, 3).forEach((t) => { due3[t.id] = { ...due3[t.id], write: { S: 1, D: 5, last: Date.UTC(2026, 9, 1) } }; });
  // SRS-9: three write reviews due win the step every other day, so the rest still come round.
  const dueDays = [0, 1, 2, 3].map((d) => T.todayPractice({ srs: due3, mode: "th", bridgeSched: {}, log: {}, now: Date.UTC(2026, 10, 2 + d, 12) }).kind);
  check(dueDays.filter((k) => k === "trace").length >= 2 && dueDays.some((k) => k !== "trace"), `three write reviews due win every other day (${dueDays})`);
  const story = T.todayPractice({ srs: many, mode: "th", bridgeSched: {}, log: {}, now: Date.UTC(2026, 10, 2, 12), storyOpen: true, prefer: "story" });
  check(story.kind === "story" && !story.done && T.todayPractice({ srs: many, mode: "th", bridgeSched: {}, log: { [T.todayKey(Date.UTC(2026, 10, 2, 12))]: { reads: 1 } }, now: Date.UTC(2026, 10, 2, 12), storyOpen: true, prefer: "story" }).done, "one story read ticks the story step");
}

// S1, S2 (0.56): a faster first month, new items by the daily minutes.
{
  const now = Date.now();
  eq([5, 12, 20].map(T.lessonBase), [3, 5, 10], "new items a day: 3, 5 or 10 by the daily minutes (CUR-6)");
  const k = (n) => T.todayKey(T.calendarDay(now, -n));
  const shaky = T.lessonGuard({ reviewCount: 5, log: { [k(0)]: { reviews: 25, reviewsRight: 17 }, [k(1)]: { reviews: 25, reviewsRight: 18 } }, dailyMinutes: 12, now });
  check(!shaky.paused && shaky.batch === 2 && /Slowing down: 2 new today/.test(shaky.slow), `under 80% lessons slow to 2 instead of stopping (CUR-2: ${shaky.slow})`);
  const early = T.lessonGuard({ reviewCount: 5, log: { [k(0)]: { reviews: 30, reviewsRight: 18 } }, dailyMinutes: 12, now });
  check(!early.paused && early.batch === 5 && !early.slow, "under 40 reviews this week, accuracy doesn't slow anything");
  const slowPlan = T.planToday({ srs: {}, reviewCount: 5, lessonQueue: Array.from({ length: 9 }, (_, i) => ({ id: "q" + i })), leeches: [], log: { [T.todayKey()]: { reviews: 50, reviewsRight: 30 } }, dailyMinutes: 12 });
  const ls = slowPlan.planned.find((st) => st.id === "lessons");
  check(ls.label === "2 new items" && !ls.disabled && /Slowing down/.test(ls.note), `the plan shows the slowdown (${ls.label} · ${ls.note})`);
  // CUR-4 and CUR-3: letters before words in a level, and dry days topped up with common letters.
  const course = T.courseItems("th");
  const chainAll = T.unlockChain({}, "th", true);
  const q = T.lessonOrder({ course, srs: {}, mode: "th", unlockedLevels: new Set([1, 2, 3, 4]), chain: chainAll, dailyMinutes: 12 });
  const firstWord = {};
  q.forEach((it, n) => { if (it.tier !== "glyph" && firstWord[it.level] == null) firstWord[it.level] = n; });
  check(q.every((it, n) => it.tier !== "glyph" || firstWord[it.level] == null || n < firstWord[it.level]), "inside a level, every letter comes before its first word");
  const l1 = course.filter((i) => i.level === 1 && i.tier === "glyph");
  const settled = Object.fromEntries(l1.map((i) => [i.id, { stage: 1, ladder: 2, next: now + 864e5 }]));
  const dry = T.lessonOrder({ course, srs: settled, mode: "th", unlockedLevels: new Set([1]), chain: T.unlockChain(settled, "th", false), dailyMinutes: 12 });
  check(dry.length === 5 && dry.some((i) => i.level > 1 && i.tier === "glyph"), `a dry day is topped up with the next common letters (${dry.map((i) => i.th).join(" ")})`);
  const young = Object.fromEntries(l1.map((i) => [i.id, { stage: 1, ladder: 0, next: now + 4 * 3600e3 }]));
  check(!T.lessonOrder({ course, srs: young, mode: "th", unlockedLevels: new Set([1]), chain: T.unlockChain(young, "th", false), dailyMinutes: 12 }).some((i) => i.level > 1), "...but never past 8 young letter cards");
  eq([...T.openLevels(Object.fromEntries(dry.map((i) => [i.id, { stage: 1 }])), "th")], [1], "topped-up letters don't open a level");
  // CUR-9: the nearest story pulls its words forward.
  const near = T.nextStory({}, "th");
  check(near && near.need.length > 0, "there is a nearest story with words to learn");
  const learned = Object.fromEntries(near.need.map((id) => [id, { stage: 1 }]));
  check(T.storyKnown(near.story, "th", learned) >= 0.9, `learning its ${near.need.length} words opens it`);
  const beds = T.GARDEN_BEDS.map((b) => b.id);
  const qa = T.lessonOrder({ course, srs: {}, mode: "th", unlockedLevels: new Set([...T.COURSE_LEVELS.map((l) => l.n), ...T.GARDEN_BEDS.map((b) => b.level)]), chain: chainAll, boxes: T.gardenBoxes(course, {}, chainAll, true), garden: beds, dailyMinutes: 12 });
  const gw = qa.filter((i) => i.garden);
  const firstOther = gw.findIndex((i) => !near.missing.has(i.id));
  check(gw.length > 0 && firstOther > 0 && gw.slice(firstOther).every((i) => !near.missing.has(i.id)), `garden words the nearest story needs come first (${firstOther} of them)`);
  // CUR-7: the next box opens once 80% of the box before is past its 4h and 8h reviews.
  const bed = T.GARDEN_BEDS[0];
  const box0 = course.filter((i) => i.garden === bed.id && i.box === 0);
  const nearly = (ladder) => Object.fromEntries(box0.slice(0, Math.ceil(box0.length * 0.8)).map((i) => [i.id, { stage: 1, ladder }]));
  check(T.gardenBoxes(course, nearly(2), chainAll).has(`${bed.id}:1`) && !T.gardenBoxes(course, nearly(1), chainAll).has(`${bed.id}:1`), "box 2 opens after box 1's 8-hour reviews, not before");
  const dryPlan = T.planToday({ srs: {}, reviewCount: 0, lessonQueue: [], leeches: [], log: {}, dailyMinutes: 12, plant: { title: "Food", onClick() {} } });
  check(dryPlan.planned.some((st) => st.id === "plant" && st.label === "Plant a bed: Food"), "no lessons left and a bed unplanted: planting it is a step");
  check(!T.planToday({ srs: {}, reviewCount: 0, lessonQueue: [{ id: "x" }], leeches: [], log: {}, dailyMinutes: 12, plant: { title: "Food", onClick() {} } }).planned.some((st) => st.id === "plant"), "...not while lessons are waiting");
  const plantPin = T.planPinFor(dryPlan, "th", 12);
  check(T.planToday({ srs: {}, reviewCount: 0, lessonQueue: [{ id: "x" }], leeches: [], log: {}, dailyMinutes: 12, pinned: plantPin }).planned.find((st) => st.id === "plant").done, "once planted, the pinned step is ticked");
  const done = T.planToday({ srs: {}, reviewCount: 0, lessonQueue: [{ id: "x" }, { id: "y" }], leeches: [], log: { [T.todayKey()]: { lessons: 10 } }, dailyMinutes: 20 });
  check(/2 more ready in Learn/.test(done.planned.find((st) => st.id === "lessons").note), "after the day's lessons the step says more are ready");
  eq(T.STREET_LEVEL, 4, "Street Reader and Ride the line open with Level 4 (CUR-5)");
}

// G4 (0.58): when the guardian could be ready, and the pace per level.
{
  const H = 3600e3, D = 24 * H;
  const now = new Date(2026, 10, 29, 18, 0).getTime();
  const course = T.courseItems("th");
  const lvl1 = course.filter((i) => i.level === 1 && i.tier === "glyph");
  const srs = {};
  lvl1.slice(0, 4).forEach((i) => { srs[i.id] = { stage: 2, next: now + 3 * D }; });
  lvl1.slice(4, 7).forEach((i, k) => { srs[i.id] = { stage: 1, ladder: k, next: now + (k + 1) * H }; });
  const chain = T.unlockChain(course, srs);
  const goal = T.levelGoal(1, course, srs, chain);
  // A letter on rung k due at t reaches Novice Monk after the rest of the 4h/8h/1d/2d ladder.
  eq(T.noviceAt({ stage: 1, ladder: 2, next: now + H }, now), now + H + 48 * H, "rung 2 due in 1 h: Novice Monk after the 2-day rung");
  eq(T.noviceAt({ stage: 1, ladder: 2, next: now + H, relearn: true }, now), now + H + 24 * H + 48 * H, "a relearn answer repeats its rung");
  eq(T.noviceAt(null, now), now + 84 * H, "a new letter: 3.5 days from its lesson");
  eq(T.noviceAt({ stage: 2 }, now), now, "already at Novice Monk");
  const eta = T.guardianEta(1, course, srs, chain, { now, perDay: 5 });
  check(eta && eta.lessons === goal.need - 7 && eta.at === now + 84 * H, `the guardian waits on ${goal.need - 7} lessons taken today (${eta && new Date(eta.at)})`);
  const slow = T.guardianEta(1, course, srs, chain, { now, perDay: 1 });
  check(slow.at === now + 2 * D + 84 * H, "at one lesson a day the third new letter starts two days later");
  // Usual hours: reviews done at 08:xx and 21:xx move each rung to the next of those hours.
  const hist = {};
  for (let k = 0; k < 12; k += 1) hist[`x${k}`] = { fsrs: { read: { last: new Date(2026, 10, 20 + (k % 6), k % 2 ? 8 : 21, 15).getTime() } } };
  eq(T.usualHours(hist, now), [8, 21], "the two hours you usually review at");
  eq(T.usualHours({ a: hist.x0 }, now), [], "too few answers: no usual hours");
  eq(new Date(T.snapToHours(new Date(2026, 10, 29, 10, 5).getTime(), [8, 21])).getHours(), 21, "a review due at 10:05 waits for 21:00");
  eq(T.snapToHours(now + 3 * H + 10 * 60e3, [21]), now + 3 * H + 10 * 60e3, "a review due inside a usual hour stays put");
  const snapped = T.guardianEta(1, course, srs, chain, { now, perDay: 5, hours: [8, 21] });
  check([8, 21].includes(new Date(snapped.at).getHours()) && snapped.at >= eta.at, "with usual hours the date lands in one of them, never sooner");
  eq(T.etaText(now + 2 * H, now), "today ~20:00", "later today");
  eq(T.etaText(now + 20 * H, now), "tomorrow ~14:00", "tomorrow");
  eq(T.etaText(new Date(2026, 11, 2, 21, 10).getTime(), now), "Wed ~21:00", "this week by weekday");
  eq(T.etaText(new Date(2026, 11, 9, 9, 0).getTime(), now), "Wed 9 Dec", "next week by date");
  check(/^Your level test could be ready .+ if you do each review on time and take 3 more lessons\.$/.test(T.etaLine(eta, now)), `the gate line (${T.etaLine(eta, now)})`);
  const ready = {}; lvl1.forEach((i) => { ready[i.id] = { stage: 2 }; });
  eq(T.guardianEta(1, course, ready, T.unlockChain(course, ready), { now }), null, "no date once the guardian is ready");
  // Pace: days per level from the first lesson and each real pass; river and old-save passes time nothing.
  const trials = { "th:1": { passed: now - 20 * D }, "th:2": { passed: now - 12 * D }, "th:3": { passed: now - 5 * D, river: true }, "th:4": { passed: now - D } };
  const log = Object.fromEntries(Array.from({ length: 14 }, (_, k) => [T.todayKey(T.calendarDay(now, -k)), { lessons: 5 }]));
  const pace = T.levelPace({ trials, mode: "th", srs: { a: { stage: 2, learnedAt: now - 30 * D } }, log, course, now });
  eq(pace.rows.map((r) => [r.n, r.days]), [[1, 10], [2, 8], [4, 4]], "days per level, a river level skipped");
  check(pace.left === 5 && Math.abs(pace.courseAt - (now + 5 * (22 / 3) * D)) < 1000, "the course end date from the average level");
  check(pace.perDay === 5 && pace.a1Left > 300 && Math.abs(pace.a1At - (now + (pace.a1Left / 5 + 3.5) * D)) < 1000, "the A1 date from two weeks of lessons");
  const none = T.levelPace({ trials: {}, mode: "th", srs: {}, log: {}, course, now });
  check(!none.rows.length && none.courseAt === null && none.a1At === null, "no pace before any guardian or lesson");
}

// T7 (0.58): the riskiest logic, and content the suite didn't check (TST-7, TST-8, TST-10).
{
  let seed = 9; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const DAY = 864e5;
  // 1. The memory update.
  [1, 2, 3, 4].forEach((g) => eq(T.fsrsUpdate(null, g, 0).S, T.FSRS_W[g - 1], `a first rating of ${g} starts at w[${g - 1}]`));
  let t = T.fsrsUpdate(null, 3, 0);
  let clock = 0;
  let dOk = true;
  let lapseOk = true;
  for (let k = 0; k < 200; k += 1) {
    clock += rnd() * 20 * DAY;
    const g = 1 + Math.floor(rnd() * 4);
    const next = T.fsrsUpdate(t, g, clock);
    if (!(next.D >= 1 && next.D <= 10)) dOk = false;
    if (g === 1 && next.S > t.S) lapseOk = false;
    t = next;
  }
  check(dOk, "difficulty stays between 1 and 10 over 200 random answers");
  check(lapseOk, "a miss never raises stability");
  const base = { S: 5, D: 5, last: 0, lapses: 0 };
  const [hard, good, easy] = [2, 3, 4].map((g) => T.fsrsUpdate(base, g, 5 * DAY).S);
  check(hard < good && good < easy, `Hard < Good < Easy (${hard.toFixed(1)} < ${good.toFixed(1)} < ${easy.toFixed(1)})`);
  // 2. No rating, no change, and 2,000 random walks stay sane.
  const cur = { stage: 1, next: 0, ladder: 1 };
  eq(T.scheduleItem(cur, { read: null }, 1000, { ladder: true }), cur, "a review with no ratings changes nothing (it used to burn the card)");
  eq(T.scheduleItem(cur, {}, 1000), cur, "an empty review changes nothing");
  let bad = 0;
  for (let w = 0; w < 2000; w += 1) {
    let s = { stage: 1, next: 0, ladder: 0, fsrs: { read: T.fsrsUpdate(null, 3, 0) } };
    let at = 0;
    for (let k = 0; k < 8; k += 1) {
      at = Math.max(at, s.next === Infinity ? at : s.next) + rnd() * 3 * DAY;
      const ratings = { read: 1 + Math.floor(rnd() * 4), ...(rnd() < 0.5 ? { second: 1 + Math.floor(rnd() * 4) } : {}) };
      s = T.scheduleItem(s, ratings, at, { ladder: true });
      const nums = Object.values(s.fsrs).flatMap((x) => [x.S, x.D]);
      if (nums.some((x) => !Number.isFinite(x)) || (s.stage < 5 && !(Number.isFinite(s.next) && s.next >= at))) bad += 1;
    }
  }
  eq(bad, 0, "2,000 random review walks: no NaN, and a due date in the future until burned");
  // 3. Leeches.
  const lapses = (n) => ({ fsrs: { read: { S: 1, D: 5, last: 0, lapses: n } } });
  check(T.isLeech({ stage: 2, ...lapses(T.LEECH_LAPSES) }) && !T.isLeech({ stage: 2, ...lapses(T.LEECH_LAPSES - 1) }), `${T.LEECH_LAPSES} misses make a leech, one fewer doesn't`);
  check(!T.isLeech({ stage: 5, ...lapses(9) }) && !T.isLeech({ stage: 2, leechCleared: true, ...lapses(9) }), "a burned or cleared card isn't a leech");
  eq(T.lapsesOf({ fsrs: { read: { lapses: 2 }, second: { lapses: 3 } } }), 3, "misses count on the most-missed track, not summed (SRS-4)");
  // 5. Tone diagnosis names the right tone for every word and every wrong pick.
  const toned = T.courseItems("th").filter((i) => i.tier !== "glyph" && i.tone?.length && T.TONES[i.tone[0]]);
  const badDiag = [];
  toned.forEach((i) => Object.keys(T.TONES).filter((x) => x !== i.tone[0]).forEach((p) => {
    const why = T.diagnoseTone(i, p);
    if (!why || !why.includes(T.TONES[i.tone[0]].name)) badDiag.push(`${i.th}/${p}`);
  }));
  check(!badDiag.length, `every tone miss on ${toned.length} words names the right tone (${badDiag.slice(0, 4).join(", ")})`);
  // 6. Lookalikes and the leech drill never offer the answer twice.
  const dupes = [];
  for (const mode of ["th", "lo"]) T.courseItems(mode).forEach((i) => {
    const text = (o) => (mode === "lo" ? o.lo : o.th);
    const c = T.confusables(i, mode);
    if (c.some((o) => o.id === i.id || text(o) === text(i)) || new Set(c.map(text)).size !== c.length) dupes.push(i.id);
  });
  check(!dupes.length, `lookalikes never repeat the answer or each other (${dupes.slice(0, 4).join(", ")})`);
  const lo = T.leechOptions(T.courseItems("th")[0]);
  check(lo.filter((o) => o.id === T.courseItems("th")[0].id).length === 1, "the leech drill shows the card once");
  // 7. Ear Dojo picks the tones you miss.
  const ear = { tones: { mid: [10, 10], low: [10, 10], falling: [10, 10], high: [10, 10], rising: [0, 10] }, confusions: {} };
  eq(T.earAccuracy(ear, "rising"), 0, "ear accuracy by tone");
  eq(T.earAccuracy({ tones: {} }, "mid"), null, "no answers, no accuracy");
  const realRandom = Math.random;
  Math.random = rnd;
  const picks = Array.from({ length: 600 }, () => T.pickEarTrial(ear, null, "single").word.tone);
  let prev = null; let repeats = 0;
  for (let k = 0; k < 200; k += 1) { const p = T.pickEarTrial(ear, prev, "single"); if (p.key === prev) repeats += 1; prev = p.key; }
  Math.random = realRandom;
  const share = (tone) => picks.filter((x) => x === tone).length / picks.length;
  check(share("rising") > 2 * share("mid"), `a tone you miss comes up more (rising ${Math.round(share("rising") * 100)}%, mid ${Math.round(share("mid") * 100)}%)`);
  eq(repeats, 0, "the same trial never comes twice in a row");
  // 8. Bridge laws come one at a time, and come back due.
  const sched = {};
  const first = T.nextNewLaw(sched);
  eq(first?.id, T.BRIDGE_LAWS[0].id, "the first law comes first");
  sched[first.id] = { S: 1, D: 5, last: 0, lapses: 0 };
  eq(T.nextNewLaw(sched)?.id, T.BRIDGE_LAWS[1].id, "then the next one");
  eq(T.nextNewLaw(sched, new Set([first.id])), null, "nothing new when the open laws are all started");
  eq(T.lawsDue(sched, 0.5 * DAY).length, 0, "a law isn't due before its interval");
  eq(T.lawsDue(sched, 7 * DAY).map((l) => l.id), [first.id], "and is due a week later");
  // 10. Pitch from a pure tone, and contour scores.
  const sine = (hz, sr = 16000, n = 2048) => Float32Array.from({ length: n }, (_, k) => 0.5 * Math.sin((2 * Math.PI * hz * k) / sr));
  [150, 220, 300].forEach((hz) => { const got = T.detectPitch(sine(hz), 16000); check(got && Math.abs(got - hz) / hz < 0.02, `a ${hz} Hz tone reads as ${got && got.toFixed(1)} Hz`); });
  eq(T.detectPitch(new Float32Array(2048), 16000), null, "silence has no pitch");
  for (const tone of ["falling", "rising", "high"]) {
    const target = T.targetSt(tone, 24);
    const good = T.scoreShadow(tone, { st: target }).score;
    const flipped = T.scoreShadow(tone, { st: target.map((x) => -x) }).score;
    check(good >= 95 && flipped < good - 30, `${tone}: a matching contour scores ${good}, an upside-down one ${flipped}`);
  }
  const line = T.SHADOW_DIALOGUES[0].lines[1];
  const shaped = line.tones.flatMap((x) => T.targetSt(x, T.PHRASE_PTS));
  const pGood = T.scorePhrase(line, { st: shaped }).score;
  const pBad = T.scorePhrase(line, { st: shaped.map((x) => -x) }).score;
  check(pGood > pBad + 20, `a phrase in the right shape scores ${pGood}, upside down ${pBad}`);
  // Content (TST-8): drill sets agree with the tone engine, scripts stay apart, no hidden spaces.
  const eng = (th) => T.readThai(th).map((x) => x.tone).join();
  T.EAR_SETS.forEach((set) => set.words.forEach((w) => eq(eng(w.th), w.tone, `Ear Dojo ${w.th} is ${w.tone}`)));
  T.EAR_WORD_SETS.forEach((set) => set.words.forEach((w) => eq(eng(w.th), w.tones.join(), `Ear Dojo ${w.th} is ${w.tones.join("-")}`)));
  T.SHADOW_DIALOGUES.forEach((d) => d.lines.forEach((l) => {
    eq(l.syl.length, l.tones.length, `Shadow "${l.th}": a tone for each syllable`);
    eq(eng(l.th.replace(/[\s,]/g, "")), l.tones.join(), `Shadow "${l.th}": tones match the reader`);
  }));
  eq(T.readThai("ช้าๆ").map((x) => x.roman).join(" "), "cháa cháa", "ๆ repeats the syllable before it");
  eq(T.segmentThai("หายใจลึกๆ").flatMap((w) => w.syllables.map((x) => x.roman)).length, 4, "ๆ repeats the word before it in a line");
  eq(T.segmentThai("เด็ก ๆ").filter((w) => !w.other).flatMap((w) => w.syllables.map((x) => x.roman)).join(" "), "dèk dèk", "and after a space too");
  const LAO = /[຀-໿]/; const THAI = /[฀-๿]/; const ODD = /[​-‍﻿ ]| {2}/; const AM = /ํา|ໍາ/;
  const lint = [];
  const scan = (label, o, depth = 0) => {
    if (o == null || depth > 5) return;
    if (typeof o === "string") { if (ODD.test(o)) lint.push(`hidden or double space in ${label}`); if (AM.test(o)) lint.push(`sara am typed as two marks in ${label}`); return; }
    if (typeof o !== "object") return;
    Object.entries(o).forEach(([k, v]) => {
      if (typeof v === "string" && ["th", "ttsTh"].includes(k) && LAO.test(v)) lint.push(`Lao letters in ${label}.${k}`);
      if (typeof v === "string" && k === "lo" && THAI.test(v)) lint.push(`Thai letters in ${label}.${k}`);
      scan(`${label}.${k}`, v, depth + 1);
    });
  };
  Object.entries({ CURRICULUM: T.CURRICULUM, LAO_ONLY_ITEMS: T.LAO_ONLY_ITEMS, GARDEN_ITEMS: T.GARDEN_ITEMS, SENTENCES: T.SENTENCES, EAR_SETS: T.EAR_SETS, EAR_WORD_SETS: T.EAR_WORD_SETS, EAR_LAO_SETS: T.EAR_LAO_SETS, SHADOW_DIALOGUES: T.SHADOW_DIALOGUES, LIBRARY: T.LIBRARY, PATTERNS: T.PATTERNS, TALK_PATHS: T.TALK_PATHS, STREET_PACKS: T.STREET_PACKS }).forEach(([k, v]) => scan(k, v));
  check(!lint.length, `content is clean: ${lint.slice(0, 5).join("; ") || "no problems"}`);
  const vers = [...readFileSync(join(root, "content", "whats-new.js"), "utf8").matchAll(/^  \{ v: "(\d+\.\d+\.\d+)"/gm)].map((m) => m[1]);
  check(vers.length > 20 && vers.every((v, k) => !k || T.verCmp(vers[k - 1], v) > 0), "What's new runs newest first, each version once");
  // TST-10: the watchdogs the app really uses (the tests run them 20 times faster).
  check(SPEECH_REAL.start === 1800 && SPEECH_REAL.slowStart > SPEECH_REAL.start && SPEECH_REAL.stall === 4000, "speech watchdogs: 1.8 s to start, longer after a restart, 4 s for a clip");
}

// S11, H7, L12 (0.57): onboarding that listens, a sound check, tone spelling before it's tested.
{
  // Placement: each level has its own two lanterns, so one miss doesn't end the run (ONB-3).
  let seed = 5; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const prompts = T.placementPrompts([1, 2, 3], "th", {}, rnd);
  check(prompts.length === 3 * T.PLACEMENT_PER_LEVEL && [1, 2, 3].every((n) => prompts.filter((q) => q.lvl === n).length === T.PLACEMENT_PER_LEVEL), `placement asks ${T.PLACEMENT_PER_LEVEL} per level`);
  const res = (ok) => ok.split("").map((c) => ({ ok: c === "1" }));
  const run = T.placementOutcome(res("11111" + "10111" + "0110"), prompts);
  check(run.done && run.failedAt === 3 && run.passedLevels.join() === "1,2", `one miss keeps the level, two end the run at that level (${JSON.stringify(run.passedLevels)} / ${run.failedAt})`);
  const mid = T.placementOutcome(res("11111" + "11"), prompts);
  check(!mid.done && mid.passedLevels.join() === "1", "leaving mid-run keeps the levels already passed");
  const all = T.placementOutcome(res("1".repeat(15)), prompts);
  check(all.done && all.passedLevels.join() === "1,2,3" && all.failedAt == null, "a clean run opens every level asked");
  const zero = T.placementOutcome(res("00"), prompts);
  check(zero.done && !zero.passed && zero.failedAt === 1, "two misses on Level 1 open nothing");
  // Locked tools say what opens them instead of a New badge (ONB-12).
  const waits = T.toolWaits({ srs: {}, sandbox: false, mode: "th", ear: {} });
  check(["decode", "sprint", "passport", "shadow", "loans"].every((k) => typeof waits[k] === "string" && waits[k].length > 5), "a fresh start lists what each locked tool waits for");
  eq(Object.keys(T.toolWaits({ srs: {}, sandbox: true, mode: "th", ear: {} })).length, 0, "Test mode waits for nothing");
  // The finish screen's next-review line (ONB-7).
  const at = new Date(2026, 10, 29, 13, 10).getTime();
  eq(T.nextReviewLine(at, at - 4 * 3600e3), "Your next review is in 4 h (about 13:10).", "next review in hours gives the clock time");
  eq(T.nextReviewLine(at, at - 25 * 60e3), "Your next review is in 25 min (about 13:10).", "next review in minutes");
  eq(T.nextReviewLine(at, at - 3 * 86400e3), "Your next review is in 3 days.", "next review in days");
  eq(T.nextReviewLine(null, at), null, "no line with nothing waiting");
  const lvl1 = T.courseItems("th").filter((i) => i.level === 1 && i.tier === "glyph");
  const g1 = T.levelGoal(1, T.courseItems("th"), { [lvl1[0].id]: { stage: 1 }, [lvl1[1].id]: { stage: 2 } }, T.unlockChain(T.courseItems("th"), {}));
  check(g1.met === 2 && g1.done === 1, `the level card counts met and learned apart (${g1.met} met, ${g1.done} learned)`);
  // The tone primer: three cards, shown once, and its tone row reads as the engine reads it (ONB-5, CPY-6).
  check(T.TONE_PRIMER.th.length === 3 && T.TONE_PRIMER.lo.length === 3, "three primer cards for each script");
  T.TONE_PRIMER.th.flatMap((c) => c.play || []).forEach(([th, tone]) => eq(T.readThai(th)[0]?.tone, tone, `primer: ${th} is ${tone}`));
  check(T.TONE_PRIMER.lo.every((c) => !c.play), "no Lao tone examples until a speaker checks them");
  eq(T.DEFAULT_PREFS.tonePrimerSeen, false, "the primer hasn't been seen on a new install");
  // The Try beat picks a letter by its look, from letters of the same kind (ONB-6).
  for (const mode of ["th", "lo", "dual"]) {
    const kind = (o) => (o.mark ? "mark" : o.sign ? "sign" : "cons");
    const byId = new Map(T.courseItems(mode).map((i) => [i.id, i]));
    const bad = T.courseItems(mode).filter((i) => i.tier === "glyph").filter((i) => {
      const o = T.tryGlyphChoices(i, mode);
      return o.length !== 4 || o.filter((x) => x.id === i.id).length !== 1 || new Set(o.map((x) => x.glyph)).size !== 4 || o.some((x) => kind(byId.get(x.id)) !== kind(i)) || o.some((x) => !x.name);
    });
    check(!bad.length, `${mode}: every letter's Try beat has it and three others of its kind (${bad.slice(0, 3).map((i) => i.id).join(", ")})`);
  }
  const ko = T.CURRICULUM.find((i) => i.th === "ก" && i.tier === "glyph");
  check(T.tryGlyphChoices(ko, "th").some((o) => o.glyph === "ถ"), "ก's Try beat shows ถ, the lookalike its trap line names");
  eq(T.glyphName(ko, "th"), "kɔɔ kài", "a letter is asked for by its name");
  eq(T.glyphName(T.SCRIPT_SIGNS.find((x) => x.id === "vw-aa"), "th"), "sà-rà aa", "a vowel by its name");
  // Sound it out: meeting อ doesn't open the vowel ◌อ, and wrong choices use vowels you know (ONB-9).
  const g = (th) => T.CURRICULUM.find((i) => i.th === th && i.tier === "glyph").id;
  const srs = Object.fromEntries([..."กจดตบปอ"].map(g).concat(["vw-aa", "vw-i", "vw-ii"]).map((id) => [id, { stage: 1 }]));
  const kit = T.decodeKit(srs, false);
  check(!kit.vowels.includes("◌อ") && kit.vowels.length === 3, `the letter อ doesn't open the vowel ◌อ (${kit.vowels.join(" ")})`);
  eq([...kit.nuclei].sort().join(), "aa,i,ii", "the kit knows which vowel sounds you've met");
  const known = /^(?:[^aeiouɛɔʉə]*)(aa|ii|i)(?:[^aeiouɛɔʉə]*)$/;
  T.decodeRound(kit, 40, rnd).forEach((it) => {
    const opts = T.decodeOptions(it.roman, rnd, kit.nuclei);
    check(opts.length === 4 && opts.every((o) => known.test(o)), `${it.text}: four choices, all with vowels you've met (${opts.join(" ")})`);
  });
  check(T.decodeKit({ ...srs, "vw-aw": { stage: 1 } }, false).vowels.includes("◌อ"), "◌อ joins once its own lesson is done");
  eq(T.ipaHints(["kɔɔ kài", "dii"]), ["ɔ = aw in saw"], "a reading symbol gets its plain key");
  eq(T.ipaHints(["kaa"]), [], "no key when no symbol shows");
}

// X11: one rule for a study day, calendar-day streaks, a log that keeps old study days, fair vacations.
{
  const DAY = 86400000, now = new Date(2026, 10, 17, 12).getTime();
  const k = (n) => T.todayKey(T.calendarDay(now, -n));
  eq(T.computeStreak({ [k(0)]: { prod: 3 }, [k(1)]: { decode: 4 }, [k(2)]: { sprint: 1 }, [k(3)]: { reads: 1 } }, now, null), 4, "build-and-say, sound-it-out, sprint and story days all count");
  eq(T.computeStreak({ [k(0)]: { secs: 600 } }, now, null), 0, "time in the app alone isn't a study day");
  check(T.isStudyDay({ prod: 1 }) && T.dayActivity({ decode: 2, reviews: 3 }) === 5, "the Ledger counts the same keys");
  // Every key the app logs is a study key or a known sub-count.
  const src = readFileSync(join(root, "SuvarnaKani.jsx"), "utf8");
  const logged = new Set([...src.matchAll(/logActivity\??\.?\(\{([^}]*)\}/g)].flatMap((m) => [...m[1].matchAll(/(\w+):/g)].map((x) => x[1])));
  const extra = new Set(["secs", "reviewsRight", "prodRight", "leech", "trial", "lines", "linesRight", "ups", "monk", "downs", "planDone", "partMiss", "waitDrill", "mixups", "wordsRight", "wordsNew", "wordSets", "lineReadsRight", "lineSets", "wordsHeard", "recoveryRight", "recoveryDelayed", "recoveryDelayedRight"]);
  for (const key of logged) check(T.ACTIVITY_KEYS.includes(key) || extra.has(key), `logged key "${key}" is a study key or a known sub-count`);
  // 400 days in a row: the log compacts old days, and the streak keeps counting.
  let log = {};
  for (let n = 0; n < 400; n += 1) log[k(n)] = { reviews: 2, secs: 300 };
  log = T.pruneLog(log);
  eq(Object.keys(log).length, 400, "old study days are kept");
  eq(log[k(399)], { a: 1 }, "days older than a year shrink to { a: 1 }");
  eq(log[k(0)], { reviews: 2, secs: 300 }, "the last year keeps its full record");
  eq(T.computeStreak(log, now, null), 400, "the streak runs past 365");
  eq(T.pruneLog({ [k(0)]: { reviews: 1 } }), { [k(0)]: { reviews: 1 } }, "a short log is untouched");
  // Daylight saving: walk calendar days, not 24-hour steps.
  const tz = process.env.TZ;
  process.env.TZ = "Europe/Stockholm";
  const spring = new Date(2027, 2, 29, 0, 30).getTime();
  const sLog = {}; for (let n = 0; n < 12; n += 1) sLog[T.todayKey(T.calendarDay(spring, -n))] = { reviews: 1 };
  eq(T.computeStreak(sLog, spring, null), 12, "spring forward doesn't skip a day");
  const autumn = new Date(2027, 9, 31, 23, 30).getTime();
  const aLog = {}; for (let n = 0; n < 7; n += 1) aLog[T.todayKey(T.calendarDay(autumn, -n))] = { reviews: 1 };
  eq(T.computeStreak(aLog, autumn, null), 7, "falling back doesn't count a day twice");
  eq(new Set(Array.from({ length: 7 }, (_, n) => T.todayKey(T.calendarDay(autumn, n)))).size, 7, "the forecast's days are 7 different dates");
  process.env.TZ = tz;
  if (tz === undefined) delete process.env.TZ;
  // BUGR-6: coming back from a vacation shifts only cards not studied while away.
  const since = now - 10 * DAY;
  const deck = {
    away: { stage: 2, next: now - 5 * DAY, fsrs: { read: { S: 5, D: 5, last: since - 3 * DAY } } },
    studied: { stage: 1, ladder: 1, next: now + 8 * 3600e3, fsrs: { read: { S: 1, D: 5, last: now - 9 * DAY } } },
    learned: { stage: 1, ladder: 0, next: now + 4 * 3600e3, learnedAt: now - DAY },
    __new: { n: 1 },
  };
  const back = T.vacationShift(deck, since, now);
  eq(back.away.next, deck.away.next + 10 * DAY, "a card left alone moves by the time away");
  eq(back.studied.next, deck.studied.next, "a card reviewed during the vacation keeps its date");
  eq(back.learned.next, deck.learned.next, "a card learned during the vacation keeps its date");
  eq(back.__new, deck.__new, "deck counters are untouched");
}

// X4: Script first keeps the Guardian Trials; the garden opens with Level 5.
for (const mode of ["th", "lo"]) {
  let srs = {};
  for (let wave = 0; wave < 8; wave += 1) {
    T.scriptFirstLessons(srs, mode).forEach((i) => { srs[i.id] = { stage: 1, ladder: 2, next: 0 }; });
    srs = Object.fromEntries(Object.entries(srs).map(([id, v]) => [id, { ...v, ladder: 2 }]));
  }
  check(Object.keys(srs).length >= 30, `${mode}: script first started ${Object.keys(srs).length} letters`);
  eq([...T.openLevels(srs, mode)], [1], `${mode}: letters learned ahead open no level without its trial`);
  const course = T.courseItems(mode);
  const lvl5word = course.find((i) => i.level === 5 && i.tier !== "glyph" && !i.garden);
  const bed = T.GARDEN_BEDS[0];
  const trials = Object.fromEntries([1, 2, 3].map((n) => [T.trialKey(mode, n), { passed: 1 }]));
  check(!T.openLevels(srs, mode, false, trials, [bed.id]).has(bed.level), `${mode}: the garden waits while Level 5 is closed`);
  const open5 = T.openLevels({ ...srs, [lvl5word.id]: { stage: 2 } }, mode, false, trials, [bed.id]);
  check(open5.has(5) && open5.has(bed.level), `${mode}: a planted bed opens once Level 5 is open by any route`);
}

// 0.49 (X12): screens and taps that fit a phone.
{
  // VIS-1: every COLORS.x the app uses exists (COLORS.rose was undefined, so traps had no colour).
  const src = readFileSync(join(root, "SuvarnaKani.jsx"), "utf8");
  const used = [...new Set([...src.matchAll(/\bCOLORS\.(\w+)/g)].map((m) => m[1]))];
  eq(used.filter((k) => !T.COLORS[k]), [], "every COLORS key the app uses is defined");
  // VIS-2: class and tone ink on the light theme is readable (4.5:1 on the page and on cards).
  const lum = (hex) => { const c = hex.replace("#", "").match(/../g).map((x) => parseInt(x, 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
  const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  const inks = [...Object.entries(T.CLASS_INK_LIGHT).map(([k, v]) => [`class ${k}`, v]), ...Object.entries(T.TONES_LIGHT_BASE).map(([k, v]) => [`tone ${k}`, v.ink])];
  for (const bg of ["#FAF7F0", "#FFFDF8"]) for (const [name, ink] of inks) check(contrast(ink, bg) >= 4.5, `${name} ink ${ink} on ${bg} is ${contrast(ink, bg).toFixed(2)}:1 (needs 4.5)`);
  // VIS-5: the hero size follows the scripts on screen.
  const th = T.courseItems("th"), dual = T.courseItems("dual");
  const rice = th.find((i) => i.th === "ข้าว" && i.tier !== "glyph");
  check(T.baseLen("ข้าว") === 3 && T.baseLen("ສະບາຍດີ") === 6, "base letters skip marks and vowels above and below");
  check(!T.heroFit(rice, "th").stack && T.heroFit(rice, "th").size === "text-7xl", "ข้าว in Thai only is a big hero");
  const hello = dual.find((i) => i.th === "สวัสดี" && i.lo);
  check(hello && T.heroFit(hello, "dual").stack, "สวัสดี with its Lao twin stacks in Thai+Lao");
  check(dual.every((i) => /^text-/.test(T.heroFit(i, "dual").size)), "every item gets a hero size");
  // PRD-1: an octave error on the first frame no longer moves the whole take an octave.
  const take = [{ hz: 240 }, ...Array.from({ length: 11 }, () => ({ hz: 120 }))];
  const seg = T.voicedSegment(take);
  check(seg && Math.abs(seg.hz[6] - 120) < 1, `a doubled first frame still reads 120 Hz (got ${seg?.hz[6]?.toFixed(1)})`);
  eq(T.octaveAnchor([12, 12, 13, 11]), [0, 0, 1, -1], "octaveAnchor moves the take back by whole octaves");
  eq(T.octaveAnchor([0, 1, -1]), [0, 1, -1], "octaveAnchor leaves a centred take alone");
  // CPY-4: microphone errors say what to do where the app runs.
  const win = globalThis.window;
  globalThis.window = { top: 1, self: 1 };
  check(/Site settings/.test(T.micErrorText({ name: "NotAllowedError" })), "a blocked mic says how to allow it in Chrome");
  check(/No microphone/.test(T.micErrorText({ name: "NotFoundError" })), "a missing mic says so");
  check(!/Safari|\.html/.test(T.micErrorText({ name: "AbortError" })), "other errors don't send you to Safari or a file");
  globalThis.window = { top: 1, self: 2 };
  check(/Previews can't/.test(T.micErrorText({ name: "NotAllowedError" })), "inside a preview the mic error says it's the preview");
  globalThis.window = win;
  // CPY-5: no Chao numbers in tone formulas unless Settings asks for them.
  const before = T.runtimePrefs.pitchNumbers;
  T.runtimePrefs.pitchNumbers = false;
  const plain = T.computeTone({ cls: "high", live: false, long: false }).formula;
  check(/tone$/.test(plain) && !/\(\d+\)/.test(plain), `the formula has no pitch numbers by default (${plain})`);
  T.runtimePrefs.pitchNumbers = true;
  check(/\(\d+\)$/.test(T.computeTone({ cls: "high", live: false, long: false }).formula), "with pitch numbers on, the formula ends with them");
  T.runtimePrefs.pitchNumbers = before;
  // PRF-4: the word index gives the same lines as scanning the whole pool.
  const brute = (item, stageOf) => {
    const word = item.th;
    return T.examplePool("th").filter((ex) => ex.words.some((w) => w.id === item.id || w.w === word)).length;
  };
  let diff = 0;
  const words = th.filter((i) => i.tier !== "glyph").slice(0, 400);
  for (const it of words) { const n = brute(it); const got = T.examplesFor(it, "th", () => 0, 999).length; if (got !== n) diff += 1; }
  eq(diff, 0, "examplesFor finds every line that uses the word");
  const t0 = Date.now();
  for (const it of words) T.examplesFor(it, "th", () => 3);
  check(Date.now() - t0 < 1500, `examplesFor over 400 words runs fast (${Date.now() - t0} ms)`);
}

// 0.50 (X13): sprint, ear and passport numbers that mean what they say.
{
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  // BUGM-6: a deck that isn't ready is skipped, not a free pass for the next one.
  const fake = [["letters", true], ["vowels", false], ["marks", false], ["syllables", true], ["words", false]].map(([id, ready]) => ({ id, ready }));
  eq([...T.sprintOpen(fake, {}, false)], ["letters"], "syllables wait for fluent letters when vowels and marks aren't ready");
  eq([...T.sprintOpen(fake, { fluent: { letters: ["2026-11-01", "2026-11-02"] } }, false)], ["letters", "syllables"], "two fluent letter days open syllables");
  // EAR-2, PRD-9, INS-7, BUGM-5: speeds per deck and mode, least recently timed dropped first.
  const legacy = { speed: { a: { ms: 700, n: 2 }, z: { ms: 900, n: 1 } } };
  let st = T.sprintRecord(legacy, { deck: "letters", mode: "hear", score: 30, misses: 0, times: [], speed: { a: { ms: 2100, n: 1 } }, day: "2026-11-20", target: 40, keys: ["a", "b"] });
  eq(st.speeds["letters:hear"].a.ms, 2100, "a Hear it time is kept for Hear it");
  eq(T.sprintSpeeds(st, "letters", "see", ["a", "b"]).a.ms, 700, "See it keeps its own time for the same letter");
  st = T.sprintRecord(st, { deck: "letters", mode: "see", score: 30, misses: 0, times: [], speed: { b: { ms: 650, n: 1 } }, day: "2026-11-20", target: 40, keys: ["a", "b"] });
  check(st.speeds["letters:see"].a?.ms === 700 && st.speeds["letters:see"].b?.ms === 650 && !st.speeds["letters:see"].z, "the old shared map seeds See it with the deck's own items only");
  const many = { speeds: { "letters:see": Object.fromEntries(Array.from({ length: 200 }, (_, i) => [`k${i}`, { ms: 800, n: 1 }])) } };
  const lru = T.sprintRecord(many, { deck: "letters", mode: "see", score: 1, misses: 0, times: [], speed: { k0: { ms: 500, n: 2 }, k200: { ms: 900, n: 1 } }, day: "2026-11-20", target: 40 });
  const m = lru.speeds["letters:see"];
  check(m.k0?.ms === 500 && m.k200 && !m.k1 && Object.keys(m).length === 200, "a key timed again stays; the least recently timed one goes");
  const wordsMap = T.sprintRecord({}, { deck: "words", mode: "see", score: 1, misses: 0, times: [], speed: Object.fromEntries(Array.from({ length: 700 }, (_, i) => [`w${i}`, { ms: 800, n: 1 }])), day: "2026-11-20", target: 20 });
  eq(Object.keys(wordsMap.speeds["words:see"]).length, 600, "the words deck keeps up to 600 timings");
  const say = T.sprintRecord({}, { deck: "letters", mode: "say", score: 50, misses: 0, times: [], speed: {}, day: "2026-11-22", target: 40 });
  check(!say.days?.letters && say.sayDays.letters["2026-11-22"] === 50, "Say-it bests go to their own chart");
  // EAR-2: by ear, a word that differs only in tone is offered first; identical sounds never are.
  const all = T.sprintDecks({}, true, rnd);
  const words = all.find((d) => d.id === "words");
  const near = words.items.find((x) => x.text === "ใกล้");
  const far = words.items.find((x) => x.text === "ไกล");
  if (near && far) {
    let hits = 0;
    for (let i = 0; i < 30; i += 1) if (T.sprintOptions(words, near, "hear", rnd).some((o) => o.label === "ไกล")) hits += 1;
    check(hits >= 25, `Hear it offers ไกล against ใกล้ (${hits} of 30)`);
    check(!T.sprintOptions(words, near, "see", rnd).some((o) => o.label === far.answer && !o.right), "See it never shows the same plain reading twice");
  } else check(false, "ใกล้ and ไกล are in the words deck");
  let same = 0;
  for (const d of all) for (let i = 0; i < 30; i += 1) {
    const it = T.sprintPick(d.items, {}, null, rnd);
    const o = T.sprintOptions(d, it, "hear", rnd);
    o.filter((x) => !x.right).forEach((x) => { const y = d.items.find((z) => z.text === x.label); if (y && ((y.roman ?? y.answer) === (it.roman ?? it.answer) || T.sprintHearAudio(y) === T.sprintHearAudio(it))) same += 1; });
  }
  eq(same, 0, "Hear it never offers a sound identical to the one played");
  // TTS-3: Hear it says the bare letter name unless two known letters share it.
  const letters = all.find((d) => d.id === "letters").items;
  eq(T.sprintHearAudio(letters.find((x) => x.text === "ก")), "กอ", "ก is heard as กอ");
  const kho = letters.find((x) => x.text === "ค");
  let paired = 0;
  for (let i = 0; i < 40; i += 1) if (T.sprintOptions(all[0], kho, "hear", rnd).some((o) => ["ฆ", "ข"].includes(o.label))) paired += 1;
  eq(paired, 0, "letters with the same sound (ค, ฆ, ข) are never offered against each other by ear");
  check(all.find((d) => d.id === "syllables").items.every((x) => x.key === `syl:${T.plainRoman(x.roman)}`), "syllable timings are keyed by sound, so they repeat");
  // EAR-3: each Ear deck keeps its own speed; the words deck climbs on syllables.
  const ear = T.climbDeck({ ladder: 2 }, "words", 17, 20);
  eq(ear.ladders.words, 3, "words deck climbs at 85% of syllables");
  check(T.ladderRate(ear, "single") === 0.9 && T.ladderRate(ear, "words") === 1.0, "a words session leaves the single-syllable speed alone");
  eq(T.climbDeck(ear, "sounds", 20, 20).ladders.words, 3, "acing Sound Dojo doesn't speed up words");
  // BUGM-4, RDG-6: impossible reads.
  check(Math.abs(T.readFloorSecs(143) - 5.72) < 0.01 && T.readFloorSecs(20) === 3, "the read floor is 1,500 letters a minute, at least 3 s");
  eq(T.realReads([{ cpm: 52000 }, { cpm: 120 }, null, { cpm: 0 }]).map((r) => r.cpm), [120], "old impossible reads are left out of the chart");
  // BUGM-8: Sound it out and Tone in three taps keep their own bests.
  const old = { best: 24, rounds: 3 };
  check(T.bestShown(old, true) === null && T.bestShown(old, false).score === 24, "the old best belongs to Sound it out");
  const tone = T.decodeBest(old, true, 14, 15);
  check(T.bestShown(tone, true).score === 14 && T.bestShown(tone, true).of === 15 && T.bestShown(tone, false).score === 24, "Tone in three taps gets its own best");
  check(T.bestShown(T.decodeBest(tone, true, 8, 10), true).score === 14, "a smaller round only wins with a better share");
}

// Native recordings off by default (0.44.4), also for saves that had them on.
{
  eq(T.loadPrefs({}).nativeVoices, false, "new saves use the device voice");
  eq(T.loadPrefs({ nativeVoices: true }).nativeVoices, false, "old saves are switched off once");
  eq(T.loadPrefs({ nativeVoices: true, nativeOff: true }).nativeVoices, true, "turning them back on in Settings sticks");
}

// Wave 3, PR 5: the review log keeps why a card was missed (G1), pairs you mix up (G5), the load
// ahead walks the whole ladder (G3), the Ledger's rows (G2, G6), the album (G7) and safe saving (K4).
{
  eq(JSON.stringify(T.reviewExtra({ stage: 2, relearn: true, ladder: 1 }, "th", { ms: 1234.4, reading: true, meaning: false, as: "g-to", typo: true }, "read")), JSON.stringify({ st: 2, sc: "th", ms: 1234, rl: 1, lad: 1, rd: 1, mn: 0, as: "g-to", typo: 1 }), "G1: a reading answer keeps time, stage, both parts and the card typed");
  eq(JSON.stringify(T.reviewExtra({ stage: 3, ladder: null }, "lo", { kind: "tone", p: "rising", why: "mark" }, "second")), JSON.stringify({ st: 3, sc: "lo", k: "tone", p: "rising", why: "mark" }), "G1: a tone answer keeps the kind, the pick and the rule");
  eq(JSON.stringify(T.reviewExtra(null, "dual", { dir: "hear-spell", pick: "g-ko" }, "spell")), JSON.stringify({ st: 0, sc: "dual", dir: "hear-spell", p: "g-ko" }), "G1: a spelling answer keeps the direction and the card picked");
  check(JSON.stringify(T.reviewExtra({ stage: 3 }, "th", {}, "read")).length < 100, "G1: an entry stays small");
  const it = (id) => T.courseItems("dual").find((x) => x.id === id);
  eq(T.toneMissCode(it("mk-tho"), "mid"), "mark", "G1: a tone mark card missed is the mark rule");
  eq(T.toneMissCode(it("s-maa-h"), "falling"), "lowShift", "G1: ม้า read falling misses the low-class shift");
  eq(T.toneMissCode(it("s-maa-r"), "mid"), "silentH", "G1: หมา read mid misses the silent ห");
  eq(T.toneMissCode(it("s-kaa"), "rising"), "class", "G1: กา read rising is a class slip");
  eq(T.toneMissCode(it("s-kaa"), "low"), "liveDead", "G1: กา read low is a live/dead slip");
  eq(T.toneMissCode(it("w-grammar-32"), "mid"), "exception", "G1: ก็ is said against its spelling");
  eq(T.toneMissCode(it("s-kaa"), "mid"), null, "G1: a right tone has no rule");
  eq(T.toneMissCode({ id: "x", tone: [] }, "mid"), null, "G1: a card with no tone has no rule");
  check(Object.keys(T.TONE_RULES).length === 8, "G1: eight rule codes");
  eq(T.typedAs(it("g-do"), "t")?.id, "g-to", "G1: ด read as t is logged as ต");
  eq(T.typedAs(it("g-do"), "zzz"), null, "G1: a reading no card has is not a mix-up");

  const now = Date.UTC(2026, 10, 29, 12);
  const pairs = T.countPairs([
    { t: now, id: "g-do", track: "confuse", g: 1, p: "g-to" }, { t: now, id: "g-to", track: "confuse", g: 1, p: "g-do" },
    { t: now, id: "g-bo", track: "confuse", g: 1, p: "g-po" }, { t: now - 40 * 86400000, id: "g-bo", track: "confuse", g: 1, p: "g-po" },
    { t: now, id: "g-bo", track: "read", g: 1 }, { t: now, id: "g-bo", track: "confuse", g: 1, p: "g-bo" },
  ], now - 30 * 86400000);
  eq(JSON.stringify(pairs), JSON.stringify([{ a: "g-do", b: "g-to", n: 2 }, { a: "g-bo", b: "g-po", n: 1 }]), "G5: pairs count both ways, inside the window, confusions only");
  eq(T.pairKey("b", "a"), "a|b", "G5: a pair has one key");
  check(T.isCardId("g-do") && !T.isCardId("rising"), "G5: only course cards make pairs");
  const ko = it("g-do");
  const before = T.confusables(ko, "th", 30);
  T.personalPairs.set(T.pairKey("g-do", "g-ro"), 3);
  const after = T.confusables(ko, "th", 30);
  check(after.findIndex((o) => o.id === "g-ro") < Math.max(0, before.findIndex((o) => o.id === "g-ro")) || (before.findIndex((o) => o.id === "g-ro") === -1 && after.some((o) => o.id === "g-ro")), "G5: a pair you mixed up twice moves up the distractors");
  T.personalPairs.clear();
  const po = T.pairOptions(it("g-bo"), it("g-po"), "th");
  check(po.length >= 2 && po.some((o) => o.id === "g-bo") && po.some((o) => o.id === "g-po"), "G5: a pair drill offers both cards");

  // G3: a new card at its first rung comes back several times in a week; forecast saw it once.
  const first = it("g-ko");
  const fresh = { [first.id]: { stage: 1, next: now + 4 * 3600e3, ladder: 0, fsrs: {} } };
  const load = T.projectLoad({ srs: fresh, mode: "th", days: 7, now });
  check(load.main.reduce((a, b) => a + b, 0) >= 3, `G3: the ladder brings a new card back ${load.main.reduce((a, b) => a + b, 0)} times in 7 days`);
  check(load.main.reduce((a, b) => a + b, 0) > T.forecast(fresh, now).reduce((a, b) => a + b, 0), "G3: the projection counts more than the next-due forecast");
  const thOnly = T.courseItems("th").find((x) => !T.courseItems("lo").some((o) => o.id === x.id));
  eq(T.projectLoad({ srs: { [thOnly.id]: { stage: 2, next: now + 3600e3, fsrs: {} } }, mode: "lo", days: 7, now }).total.reduce((a, b) => a + b, 0), 0, "G3: a Thai-only card doesn't come due in the Lao course");
  const withLines = T.projectLoad({ srs: {}, sentSrs: { "s-x": { stage: 2, next: now + 3600e3, fsrs: {} }, __pnew: { x: 1 } }, prodSrs: { "v-x:th": { stage: 2, next: now + 3600e3, fsrs: { type: { S: 2, D: 5, last: now - 86400000, lapses: 0 } } }, "v-x:lo": { stage: 2, next: now + 3600e3, fsrs: {} } }, mode: "th", days: 7, now });
  check(withLines.lines[0] === 1 && withLines.prod[0] === 1 && withLines.total[0] === 2, "G3: sentences and production join the load, in the course's script");

  // G2/G6: the Ledger's rows.
  const log = [
    { t: now, id: "a", track: "read", g: 3, rd: 1, mn: 0, st: 3 }, { t: now, id: "a", track: "read", g: 1, rd: 0, mn: 0, st: 3 },
    { t: now, id: "b", track: "read", g: 3, st: 1, lad: 1 }, { t: now, id: "a", track: "second", g: 1, k: "class", why: "class", st: 3 },
    { t: now, id: "a", track: "second", g: 1, k: "tone", why: "mark", st: 3 }, { t: now, id: "a", track: "second", g: 1, k: "tone", why: "mark", st: 3 },
    { t: now, id: "c", track: "spell", g: 3, dir: "hear-spell", st: 3 }, { t: now, id: "mid>low", track: "ear", g: 1 }, { t: now, id: "mid>mid", track: "ear", g: 3 },
  ];
  const rows = Object.fromEntries(T.recallRows(log).map((r) => [r.key, r]));
  check(rows.read.n === 2 && rows.read.r === 1 && rows.read.an === 1, "G2: reading counts settled answers apart from the early steps");
  check(rows.meaning.n === 2 && rows.meaning.r === 0, "G2: meaning has its own row");
  check(rows.class.n === 1 && rows.tone.n === 2 && rows.listen.n === 1 && !rows.spell, "G2: tone, class and listening split out");
  check(T.settledAnswer({ st: 3 }) && !T.settledAnswer({ st: 1 }) && !T.settledAnswer({ st: 3, rl: 1 }) && T.settledAnswer({}), "G2: settled means past the ladder and not a relearn (old entries count)");
  const shares = T.toneRuleShares(log);
  check(shares[0].code === "mark" && shares[0].n === 2 && Math.abs(shares[0].share - 2 / 3) < 1e-9, "G2: tone rules missed, most first, as shares");
  const grid = T.earGrid(log);
  check(grid.mid.low === 1 && grid.mid.mid === 1 && grid.low.mid === 0, "G2: the ear grid counts what each tone was heard as");
  check(T.ruleMatch("lowShift", { cls: "low", mark: "ek" }) && !T.ruleMatch("lowShift", { cls: "mid", mark: "ek" }) && T.ruleMatch("mark", { cls: "mid", mark: "tho" }) && !T.ruleMatch("mark", { cls: "mid", mark: "none" }) && T.ruleMatch("class", { cls: "high", mark: "none" }), "G2: practise-a-rule picks syllables that use the rule");
  const weak = T.weakSpots(log);
  check(weak.length === 1 && weak[0].id === "a" && weak[0].part === "tone", "G6: the weak spot is the card, and the part that fails most");
  const ms = T.weeklyAnswerMs([{ t: now, track: "read", ms: 3000, st: 3 }, { t: now, track: "read", ms: 1000, st: 3 }, { t: now, track: "read", ms: 2000, st: 3 }, { t: now, track: "read", ms: 9000, st: 1, lad: 1 }, { t: now - 8 * 86400000, track: "read", ms: 5000, st: 3 }], now, 4);
  eq(JSON.stringify(ms), JSON.stringify([null, null, 5000, 2000]), "G6: weekly median answer time, settled cards only");
  check(Array.isArray(T.slowLetters({})), "G6: no sprints, no slow letters");

  // G7: the album.
  const cards = T.albumCards("th", {}, false, {});
  check(cards.some((c) => c.kind === "sign") && cards.some((c) => c.kind === "story") && !cards.some((c) => c.id === "sign:menu-today"), "G7: the album holds signs and stories, not the daily menu");
  check(cards.every((c) => T.albumState(c) === "locked"), "G7: a new learner's album is all locked");
  const deepSrs = Object.fromEntries(T.courseItems("th").map((i) => [i.id, { stage: 3, next: now + 86400000 }]));
  const open = T.albumCards("th", deepSrs, false, {});
  check(open.filter((c) => c.kind === "sign").every((c) => c.readable), "G7: with every letter met, every Thai sign opens");
  check(!T.albumCards("th", deepSrs, false, {}, false).some((c) => c.kind === "sign" && c.readable), "G7: signs wait for Street Reader's level");
  check(open.filter((c) => c.kind === "story").some((c) => c.readable), "G7: a deep learner can read a story");
  const st = T.albumStamp({}, "sign:cafe", 12.34, "2026-11-29");
  eq(JSON.stringify(st), JSON.stringify({ "sign:cafe": { day: "2026-11-29", secs: 12.3 } }), "G7: a stamp keeps the day and the time");
  eq(T.albumStamp(st, "sign:cafe", 20, "2026-12-01"), st, "G7: a slower read leaves the stamp alone");
  eq(JSON.stringify(T.albumStamp(st, "sign:cafe", 9, "2026-12-01")), JSON.stringify({ "sign:cafe": { day: "2026-11-29", secs: 9 } }), "G7: a faster read keeps the first day and the best time");
  eq(T.albumState({ ...open[0], stamp: st["sign:cafe"] }), "read", "G7: a stamped card shows as read");
  const reach = T.readReach("th", deepSrs, {});
  check(reach.signs.open === reach.signs.all && reach.lines > 0.3 && reach.lines <= 1, `G7: what you can read now adds up signs, stories and ${Math.round(reach.lines * 100)}% of example lines`);
  const some = Object.fromEntries(T.courseItems("th").slice(0, 120).map((i) => [i.id, { stage: 2, next: now + 86400000 }]));
  const near = T.readReach("th", some, {}).near;
  check(!near || (near.title && near.words.length > 0 && near.words.every((w) => w.text && w.meaning)), "G7: the closest story names its missing words");

  // K4: saves wait for another window.
  eq(T.backupReminder({ log: { "2026-11-27": { reviews: 5 }, "2026-11-28": { reviews: 5 } }, now }), null, "K4: no reminder in the first days");
  check(T.backupReminder({ log: { "2026-11-26": { reviews: 5 }, "2026-11-27": { reviews: 5 }, "2026-11-28": { reviews: 5 } }, now })?.days === null, "K4: after 3 study days with no backup, a reminder");
  const at = now - 20 * 86400000;
  const busy = Object.fromEntries(Array.from({ length: 15 }, (_, i) => [T.todayKey(now - i * 86400000), { reviews: 12 }]));
  check(T.backupReminder({ at, log: busy, now })?.reviews === 180, "K4: 14 days and 150 reviews since the last backup asks");
  eq(T.backupReminder({ at, log: { [T.todayKey(now)]: { reviews: 20 } }, now }), null, "K4: 20 days and few reviews waits");
  check(T.backupReminder({ at: now - 31 * 86400000, log: {}, now })?.days === 31, "K4: a month after the last backup asks");
  eq(T.backupReminder({ at: now - 31 * 86400000, snooze: now + 86400000, log: {}, now }), null, "K4: Later waits a week");
  const store = {};
  const prevWindow = globalThis.window;
  globalThis.window = { localStorage: { getItem: (k) => store[k] ?? null, setItem: (k, v) => { store[k] = String(v); }, removeItem: (k) => { delete store[k]; } } };
  T.noteLoadedRev();
  eq(T.saveState({ a: 1 }), true, "K4: a save goes through");
  eq(store["suvarnakani.v1.rev"]?.split(":")[0], "1", "K4: each save bumps the revision");
  T.saveState({ a: 1 });
  eq(store["suvarnakani.v1.rev"].split(":")[0], "1", "K4: an unchanged state isn't written again");
  T.saveState({ a: 2 });
  store["suvarnakani.v1.rev"] = "7:otherwin";
  eq(T.saveState({ a: 3 }), "stale", "K4: another window's newer save stops this one");
  eq(JSON.parse(store["suvarnakani.v1"]).a, 2, "K4: and this window's older copy isn't written over it");
  check(T.checkStale(), "K4: the window stays stopped until it reloads");
  globalThis.window = prevWindow;
}

// Wave 4, PR 1 (0.64): smarter grading (S8), personal memory (S9) and session steps (S7).
{
  const DAY = 86400000;
  const at = new Date(2026, 10, 20, 9, 0).getTime();
  // S8, SRS-11: answer speed. Your usual time per kind of card is the median of your last right readings.
  const usual = Array(12).fill(3000);
  eq(T.speedClass(1000, [3000]), "normal", "S8: under 10 timed answers, speed doesn't change the grade");
  eq(T.speedClass(1000, usual), "fast", "S8: well under your usual time is fast");
  eq(T.speedClass(3200, usual), "normal", "S8: about your usual time is normal");
  eq(T.speedClass(7000, usual), "slow", "S8: over twice your usual time is slow");
  eq(T.speedClass(12000, []), "slow", "S8: over 10 seconds is slow even with no history");
  eq(T.speedClass(undefined, usual), "normal", "S8: an untimed answer is normal");
  let sp = {};
  for (let i = 0; i < 50; i += 1) sp = T.noteSpeed(sp, "vocab", 1000 + i);
  check(sp.vocab.length === T.SPEED_KEEP && sp.vocab[0] === 1010, `S8: the last ${T.SPEED_KEEP} times are kept`);
  eq(T.noteSpeed({}, "glyph", 90000), {}, "S8: an answer left on screen for minutes isn't a time");
  eq(T.reviewGrades({ read: true }, { speed: "fast" }).read, 4, "S8: a fast right reading is Easy");
  eq(T.reviewGrades({ read: true }, { speed: "normal" }).read, 3, "S8: a right reading is Good");
  eq(T.reviewGrades({ read: true }, { speed: "slow" }).read, 2, "S8: a slow right reading is Hard");
  eq(T.reviewGrades({ read: true, guessed: true }, { speed: "fast" }).read, 2, "S8: I guessed stays Hard, however fast");
  eq(T.reviewGrades({ read: true, typo: true }).read, 2, "S8: I mistyped stays Hard");
  eq(T.reviewGrades({ read: false }, { speed: "fast" }).read, 1, "S8: a miss is Again");
  eq(T.reviewGrades({ second: true }, { kind: "length" }).second, 2, "S8: a right two-way pick (long or short) is Hard: half of guesses land");
  eq(T.reviewGrades({ second: true }, { kind: "length", speed: "fast" }).second, 3, "S8: a fast two-way pick is Good");
  eq(T.reviewGrades({ second: true }, { kind: "tone" }).second, 3, "S8: a right tone pick is Good");
  eq(T.reviewGrades({ spell: true, guessed: true }).spell, 2, "S8: a guessed spelling is Hard");
  eq(T.reviewGrades({ read: true }), { read: 3, second: null, spell: null }, "S8: a track not asked has no grade");
  // S8, SRS-4: misses. The first answer on a new card isn't a lapse; a relearn or a second miss the same day isn't either.
  eq(T.fsrsUpdate(null, 1, at).lapses, 0, "S8: missing a brand-new card isn't a lapse");
  const tr = { S: 10, D: 5, last: at - 10 * DAY, lapses: 0 };
  eq(T.fsrsUpdate(tr, 1, at).lapses, 1, "S8: missing a known card is a lapse");
  eq(T.fsrsUpdate(tr, 1, at, { lapse: false }).lapses, 0, "S8: unless the caller says not to count it");
  const known = { stage: 3, next: 0, ladder: null, grad: true, fsrs: { read: tr } };
  const m1 = T.scheduleItem(known, { read: 1 }, at, { ladder: true });
  eq(m1.fsrs.read.lapses, 1, "S8: a review miss counts one lapse");
  const m2 = T.scheduleItem(m1, { read: 1 }, at + 11 * 60000, { ladder: true });
  eq(m2.fsrs.read.lapses, 1, "S8: missing the 10-minute relearn too doesn't count again");
  const m3 = T.scheduleItem({ ...m2, relearn: false }, { read: 1 }, at + 3 * 3600000, { ladder: true });
  eq(m3.fsrs.read.lapses, 1, "S8: nor does a third miss the same day");
  const m4 = T.scheduleItem({ ...m3, relearn: false }, { read: 1 }, at + DAY, { ladder: true });
  eq(m4.fsrs.read.lapses, 2, "S8: a miss on another day counts");
  // S8, BUGR-11: a cleared leech comes back after 2 more misses, not never.
  const lap = (n, extra = {}) => ({ stage: 2, fsrs: { read: { S: 1, D: 5, last: 0, lapses: n } }, ...extra });
  check(!T.isLeech(lap(5, { leechAt: 4 })) && T.isLeech(lap(4 + T.LEECH_AGAIN, { leechAt: 4 })), `S8: a cleared leech is flagged again after ${T.LEECH_AGAIN} more misses`);
  check(!T.isLeech(lap(9, { leechCleared: true })), "S8: an old cleared flag alone doesn't flag the card");
  eq(T.migrateLeech(lap(9, { leechCleared: true })), lap(9, { leechAt: 9 }), "S8: an old cleared flag becomes a count of misses so far");
  eq(T.migrateLeech(lap(3)), lap(3), "S8: other cards are left alone");
  // S8, SRS-10: a Mekong law moves once per sitting of 4 words.
  eq([T.lawGrade(4, 4), T.lawGrade(3, 4), T.lawGrade(2, 4), T.lawGrade(1, 1), T.lawGrade(0, 0)], [3, 2, 1, 3, 0], "S8: a sitting is Good when all right, Hard at 3 in 4, Again below");
  check(T.LAW_SITTING === 4, "S8: a sitting is 4 words, the step's goal");
  // S9, SRS-8: the memory as it stood is logged with each answer.
  eq(JSON.stringify(T.reviewExtra({ stage: 3, fsrs: { read: { S: 12.3, D: 5, last: at - 2.5 * DAY } } }, "th", {}, "read", at)), JSON.stringify({ st: 3, sc: "th", S: 12.3, e: 2.5 }), "S9: an answer logs the card's stability and days since");
  check(T.scheduledAnswer({ S: 5, e: 4, st: 3 }) && !T.scheduledAnswer({ S: 5, e: 4, st: 3, rl: 1 }) && !T.scheduledAnswer({ S: 5, e: 4, st: 1, lad: 1 }) && !T.scheduledAnswer({ st: 3 }), "S9: only settled, scheduled answers fit the model");
  // Synthetic learners: one forgets twice as fast as the default model, one matches it.
  let seed = 7;
  const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const learner = (k, n, track = "read") => Array.from({ length: n }, () => {
    const S = 2 + rand() * 30;
    const e = S * (0.2 + rand() * 3);
    return { track, g: rand() < T.fsrsRetrievability(e, k * S) ? 3 : 1, S, e, st: 3 };
  });
  eq(T.fitMemory(learner(0.5, T.K_MIN_N - 1)), {}, `S9: under ${T.K_MIN_N} answers there's no fit`);
  const fast = T.fitMemory(learner(0.5, 1200));
  check(fast.read && fast.read.k >= 0.35 && fast.read.k <= 0.7, `S9: a learner who forgets faster gets shorter gaps (k ${fast.read?.k})`);
  const fair = T.fitMemory(learner(1, 1200));
  check(fair.read && Math.abs(fair.read.k - 1) <= 0.3, `S9: a learner who matches the model keeps about its gaps (k ${fair.read?.k})`);
  const half = T.fitMemory(learner(0.5, 400));
  check(half.read.k > fast.read.k && half.read.k < 1, `S9: with fewer answers the fit stays nearer the default (k ${half.read?.k})`);
  const cal = T.calibration(learner(0.5, 600), {});
  check(cal[0].track === "read" && cal[0].buckets.every((b) => b.n > 50 && b.obs < b.pred - 0.05), "S9: calibration shows real recall under the expected for that learner, in every bucket");
  check(T.calibration(learner(0.5, 600), { read: fast.read.k })[0].buckets.every((b) => !b.n || Math.abs(b.obs - b.pred) < 0.12), "S9: with the fitted factor, expected and real recall agree");
  const due = (k) => { T.setPersonalK(k ? { read: { k } } : {}); const r = T.scheduleItem({ stage: 3, next: 0, ladder: null, grad: true, fsrs: { read: { S: 20, D: 5, last: at - 20 * DAY, lapses: 0 } } }, { read: 3 }, at, { ladder: true }).next; return r; };
  const gapK = due(0.6) - at;
  const gap1 = due(null) - at;
  check(gapK < gap1 * 0.75 && T.trackK("spell") === 1, "S9: a fitted factor shortens that track's gaps and leaves others alone");
  T.setPersonalK({});
  // S7, IA-5, IA-10: session steps.
  const planned = [{ id: "reviews", label: "12 reviews", done: true }, { id: "leech", label: "Tricky items drill: ก ข ค", short: "Tricky items", thai: true, done: false }, { id: "ear", label: "Ear set", short: "Ear", done: false }];
  eq(T.nextOpenStep(planned, "reviews")?.id, "leech", "S7: after reviews, the next step not done");
  eq(T.nextOpenStep([{ ...planned[0] }, { ...planned[1], disabled: true }, planned[2]], "reviews")?.id, "ear", "S7: a step that can't run is skipped");
  eq(T.nextOpenStep([planned[0]], "reviews"), null, "S7: no next step at the end");
  eq([T.stepButtonLabel(planned[1]), T.stepButtonLabel(planned[2])], ["Tricky items", "Ear set"], "S7: the finish button names the next step briefly, without Thai");
  check(Object.values(T.STEP_TOOL_ID).every((id) => T.PRACTICE_TOOLS.some((t) => t.id === id && t.intro)), "S7: every session tool has an intro to show once");
}

// Wave 4, PR 2 (0.65): every word in a line (L7: VOC-7, RDG-1, VOC-9, VOC-10).
{
  // RDG-1: a word glossed in place in a story, sign or street pack still links to its card.
  const unlinked = [];
  for (const script of ["th", "lo"]) {
    T.LIBRARY.forEach((st) => T.storyText(st, script).forEach((l) => l.tokens.forEach((tk) => { if (!tk.item && T.courseIdOf(tk.t, script)) unlinked.push(`${st.id}:${tk.t}`); })));
    T.streetPacks(script === "lo" ? "lo" : "th").forEach((p) => p.lines.flat().forEach((raw) => { const tk = T.resolveToken(raw, p.script); if (!tk.item && !tk.price && !tk.num && T.courseIdOf(tk.t, p.script)) unlinked.push(`${p.id}:${tk.t}`); }));
  }
  eq(unlinked, [], "RDG-1: every story, sign and street word that is a card links to it");
  const noodles = T.storyText(T.LIBRARY.find((x) => x.id === "market"), "th").flatMap((l) => l.tokens);
  const too = noodles.find((tk) => tk.t === "ไป" && tk.m === "too (much)");
  check(too?.item && too.m === "too (much)", "RDG-1: a linked word keeps the meaning it has in that line");
  // VOC-7: every word card is met in at least one line besides its own example.
  const pool = T.examplePool("th");
  const used = new Map();
  pool.forEach((ex) => ex.words.forEach((w) => { if (w.id) used.set(w.id, (used.get(w.id) || 0) + (ex.src === "word" && T.itemIndex().byId.get(w.id)?.example?.th === ex.tts ? 0 : 1)); }));
  const lonely = T.courseItems("th").filter((i) => i.tier !== "glyph" && !i.sign && !used.get(i.id)).map((i) => i.th);
  eq(lonely, [], "VOC-7: every Thai word card appears in a reading line");
  // VOC-10: a line names a second meaning as spelling#sense, and shows the plain spelling.
  const counter = T.SENTENCES.find((x) => x.script === "th" && x.words.some((w) => w.id === "w-senses-2"));
  check(counter && counter.words.every((w) => !w.w.includes("#")), "VOC-10: a line links ตัว#counter to its own card and shows ตัว");
  eq(T.resolveToken(T.signToken("สาย#route", "th"), "th").item?.id, "w-senses-3", "VOC-10: a sign can name a second meaning too");
  eq(T.courseIdOf("ตัว", "th"), T.courseItems("th").find((i) => i.th === "ตัว" && !i.sense).id, "VOC-10: the bare spelling is the first meaning");
  // VOC-9: "and, of, in" come second in the grammar bed; formal ดิฉัน and มัน wait.
  const gram = T.GARDEN_BEDS.find((b) => b.id === "grammar");
  check(gram.boxes[1].title === "Joining words", "VOC-9: joining words are the second grammar box");
  const boxOf = (th) => T.GARDEN_ITEMS.find((i) => i.th === th && i.garden === "grammar")?.box;
  check(boxOf("มัน") > 2 && boxOf("ดิฉัน") > 2 && boxOf("และ") === 1, "VOC-9: ดิฉัน and มัน moved out of the first box");
}

// Wave 4, PR 3 (0.66): something to read from Level 1 (L8: RDG-3, RDG-2, RDG-4, RDG-8).
{
  const idx = T.itemIndex();
  // RDG-3: each level story uses only course words from its level and the ones before.
  for (const st of T.LEVEL_STORIES) for (const sc of ["th", "lo"]) {
    const off = T.storyText(st, sc).flatMap((l) => l.tokens).filter((tk) => !tk.item || tk.item.garden || !(idx.byId.get(tk.item.id).level <= st.level)).map((tk) => tk.t);
    eq(off, [], `RDG-3: level story ${st.id} (${sc}) uses only course words up to Level ${st.level}`);
  }
  eq(T.laoDraftLine("แม่ กับ ลูก มา ตลาด"), "ແມ່ ກັບ ລູກ ມາ ຕະຫຼາດ", "RDG-3: the Lao draft is built word for word from the Lao cards");
  const l1 = Object.fromEntries(T.courseItems("th").filter((i) => i.level === 1).map((i) => [i.id, { stage: 1, ladder: 1 }]));
  check(T.storyCoverage(T.LEVEL_STORIES[0], "th", l1).band.id === "easy", "RDG-3: after Level 1 there is a story to read");
  // X9: a level story's Lao draft never joins the Sentence deck; its Thai lines can.
  const deck = T.sentenceCards({ mode: "lo", mined: ["lv6:0:lo"] });
  check(!deck.some((c) => c.id === "lib-lv6:0:lo"), "X9: a level story's Lao draft line stays out of reviews");
  check(T.sentenceCards({ mode: "th", mined: ["lv6:0:th"] }).some((c) => c.id === "lib-lv6:0:th"), "a level story's Thai line can join the deck");
  // RDG-2: coverage counts every running word; known means answered right since the lesson.
  eq([T.wordKnown({ stage: 1, ladder: 0 }), T.wordKnown({ stage: 1, ladder: 1 }), T.wordKnown({ stage: 2 }), T.wordKnown({ stage: 1 }), T.wordKnown(undefined)], [false, true, true, true, false], "RDG-2: a word learned minutes ago isn't known yet");
  eq(["easy", "good", "stretch", "study"].map((b, i) => T.readBand([0.99, 0.96, 0.91, 0.5][i]).id), ["easy", "good", "stretch", "study"], "RDG-2: four reading bands");
  eq(T.readBand(0.95).id, "good", "RDG-2: 95% is a good read");
  const market = T.LIBRARY.find((x) => x.id === "market");
  const allTh = Object.fromEntries(T.courseItems("th").map((i) => [i.id, { stage: 2 }]));
  const full = T.storyCoverage(market, "th", allTh);
  const glossOnly = T.storyText(market, "th").flatMap((l) => l.tokens).filter((tk) => !tk.item && !tk.num && !/^[A-Z]/.test(tk.m || "")).length;
  check(glossOnly > 0 && full.pct < 1 && full.words - full.known === glossOnly, "RDG-2: a word glossed in place with no card counts against coverage");
  const train = T.storyCoverage(T.LIBRARY.find((x) => x.id === "train"), "th", {});
  check(train.known > 0, "RDG-2: names (Chiang Mai) count as known");
  check(T.storyCoverage(market, "th", {}).fresh > 0 && T.storyCoverage(market, "th", {}, true).pct === 1, "RDG-2: new words are counted, and unlock-all knows them all");
  const near = T.nextStory({}, "th");
  check(near && !near.story.level && near.reach, "RDG-2: the closest story is a story that course words can bring to 90%");
  // RDG-4: every story has questions whose answer is in the story, in both scripts.
  for (const st of T.LIBRARY) for (const sc of ["th", "lo"]) {
    const qs = T.storyQuestions(st, sc);
    const words = new Set(T.storyText(st, sc).flatMap((l) => l.tokens.map((tk) => tk.t)));
    check(qs.length === 2 && qs.every((q) => q.options.length >= 2 && q.options[0] === q.answer && new Set(q.options).size === q.options.length && words.has(q.answer)), `RDG-4: ${st.id} (${sc}) has two questions answered in the story`);
  }
  let lib = T.storyCheck({}, "lv1:th", 1, 2, 5);
  lib = T.storyCheck(lib, "lv1:th", 2, 2, 6);
  lib = T.storyCheck(lib, "lv1:th", 0, 2, 7);
  eq(lib.checks["lv1:th"], { at: 7, right: 0, of: 2, best: 1 }, "RDG-4: the last check is kept with the best");
  // RDG-8: story faces, and reading speed by face.
  check(T.STORY_FACES.th.includes("sriracha") && T.STORY_FACES.lo.every((f) => ["loop", "street", "sarabun"].includes(f)), "RDG-8: handwriting faces for Thai, three faces for Lao");
  eq(T.readsByFace([{ cpm: 100 }, { cpm: 120, face: "loop" }, { cpm: 90, face: "street" }]), { loop: 120, street: 90 }, "RDG-8: best speed for each face");
  eq(T.readsByFace([{ cpm: 100 }]), null, "RDG-8: one face, no comparison");
  // Today's story: a frame filled from known words, so every word is known.
  const l9 = Object.fromEntries(T.courseItems("th").filter((i) => !i.garden && i.level <= 9).map((i) => [i.id, { stage: 2 }]));
  eq(T.frameStory(l9, 20000), null, "today's story waits for a frame's words");
  eq(T.frameSoon(l9), ["อร่อย"], "...and names the words that would open it");
  const withTaste = { ...l9, [T.courseIdOf("อร่อย", "th")]: { stage: 2 } };
  const first = T.frameStory(withTaste, 20000);
  check(first?.frame === "market" && T.storyCoverage(first, "th", withTaste).pct === 1, "one taste word opens the market frame, all words known");
  const kinds = new Set();
  for (let seed = 20000; seed < 20060; seed += 1) {
    const st = T.frameStory(allTh, seed);
    kinds.add(st.frame);
    eq(T.frameStory(allTh, seed).id, st.id, "the same day gives the same story");
    for (const sc of ["th", "lo"]) {
      const qs = T.storyQuestions(st, sc);
      const words = new Set(T.storyText(st, sc).flatMap((l) => l.tokens.map((tk) => tk.t)));
      check(T.storyCoverage(st, sc, allTh).pct === 1 && qs.length === 2 && qs.every((q) => q.options.length === 4 && words.has(q.answer) && new Set(q.options).size === 4), `today's story ${st.id} (${sc}) is all known words with two questions`);
    }
    check(st.raw.every((l) => /^[A-Z"]/.test(l.en) && !/[{}]/.test(l.en + l.th)), `today's story ${st.id}: English filled and capitalised`);
  }
  eq(kinds.size, T.FRAMES.length, "every frame turns up");
  eq(T.sentenceCards({ mode: "th", mined: [`${T.frameStory(allTh, 20000).id}:0:th`] }).filter((c) => c.id.startsWith("lib-today")).length, 0, "today's story never joins the Sentence deck");
}

// Wave 4, PR 4 (0.67): keep what you read (L9: RWB-4, RDG-9, RWB-11).
{
  // RWB-4: a kept line becomes a sentence card, its gap on the newest saved word in it.
  check(T.keptLine("x".repeat(81), "too long") === null && T.keptLine("ห้ามจอด", "") === null, "RWB-4: a kept line needs a meaning and 80 characters at most");
  const kept = T.keptLine("  ห้ามจอด  หน้าประตู ", "No parking in front of the gate", "my condo", 5);
  eq([kept.th, kept.words, kept.script, kept.seen], ["ห้ามจอด หน้าประตู", ["ห้าม", "จอด", "หน้า", "ประตู"], "th", "my condo"], "RWB-4: a kept line is tidied and split into words");
  const saved = [kept, { th: "จอด", script: "th", meaning: "park", at: 9 }, { th: "ประตู", script: "th", meaning: "gate", at: 7 }, { th: "ซอย", script: "th", meaning: "lane", at: 3, src: "ซอย 11", srcWords: ["ซอย", "11"] }, { th: "ทอน", script: "th", at: 4 }];
  const cards = T.sentenceCards({ mode: "th", saved });
  const line = cards.find((c) => c.id.startsWith("dl-"));
  check(line && line.gap === "จอด" && !line.single && line.en === "No parking in front of the gate", "RWB-4: the kept line's gap is the newest saved word in it");
  const soi = cards.find((c) => c.id === "dw-ซอย");
  check(soi && !soi.single && soi.gap === "ซอย" && soi.words.join(" ") === "ซอย 11", "RWB-4: a saved word is asked in the line it came from");
  check(cards.find((c) => c.id === "dw-จอด")?.single && !cards.some((c) => c.id === "dw-ทอน"), "RWB-4: a word with no line stays a word card; no meaning, no card");
  eq(T.srcWordsFor("ทอน", "ไม่ต้องทอน"), ["ไม่", "ต้อง", "ทอน"], "RWB-4: the source line is split as the Decoder reads it");
  eq(T.srcWordsFor("ซอย", "ซอย"), null, "RWB-4: a word alone has no line");
  const mine = T.keptPacks(saved, "th");
  check(mine.length === 1 && mine[0].mine && mine[0].title === "my condo" && mine[0].glosses[0] === kept.meaning && mine[0].lines[0].length === 4, "RWB-4: a kept line shows under My signs");
  eq(T.keptPacks(saved, "lo"), [], "RWB-4: Thai lines stay out of the Lao course's signs");
  // RWB-11: a pasted word list.
  const list = T.parseWordList("ลิฟต์=líf=lift || ลิฟต์ เสีย วันนี้\nผ้าห่ม\tblanket\nhello=bad\nຂີ້ຕົມ - mud\n# a note\nไปรษณีย์=post office\nขี้เกียจ — lazy", 1000);
  eq(list.words.map((w) => [w.th, w.meaning, w.script]), [["ลิฟต์", "lift", "th"], ["ผ้าห่ม", "blanket", "th"], ["ຂີ້ຕົມ", "mud", "lo"], ["ขี้เกียจ", "lazy", "th"]], "RWB-11: word=reading=meaning, tabs and dashes all read");
  eq(list.bad, [3], "RWB-11: a line with no Thai or Lao word is reported");
  eq(list.course, ["ไปรษณีย์"], "RWB-11: a course word is left to the lessons");
  check(list.words[0].roman === "líf" && list.words[1].roman === "phâa-hòm" && list.words[1].tone.join() === "falling,low", `RWB-11: a given reading is kept, a missing one read from the spelling (${list.words[1].roman} ${list.words[1].tone})`);
  eq(list.words[0].srcWords, ["ลิฟต์", "เสีย", "วันนี้"], "RWB-11: an example after || becomes the word's line");
  eq(T.parseWordList(T.exportWordList(list.words)).words.map((w) => [w.th, w.roman, w.meaning, w.src || ""]), list.words.map((w) => [w.th, w.roman, w.meaning, w.src || ""]), "RWB-11: export reads back as the same list");
  const merged = T.mergeSaved([{ th: "ผ้าห่ม", script: "th", at: 1 }, kept], list.words);
  check(merged.added === 3 && merged.updated === 1 && merged.list.find((x) => x.th === "ผ้าห่ม").meaning === "blanket" && merged.list.includes(kept), "RWB-11: importing fills in a word you had and keeps kept lines");
  // RDG-9: a word looked up counts once a read; three reads put it in the Ledger.
  const story = T.storyText(T.LIBRARY.find((x) => x.id === "market"), "th").flatMap((l) => l.tokens);
  const tap = [story.find((t) => t.t === "แทน"), story.find((t) => t.t === "แทน"), story.find((t) => t.t === "ตลาด")];
  let look = {};
  for (let i = 0; i < 3; i += 1) look = T.noteLookups(look, tap, "th", 100 + i);
  const again = T.lookupRepeats(look, "th");
  check(again.length === 2 && again.every((x) => x.n === 3) && again.some((x) => x.t === "แทน" && x.m === "instead"), "RDG-9: each word counts once a read, and three reads list it");
  check(look[story.find((t) => t.t === "ตลาด").item.id]?.id && T.lookupRepeats(look, "lo").length === 0, "RDG-9: course words are keyed by card, and by script");
  let many = {};
  for (let i = 0; i < 320; i += 1) many = T.noteLookups(many, [{ t: `w${i}`, m: "x" }], "th", i);
  check(Object.keys(many).length === 300 && !many["th:w0"], "RDG-9: the look-up list keeps the newest 300 words");
}

// Wave 4, PR 5 (0.68): scan like a local (L10: RDG-7, RWB-7, RWB-8, RDG-11).
{
  const upTo = (L) => { const s = {}; T.courseItems("th").filter((i) => i.level <= L).forEach((i) => { s[i.id] = { stage: 1, next: 0 }; }); return s; };
  let a = 7;
  const rnd = () => (a = (a * 16807) % 2147483647) / 2147483647;
  // RDG-7: the Slicer has every gated line (sentences and stories), shortest first.
  const all = T.sliceLines("th", {}, true);
  check(all.length >= 400, `the Slicer has every Thai line, not 15 (got ${all.length})`);
  check(all.every((l, k) => !k || all[k - 1].size <= l.size), "Slicer lines run from short to long");
  check(new Set(all.map((l) => l.key)).size === all.length, "no Slicer line twice");
  check(all.some((l) => String(l.id).includes(":")), "story lines are in the Slicer too");
  const swapped = new Set(T.SENTENCES.filter((s) => s.swapped).map((s) => s.id));
  const lo = T.sliceLines("lo", {}, true);
  check(lo.length > 50 && lo.every((l) => !swapped.has(l.id) && l.script === "lo"), "Lao Slicer lines leave out machine-swapped Lao");
  eq(T.sliceLines("th", {}, false).length, 0, "no Slicer line before any letter");
  const s4 = upTo(4);
  const g4 = T.letterGate(s4, "th");
  const at4 = T.sliceLines("th", s4, false);
  check(at4.length > 0 && at4.length < all.length, `some Slicer lines open at Level 4 (${at4.length})`);
  check(at4.every((l) => g4.ready(l.words.map((w) => w.w).join("")) && l.words.every((w) => !w.id || s4[w.id])), "and they use only met letters and started words");
  check(T.slicedFirstTry({ [all[0].key]: "2026-11-29" }, all[0]) && !T.slicedFirstTry({}, all[0]), "a first-try slice is kept by line");
  // RWB-7: today's menu is real dishes under a header, priced mostly in Arabic digits.
  const dishes = new Map([...T.MENU_DISHES, ...T.MENU_DRINKS].map((d) => [d.en, d]));
  let thaiDigitDays = 0;
  for (let seed = 1; seed <= 40; seed += 1) {
    const m = T.dailyMenu(seed);
    check(m.lines.length === 7 && m.glosses[0] === "Recommended", `menu ${seed}: a header, four dishes and two drinks`);
    const names = m.glosses.slice(1).map((g) => g.replace(/, \d+ baht$/, ""));
    check(names.every((n) => dishes.has(n)) && new Set(names).size === 6, `menu ${seed}: six different real dishes`);
    check(names.slice(0, 4).every((n) => dishes.get(n).kind === "food") && names.slice(4).every((n) => dishes.get(n).kind === "drink"), `menu ${seed}: food, then drinks`);
    if (m.lines.flat().some((t) => t.price && /[๐-๙]/.test(t.t))) thaiDigitDays += 1;
  }
  check(thaiDigitDays >= 2 && thaiDigitDays <= 20, `Thai digits some days, not most (${thaiDigitDays} of 40)`);
  const g2 = T.letterGate(upTo(3), "th");
  for (let seed = 1; seed <= 10; seed += 1) {
    const m = T.dailyMenu(seed, g2);
    const readyFood = T.MENU_DISHES.filter((d) => g2.ready(d.src.replace(/[^ก-๎]/g, ""))).length;
    if (readyFood >= 4) check(m.lines.slice(1, 5).every((l) => g2.ready(l.filter((t) => !t.price).map((t) => t.t).join(""))), `menu ${seed}: dishes you can read come first`);
  }
  // Find it: questions with one right answer, answered by tapping words or prices.
  const packs = T.streetPacks("th", 3);
  let asked = 0;
  for (const p of packs) {
    const toks = p.lines.flat().map((t) => T.resolveToken(t, p.script));
    const qs = T.findQuestions(p, rnd);
    check(qs.length <= 3, `find ${p.id}: three questions at most`);
    for (const q of qs) {
      asked += 1;
      check(q.answer.length > 0 && q.answer.every((i) => toks[i]), `find ${p.id}: "${q.q}" has a tappable answer`);
      if (/price/.test(q.q)) check(q.answer.every((i) => toks[i].price), `find ${p.id}: a price question answers with prices`);
      else check(new Set(q.answer.map((i) => toks[i].t)).size === 1 && toks.filter((t, i) => !q.answer.includes(i)).every((t) => t.t !== toks[q.answer[0]].t), `find ${p.id}: "${q.q}" is one word, every copy of it`);
    }
  }
  check(asked > 40, `Find it works on most signs (${asked} questions)`);
  check(/cheapest|highest/.test(T.findQuestions(T.dailyMenu(3), rnd)[0].q), "the menu asks for a price first");
  // RDG-11: a wrong answer differs in one detail, so the whole line has to be read.
  check(T.nearMisses("Turn left").includes("Turn right") && T.nearMisses("Opens at 8 in the morning").includes("Opens at 6 in the morning"), "near misses swap left and right, and change the number");
  eq(T.nearMisses("Women's toilet"), ["Men's toilet"], "Women's becomes Men's, not Wowomen's");
  check(T.nearMisses("Beef noodle soup, 30,000 kip").includes("Beef noodle soup, 35,000 kip"), "kip prices keep their commas");
  eq(T.nearMisses("Hospital"), [], "no near miss without a detail to change");
  for (const sc of ["th", "lo"]) {
    const run = T.rideRun(sc, null, rnd);
    for (const s of run) {
      const k = s.pack.glosses.indexOf(s.answer);
      const close = new Set([...T.nearMisses(s.answer), ...s.pack.glosses.filter((g, j) => g && j !== k)]);
      const wrong = s.opts.filter((o) => o !== s.answer);
      check(s.opts.length === 4 && new Set(s.opts).size === 4 && s.opts.includes(s.answer), `ride ${sc} ${s.pack.id}: four different options`);
      eq(wrong.filter((o) => close.has(o)).length, Math.min(3, close.size), `ride ${sc} ${s.pack.id}: wrong answers come from the same sign and near misses first`);
    }
  }
  // RWB-8: real BTS and MRT rides, station by station.
  eq(T.RIDE_ROUTES.th.name, "Bangkok on foot", "the sign medley is Bangkok on foot");
  eq(T.RIDE_MODES.th, ["foot", "th-bts", "th-mrt"], "Thai has the walk and two train lines");
  eq(T.RIDE_MODES.lo, ["foot"], "Lao keeps its one route");
  for (const id of ["th-bts", "th-mrt"]) {
    const st = T.stationList(id);
    check(st.length >= 12 && st.every((s) => /^[ก-๎ 0-9]+$/.test(s.th) && s.r && s.en && s.tts), `${id}: ${st.length} stations, each with a reading and its English name`);
    check(Object.keys(T.RIDE_LINES[id].change).every((th) => st.some((s) => s.th === th)), `${id}: interchanges are stations on the line`);
    let swaps = 0;
    for (let n = 0; n < 40; n += 1) {
      const r = T.trainRun(id, null, rnd);
      const ks = r.stops.map((s) => s.station.k);
      const dir = Math.sign(ks[1] - ks[0]);
      check(r.stops.length >= 3 && r.stops.length <= 10, `${id} ride ${n}: three to ten stops`);
      check(ks.every((x, k) => !k || x - ks[k - 1] === dir), `${id} ride ${n}: stations in line order`);
      check(Math.abs(r.board.k - ks[0]) === 1 && Math.sign(ks[0] - r.board.k) === dir, `${id} ride ${n}: you board one station before the first stop`);
      check(r.target === r.stops[r.stops.length - 1].station, `${id} ride ${n}: the mission's stop is the last one`);
      check(r.stops.every((s) => s.opts.length === 3 && new Set(s.opts.map((o) => o.th)).size === 3 && s.opts.includes(s.station)), `${id} ride ${n}: three different station signs`);
      if (r.target.change) swaps += 1;
    }
    check(swaps >= 20, `${id}: most missions end at an interchange (${swaps} of 40)`);
  }
  const l1 = T.letterGate(upTo(1), "th");
  const l2 = T.letterGate(upTo(2), "th");
  check(!T.rideModeOpen("th", "th-bts", l1) && T.trainRun("th-bts", l1) === null, "the BTS waits for its letters");
  check(T.rideModeOpen("th", "th-bts", l2), "the BTS opens once four stations are readable");
  for (let n = 0; n < 10; n += 1) {
    const r = T.trainRun("th-bts", l2, rnd);
    check(r.stops.every((s) => s.opts.every((o) => l2.ready(o.th))), `BTS at Level 2, ride ${n}: every sign uses met letters`);
  }
  eq([T.rideBestKey("th", "foot"), T.rideBestKey("lo", "foot"), T.rideBestKey("th", "th-mrt")], ["th", "lo", "th-mrt"], "bests keep their old keys on foot, one per train line");
}

// Wave 4, PR 6 (0.69): grammar that sticks (L11: GRM-3, GRM-5, GRM-6, GRM-8, GRM-9, GRM-10, GRM-11).
{
  let a6 = 5;
  const rnd = () => (a6 = (a6 * 16807) % 2147483647) / 2147483647;
  const byId = (id) => T.PATTERNS.find((p) => p.id === id);
  const card = (id, stageOf) => T.patternCards(stageOf).find((c) => c.id === `pt-${id}`);
  // GRM-6: the little words at the end are garden words with Lao, in the Little words bed's last box.
  const ends = ["สิ", "ล่ะ", "เถอะ", "หรอก", "เหรอ", "เพิ่ง"].map((th) => T.GARDEN_ITEMS.find((i) => i.th === th));
  check(ends.every((i) => i && i.garden === "grammar" && i.lo && i.thRoman && i.id.startsWith("w-particles-")), "สิ ล่ะ เถอะ หรอก เหรอ เพิ่ง are Little words cards with Lao");
  const box = Math.max(...T.GARDEN_ITEMS.filter((i) => i.garden === "grammar").map((i) => i.box));
  check(ends.every((i) => i.box === box), "in their own box at the end of the bed");
  for (const id of ["na", "si", "la", "thoe", "rok", "roe"]) check(byId(id)?.family === "end", `pattern ${id} is in the end-of-line family`);
  // GRM-8: the missing A1–A2 patterns, and a teaching order.
  for (const id of ["mai-khoi", "phoeng", "mai-tong", "waa", "serial", "iik", "thuk", "kii", "khrai", "muean-kan", "nan"]) check(!!byId(id), `pattern ${id} exists`);
  const staged = Object.values(T.PATTERN_STAGE).flat();
  eq(staged.length, new Set(staged).size, "each pattern has one stage");
  eq([...staged].sort(), T.PATTERNS.map((p) => p.id).sort(), "every pattern has a stage");
  const allOpen = T.patternCards(() => 2);
  const first = T.patternSession(allOpen, {}, Date.now(), false).fresh;
  check(first.length === 3 && first.every((c) => c.stage === "A"), `new patterns start with stage A (${first.map((c) => c.id).join(" ")})`);
  check(/หรือเปล่า|ใช่ไหม/.test(byId("rue-plao").note) && /บ้าน ฉัน/.test(byId("khong").note) && /please/.test(byId("duay").note), "the ไหม, ของ and ด้วย notes say the rest");
  // GRM-3: gap words resolve through their parts, and a pattern opens on readable lines.
  for (const p of T.PATTERNS) for (const e of p.ex) check(T.patternWordIds(e.gap).length > 0, `${p.id}: ${e.gap} is tied to course words`);
  eq(T.patternWordIds("ไม่ได้").length, 2, "ไม่ได้ is ไม่ + ได้");
  const grammar = new Set(T.GARDEN_ITEMS.filter((i) => i.garden === "grammar").map((i) => i.id));
  const maiOnly = (id) => (grammar.has(id) ? 2 : 0);
  check(!card("mai", maiOnly).ready, "ไม่ alone doesn't open its pattern while the lines' other words are new");
  const words = (e) => T.patternWordIds(e.gap).concat(e.words.flatMap((w) => T.patternWordIds(w)));
  const two = new Set([...T.PATTERNS.find((p) => p.id === "mai").ex.slice(0, 2).flatMap(words)]);
  const s2 = (id) => (grammar.has(id) || two.has(id) ? 2 : 0);
  const c2 = card("mai", s2);
  check(c2.ready && c2.readable >= 2, "two readable lines open it");
  const readableTexts = new Set(byId("mai").ex.filter((e) => T.exampleReadable(e, s2)).map((e) => e.text));
  for (let r = 0; r < 12; r += 1) { const q = T.patternQuestion(c2, r, rnd, s2); check(readableTexts.has(q.text) || T.exampleReadable(q, s2), `review ${r} uses a readable line (${q.text})`); }
  for (const p of T.PATTERNS) for (const e of T.patternExtras(p)) {
    check(e.words.filter((w) => w === e.gap).length === 1 && e.words.length <= 5 && e.en, `${p.id}: extra line ${e.text} has its word once`);
  }
  check(T.patternExtras(byId("serial")).length === 0, "chained ไป / มA get no extra lines");
  check(T.patternLines(card("mai"), () => 2).length > byId("mai").ex.length, "reviews top up with lines from elsewhere");
  // GRM-5: same words, different meaning.
  const khaoMaa = byId("mai").ex.find((e) => e.text === "เขาไม่มา");
  const sib = T.patternSiblings(khaoMaa);
  check(sib.length >= 5 && new Set(sib.map((x) => x.en)).size === sib.length && sib.every((x) => x.text !== khaoMaa.text), `เขา ไม่ มา has ${sib.length} lines with the same words`);
  for (const p of T.PATTERNS) {
    const kinds = T.patternKinds(p);
    eq(kinds[0], "fill", `${p.id}: fill the gap comes first`);
    const c = card(p.id);
    for (let r = 0; r < kinds.length * 4; r += 1) {
      const q = T.patternReview(c, r, rnd);
      eq(q.kind, kinds[r % kinds.length], `${p.id} review ${r}: kinds rotate`);
      if (q.kind === "which") check(q.opts.length >= 3 && new Set(q.opts).size === q.opts.length && q.opts.includes(q.answer) && (q.flip ? q.answer === q.text : q.answer === q.en), `${p.id} review ${r}: which one has ${q.opts.length} choices`);
      if (q.kind === "reply") check(q.opts.length === 4 && new Set(q.opts).size === 4 && q.answer === T.PATTERN_REPLIES[q.text][0], `${p.id} review ${r}: pick the reply`);
      if (q.kind === "build") {
        check(q.tiles.length <= q.answer.length + 1 && q.answer.every((w) => q.tiles.some((t) => t.w === w)), `${p.id} review ${r}: every word is a tile`);
        check(q.tiles.slice(0, q.answer.length).map((t) => t.w).join(" ") !== q.answer.join(" "), `${p.id} review ${r}: tiles aren't dealt in order`);
        check(T.buildMatches(q.answer, q) && !T.buildMatches([...q.answer].reverse(), q), `${p.id} review ${r}: the line is right, reversed is wrong`);
      }
    }
  }
  const texts = new Set(T.PATTERNS.flatMap((p) => p.ex.map((e) => e.text)));
  for (const [k, v] of Object.entries(T.PATTERN_REPLIES)) check(texts.has(k) && v.length === 4 && new Set(v).size === 4 && (v[0] !== "ใช่" || k.includes("ใช่ไหม")), `reply set ${k}: a pattern line, one right echo`);
  const cards = [{ en: "I eat rice.", words: ["ฉัน", "กิน", "ข้าว"] }, { en: "I eat fish.", words: ["ฉัน", "กิน", "ปลา"] }, { en: "He eats rice.", words: ["เขา", "กิน", "ข้าว"] }, { en: "Cats are cute.", words: ["แมว", "น่ารัก"] }, { en: "Dogs run.", words: ["หมา", "วิ่ง"] }, { en: "It rains.", words: ["ฝนตก"] }];
  const close = T.closeGlosses({ en: "I eat rice.", words: ["ฉัน", "กิน", "ข้าว"], text: "ฉันกินข้าว" }, cards, 2, rnd);
  check(close.length === 2 && close.every((e) => ["I eat fish.", "He eats rice."].includes(e)), `sentence meanings offer the lines sharing most words (${close.join(" / ")})`);
  // GRM-9: every pattern word turns up in at least three other lines.
  const pool = T.examplePool("th");
  const lex = T.thaiLexicon();
  check(pool.some((x) => x.src === "pattern"), "pattern lines are in the example pool");
  for (const g of new Set(T.PATTERNS.flatMap((p) => p.ex.map((e) => e.gap)))) {
    const n = pool.filter((x) => x.src !== "pattern" && (lex.get(g)?.id ? x.words.some((w) => w.w === g) : x.words.map((w) => w.w).join("").includes(g))).length;
    check(n >= 3, `${g} is in ${n} lines outside the pattern deck`);
  }
  const kwaa = T.itemIndex().byId.get(T.thaiLexicon().get("กว่า").id);
  const ex = T.examplesFor(kwaa, "th", () => 2, 6);
  check(ex.length && ex.findIndex((x) => x.src === "pattern") !== 0, "a word page shows its other lines before pattern lines");
  // GRM-11: food counters and "this one / how many".
  const corral = T.corralFor("th");
  for (const c of ["แก้ว", "ขวด", "จาน", "ชิ้น", "คู่"]) check(corral.pens.some((p) => p[0] === c) && corral.items.filter((it) => it[3] === c).length >= 2, `the corral has a ${c} pen with two things in it`);
  eq(T.corralGroup(corral.pens, "แก้ว"), ["แก้ว", "ขวด", "จาน", "ชิ้น", "คู่"], "food counters sort among themselves");
  eq(T.corralGroup(corral.pens, "ตัว").length, 8, "the first eight pens stay together");
  for (let n = 0; n < 20; n += 1) {
    const it = corral.items[n % corral.items.length];
    const r = T.corralThisRound(it, corral.pens, rnd);
    check(r.opts.length === 4 && new Set(r.opts).size === 4 && r.opts.includes(r.answer) && r.answer === (r.how ? `${it[1]}กี่${it[3]}` : `${it[1]}${it[3]}นี้`), `this one / how many: ${r.answer}`);
  }
  const g4 = T.letterGate((() => { const s = {}; T.courseItems("th").filter((i) => i.level <= 4).forEach((i) => { s[i.id] = { stage: 1, next: 0 }; }); return s; })(), "th");
  const early = T.corralFor("th", g4);
  check(early.items.every((it) => early.pens.some((p) => p[0] === it[3])), "a thing waits for its pen's letters");
}

// Wave 4, PR 7 (0.70): Lao drills of its own (L14: LAO-7, LAO-8, LAO-9, LAO-10, LAO-11, RDG-10).
{
  let a7 = 7;
  const rnd = () => (a7 = (a7 * 16807) % 2147483647) / 2147483647;
  const lo = T.courseItems("lo");
  const allLo = Object.fromEntries(lo.map((i) => [i.id, { stage: 1 }]));
  const upToLo = (n) => Object.fromEntries(lo.filter((i) => i.level <= n).map((i) => [i.id, { stage: 1 }]));
  // LAO-10: the closed ua and short e/ae cards, one monkey spelling, one name for ◌ົ.
  for (const id of ["lo-v-ua-closed", "lo-v-e-closed"]) { const it = lo.find((i) => i.id === id); check(it && it.level === 5 && it.tier === "glyph", `${id} is a Level 5 Lao sign card`); }
  check(!T.GARDEN_ITEMS.some((i) => i.lo === "ລິງ") && T.GARDEN_ITEMS.some((i) => i.th === "ลิง" && i.lo === "ລີງ"), "the monkey is ລີງ everywhere");
  check(!T.BRIDGE_LAWS.some((l) => /mai kon\b/.test(JSON.stringify(l))), "◌ົ is called mai kong in every law");
  check(T.SCRIPT_SIGNS.length && lo.find((i) => i.id === "sym-paiyannoi")?.ttsLo !== "กรุงเทพ", "ຯ has its own Lao voice line");
  // LAO-11: five more laws, every word a course word in both scripts, and รถ is a loanword now.
  eq(T.BRIDGE_LAWS.length, 15, "fifteen Mekong laws");
  for (const id of ["r-loan", "thr", "taikhu", "silent-tail", "nyo"]) {
    const law = T.BRIDGE_LAWS.find((l) => l.id === id);
    check(law && law.words.length >= 2 && law.words.every((w) => T.courseIdOf(w.th, "th") && w.naive.length), `law ${id} uses course words, each with a naive slip`);
  }
  check(!JSON.stringify(T.BRIDGE_LAWS).includes("Law breaker"), "no word is filed as a law breaker any more");
  check(T.BRIDGE_LAWS.flatMap((l) => l.words).every((w) => w.naive.every(([x]) => x !== w.lo)), "no naive slip is the right answer");
  // LAO-7: the tone bridge table, from both engines.
  const rows = Object.fromEntries(T.toneBridgeRows().map((r) => [r.id, r]));
  const row = (id, th, lov) => eq([rows[id].th.join("/"), rows[id].lo.join("/")], [th, lov], `tone bridge: ${rows[id].label}`);
  row("mid-live", "mid", "lo_rising"); row("high-live", "rising", "lo_rising"); row("low-live", "mid", "lo_high");
  row("ek", "low", "lo_mid"); row("low-ek", "falling", "lo_mid"); row("tho", "falling/high", "lo_highfall"); row("high-tho", "falling", "lo_lowfall");
  row("dead-short", "low", "lo_high"); row("dead-long", "low", "lo_lowfall"); row("low-dead-short", "high", "lo_mid"); row("low-dead-long", "falling", "lo_highfall");
  const tw = T.toneBridgeWords();
  check(tw.length >= 100, `tone bridge has words for practice (${tw.length})`);
  check(tw.every((w) => rows[w.row].lo.includes(w.loTone) && rows[w.row].th.includes(w.thTone)), "every tone bridge word sits in its table row on both banks");
  check(new Set(T.toneBridgeRound(tw, rnd).map((w) => w.row)).size >= 6, "a tone bridge round spreads over the rows");
  const few = T.toneBridgeWords(T.bridgeAccess(upToLo(3), "lo").gate.ready);
  check(few.length < tw.length && few.every((w) => T.letterGate(upToLo(3), "lo").ready(w.th, w.lo)), "tone bridge words wait for their letters");
  eq(T.reactorLao({ cls: "mid", live: true, long: true, mark: "tri" }), null, "the Reactor has no Vientiane rule for ◌໊");
  eq(T.reactorLao({ cls: "low", live: true, long: true, mark: "none", hn: true }).tone, "lo_rising", "ຫ in front lifts a Lao sonorant to High class: Rising");
  eq(T.reactorLao({ cls: "low", live: false, long: false, mark: "none" }).tone, "lo_mid", "Low class, dead short is Mid in Vientiane");
  // LAO-9: the standard Lao shift page.
  const at = (ch) => { const k = T.keyFor(ch, "lo"); return k && [k.row, k.col, k.shift, !!k.digits]; };
  eq([at("໌"), at("ຼ"), at("ຣ"), at("ໜ"), at("ຽ"), at("ຫຼ"), at("໊"), at("໋"), at("₭"), at("ຯ"), at("ໆ"), at("ໝ")],
    [[0, 4, true, false], [0, 5, true, false], [1, 7, true, false], [1, 8, true, false], [1, 9, true, false], [1, 11, true, false], [2, 5, true, false], [2, 6, true, false], [3, 0, true, false], [3, 2, true, false], [3, 6, true, false], [3, 7, true, false]], "Lao shifted keys sit where the standard layout puts them");
  eq(T.KEYMAPS.lo.shift.map((r) => T.keysOf(r).length), T.KEYMAPS.lo.rows.map((r) => T.keysOf(r).length), "the Lao shift page lines up with the base rows");
  eq(at("໑"), [0, 0, false, true], "Lao digits are on their own page");
  // RDG-10: unspaced Lao splits into words.
  const seg = (t) => T.segmentLao(t).map((w) => (w.known ? w.text : `?${w.text}`)).join("|");
  eq(seg("ຂ້ອຍກິນເຂົ້າແລະດື່ມນ້ຳ"), "ຂ້ອຍ|ກິນ|ເຂົ້າ|ແລະ|ດື່ມ|ນ້ຳ", "segmentLao splits a real unspaced line");
  eq(seg("ຂ້ອຍ ກິນ ເຂົ້າ"), "ຂ້ອຍ|ກິນ|ເຂົ້າ", "spaces still break words");
  eq(seg("ລາຄາເທົ່າໃດ"), "ລາຄາ|ເທົ່າໃດ", "a sign question splits too");
  check(T.segmentLao("ໄປຕະຫຼາດ").every((w) => w.known && w.meaning && w.syllables.length), "known Lao words carry a meaning and syllables");
  const loCards = T.sentenceCards({ mode: "lo", course: lo, stageOf: () => 3 });
  check(loCards.length > 10 && loCards.every((c) => !/\s/.test(c.text)), "Lao sentence cards run their words together");
  check(T.examplePool("lo").every((e) => !/\s/.test(e.text)), "Lao example lines run their words together");
  eq(T.laoSpoken({ text: "ຂ້ອຍກິນ", words: ["ຂ້ອຍ", "ກິນ"] }), "ຂ້ອຍ ກິນ", "the voice still gets the words one by one");
  // LAO-8: Lao Sound it out and Tone in three taps.
  eq([T.composeSyllableLo("◌ັ", "ກ", "", "ນ"), T.composeSyllableLo("◌ຽ", "ຮ", "", "ນ"), T.composeSyllableLo("◌ົ", "ນ", "", "ກ"), T.composeSyllableLo("◌ວ", "ຄ", "", "ນ"), T.composeSyllableLo("◌ໍ", "ບ", "່")], ["ກັນ", "ຮຽນ", "ນົກ", "ຄວນ", "ບໍ່"], "Lao closed forms and mark order");
  check(T.LAO_DECODE_VOWELS.every((v) => T.laoSyllables(T.composeSyllableLo(v.open, "ກ")).length === 1 && (!v.closed || T.laoSyllables(T.composeSyllableLo(v.closed, "ກ", "", "ນ")).length === 1)), "every Lao vowel form makes one syllable, open and closed");
  const k1 = T.decodeKitLo(upToLo(1));
  check(k1.ready && k1.vowels.every((v) => v.id) && T.decodeReadyLo(upToLo(1)), "Lao Sound it out opens at Level 1");
  check(!T.decodeReadyLo({}), "and not before any letters");
  const kAll = T.decodeKitLo(allLo);
  const r15 = T.decodeRoundLo(kAll, 40, rnd);
  check(r15.length === 40 && r15.every((it) => { const p = T.laoSyllable(it.text); return p && p.tone === it.tone && it.roman && T.laoSyllables(it.text).length === 1 && ["none", "ek", "tho"].includes(p.mark); }), "Lao rounds are single syllables whose tone the Lao engine agrees on");
  check(r15.every((it) => !it.real || !it.real.loParts || it.real.loParts[0].tone === it.tone), "a real Lao word in a round has its own tone");
  check(T.decodeRoundLo(k1, 15, rnd).every((it) => it.real || [...it.text].every((c) => !/[ກ-ຮ]/.test(c) || k1.cons.includes(c))), "a made-up Level 1 syllable uses only letters met");
  check(T.decodeOptions("nyaa", rnd, null, true).includes("yaa") || T.decodeOptions("nyaa", rnd, null, true).length === 4, "Lao reading choices know ny from y");
  check(!T.decodeOptions("chaa", rnd, null, true).includes("jaa"), "Lao has no ch/j choice");
  eq(T.toolWaits({ srs: allLo, mode: "lo" }).decode, null, "Lao Sound it out is open in the Lao course");
  // LAO-8: the Lao sprint.
  const decksLo = T.sprintDecksLo(allLo, false, rnd);
  check(decksLo.every((d) => d.ready && d.items.every((x) => x.text && x.answer && x.audio && !/[ก-๛]/.test(x.text))), "every Lao sprint deck is ready on the whole course, all in Lao letters");
  check(decksLo.find((d) => d.id === "letters").items.every((x) => x.answer === (T.LAO_INITIAL[x.text] || "silent")), "Lao letters answer with their sound");
  check(decksLo.find((d) => d.id === "marks").items.every((x) => T.TONES[x.answer]?.lao), "Lao marked syllables answer with Vientiane tones");
  check(new Set(decksLo.find((d) => d.id === "vowels").items.map((x) => x.answer)).size >= 20, "Lao vowels keep their lengths apart");
  check(T.sprintReadyLo(upToLo(1)) && !T.sprintReadyLo({}), "the Lao sprint opens with four Lao letters");
  eq(T.toolWaits({ srs: allLo, mode: "lo" }).sprint, null, "the sprint is open in the Lao course");
  eq(T.toolWaits({ srs: allLo, mode: "lo" }).passport, "Thai only for now", "the passport stays Thai for now");
}

// Wave 4, PR 8 (0.71): listening beyond syllables and better speaking feedback (H5, H6).
{
  let seed = 20261130;
  const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
  const jit = (a) => (rnd() - 0.5) * 2 * a;
  const TONES5 = ["mid", "low", "falling", "high", "rising"];
  // EAR-10: phrase trials never repeat the last one, and the rising/high alternative is only on the listed words.
  const trials = T.phraseTrials();
  check(trials.length > 20, `phrase trials exist (${trials.length})`);
  check(trials.every((p) => !p.alt || (p.alt === "high" && p.tone === "rising" && T.PHRASE_ALT_HIGH.has(p.word))), "only ฉัน, ไหม and เขา may be heard as High in a line");
  let prev = null;
  const used = new Set();
  let repeats = 0;
  for (let k = 0; k < 60; k += 1) { const p = T.pickPhraseTrial(trials, {}, used, prev?.key, rnd); if (prev && p.key === prev.key) repeats += 1; used.add(p.word); prev = p; }
  eq(repeats, 0, "the phrase mix never plays the same line twice in a row");
  const weak = { tones: { falling: [1, 10] }, recent: { falling: "00000" } };
  const picks = Array.from({ length: 200 }, () => T.pickPhraseTrial(trials, weak, new Set(), null, rnd).tone);
  check(picks.filter((t) => t === "falling").length > 200 / 5, "a tone you miss comes up more than its share");
  // EAR-11: "Which line?" pairs differ in one word, by tone only.
  const pairs = T.sentencePairs();
  check(pairs.length >= 20, `sentence pairs exist (${pairs.length})`);
  check(pairs.every((p) => p.twinTone !== p.realTone && p.real.length === p.twin.length && p.twin.filter((w, k) => w.w !== p.real[k].w).length === 1 && p.twin[p.slot].swapped), "each twin swaps one word for one with another tone");
  check(T.EAR_DECKS.some((d) => d.id === "pairs"), "Ear Dojo has the Which line? deck");
  // PRD-2: a take is heard as the tone it follows, and a monotone passes only Mid.
  for (const tone of TONES5) {
    const r = T.scoreShadow(tone, { st: T.targetSt(tone, 30).map((x) => x * 0.8 + jit(0.3)) });
    check(r.heard === tone && r.pass, `a ${tone} take is heard as ${r.heard} and passes`);
    const flat = T.scoreShadow(tone, { st: Array(30).fill(0) });
    check(tone === "mid" ? flat.pass : !flat.pass, `a monotone ${tone === "mid" ? "passes" : "fails"} ${tone} (heard ${flat.heard}, ${flat.score})`);
  }
  check(T.fitError(T.targetSt("high", 24), T.targetSt("high", 24).map((x) => -x)) > T.fitError(T.targetSt("high", 24), T.targetSt("high", 24).map((x) => x * 0.6)), "a squeezed take fits better than an upside-down one");
  // PRD-3: correct dialogue takes pass; random tones pass fewer than 20% of lines.
  const lines = T.SHADOW_DIALOGUES.flatMap((d) => d.lines);
  const take = (tones) => tones.flatMap((t) => T.targetSt(t, 8 + Math.floor(rnd() * 6)).map((x) => x * (0.7 + rnd() * 0.4) + jit(0.3)));
  let good = 0;
  let bad = 0;
  let n = 0;
  for (let k = 0; k < 5; k += 1) lines.forEach((line) => {
    if (T.scorePhrase(line, { st: take(line.tones) }).pass) good += 1;
    const rt = line.tones.map(() => TONES5[Math.floor(rnd() * 5)]);
    if (rt.join() === line.tones.join()) return;
    n += 1;
    if (T.scorePhrase(line, { st: take(rt) }).pass) bad += 1;
  });
  check(good >= lines.length * 5 * 0.85, `correct dialogue takes pass (${good} of ${lines.length * 5})`);
  check(bad < n * 0.2, `random tones pass under 20% of lines (${bad} of ${n})`);
  check(lines.every((line) => !T.scorePhrase(line, { st: Array(line.tones.length * 10).fill(0) }).pass), "no line passes said flat");
  // PRD-4: a quiet, creaky voice is still heard; noise is not.
  const sr = 48000;
  const voice = (hz, amp) => { let ph = 0; return Float32Array.from({ length: 2048 }, () => { ph += (2 * Math.PI * hz * (1 + jit(0.02))) / sr; return amp * (Math.sin(ph) + 0.5 * Math.sin(2 * ph) + 0.3 * Math.sin(3 * ph)); }); };
  let heard = 0;
  for (let k = 0; k < 60; k += 1) { const g = T.detectPitch(voice(110, 0.008), sr); if (g && Math.abs(g - 110) / 110 < 0.05) heard += 1; }
  check(heard >= 55, `a quiet 110 Hz voice with jitter is heard at 48 kHz (${heard} of 60)`);
  let fake = 0;
  for (let k = 0; k < 200; k += 1) if (T.detectPitch(Float32Array.from({ length: 2048 }, () => jit(0.02)), sr)) fake += 1;
  eq(fake, 0, "white noise is never voiced");
  const fr = [...Array(10)].map((_, k) => ({ t: k * 30, hz: 150, rms: 0.05 })).concat([{ t: 300, hz: 140, rms: 0.004 }]);
  T.gateTake(fr);
  check(fr[10].hz === null && fr[0].hz === 150, "frames far quieter than the take lose their pitch");
  const said = (quiet) => [...Array(10)].map((_, k) => ({ t: k * 30, hz: 150 })).concat([...Array(quiet)].map((_, k) => ({ t: 300 + k * 30, hz: null })));
  check(T.takeFinished(said(25)) && !T.takeFinished(said(10)) && !T.takeFinished([...Array(40)].map((_, k) => ({ t: k * 30, hz: null }))), "a take stops after 700 ms of quiet, once you've spoken");
  check(T.takeCap(9) > 5250 && T.takeCap(1) >= 3000, "a long line gets more time than before");
  // PRD-5: your take is trimmed to the voice and lifted to about -3 dB.
  const d = new Float32Array(16000);
  for (let i = 4000; i < 8000; i += 1) d[i] = 0.05 * Math.sin(i / 5);
  const plan = T.levelPlan(d, 16000);
  check(Math.abs(plan.start - 0.15) < 0.01 && Math.abs(plan.dur - 0.45) < 0.01 && plan.gain === 12, "a quiet take starts 100 ms before the voice and is lifted (at most 12x)");
  d[5000] = 0.9;
  check(Math.abs(T.levelPlan(d, 16000).gain - 0.708 / 0.9) < 1e-6, "a loud take is turned down to -3 dB");
  eq(T.levelPlan(new Float32Array(100), 16000), null, "silence has no plan");
  // PRD-11: a recording's contour, the tutor line and the Lao check.
  const glide = new Float32Array(16000 * 0.9);
  let ph = 0;
  for (let i = 0; i < glide.length; i += 1) {
    const tt = i / 16000;
    if (tt < 0.2 || tt > 0.7) continue;
    const hz = 200 * 2 ** ((-8 * (tt - 0.2) / 0.5) / 12);
    ph += (2 * Math.PI * hz) / 16000;
    glide[i] = 0.3 * Math.sin(ph);
  }
  const seg = T.contourOf(glide, 16000);
  check(seg && seg.st[seg.st.length - 1] - seg.st[0] < -5, `a falling recording measures as falling (${seg && (seg.st[seg.st.length - 1] - seg.st[0]).toFixed(1)} st)`);
  eq(seg && T.scoreShadow("falling", seg).heard, "falling", "and is heard as Falling");
  eq(T.tutorShape(T.targetSt("rising", 30), T.targetSt("rising", 30)), 100, "a take shaped like the tutor's scores 100");
  check(T.tutorShape(T.targetSt("rising", 30), T.targetSt("rising", 30).map((x) => -x)) < 60, "an upside-down take scores low against the tutor");
  const lo = T.laoToneMismatches([{ id: "a", tone: "lo_high", seg: { st: T.targetSt("lo_highfall", 24) } }, { id: "b", tone: "lo_rising", seg: { st: T.targetSt("lo_rising", 24) } }, { id: "c", tone: "lo_mid", seg: null }]);
  check(lo.length === 1 && lo[0].id === "a" && lo[0].heard === "lo_highfall", "the Lao check lists a recording that sounds like another Vientiane tone");
  // PRD-6: production say cards carry their tones and are pitch-checked (Thai only).
  const th = T.courseItems("th");
  const srsAll = Object.fromEntries(th.map((i) => [i.id, { stage: 3 }]));
  const cards = T.prodCards(th, srsAll, "th");
  check(cards.length > 300 && cards.every((c) => c.tones?.length && c.syl?.length === c.tones.length), "every Thai production card knows its tones and syllables");
  check(T.prodCards(T.courseItems("lo"), srsAll, "lo").every((c) => !c.tones), "Lao production cards stay self-graded");
  const frames = (tones, hz = 150) => tones.flatMap((t, s) => T.targetSt(t, 12).map((st, k) => ({ t: (s * 12 + k) * 30, hz: hz * 2 ** (st / 12) })));
  const rice = cards.find((c) => c.word === "ข้าว");
  eq(T.prodPitchCheck(rice, frames(["falling"]))?.pitch, "pass", "a falling ข้าว passes the pitch check");
  const flatRice = T.prodPitchCheck(rice, frames(["mid"]));
  check(flatRice.pitch === "fail" && /sounded like Mid; the word is Falling/.test(flatRice.text), `a flat ข้าว is "${flatRice.text}"`);
  eq(T.prodPitchCheck(rice, [])?.pitch, "none", "no voice, no verdict");
  const two = cards.find((c) => c.tones.length === 2 && c.tones[0] !== c.tones[1]);
  eq(T.prodPitchCheck(two, frames(two.tones))?.pitch, "pass", `${two.word} said with its tones passes`);
  const ag = T.prodAgreement([{ track: "produce", dir: "say", self: 3, pitch: "pass" }, { track: "produce", dir: "say", self: 3, pitch: "fail" }, { track: "produce", dir: "say", self: 1, pitch: "fail" }, { track: "produce", dir: "say", self: 3, pitch: "none" }]);
  check(ag.n === 2 && ag.agreed === 1, "the Ledger counts how often the pitch check agreed with Said it");
  // PRD-7: the daily cap is what's left, and past it "keep going" opens what's still due.
  const now = Date.UTC(2026, 10, 30, 12);
  const day = T.todayKey(now);
  const deck = Object.fromEntries(cards.slice(0, 15).map((c) => [c.id, { stage: 1, next: now - 1000 }]));
  eq(T.prodSession(cards, { ...deck, __day: { day, n: 8 } }, now).queue.length, 2, "with 8 done today, 2 more");
  const capped = T.prodSession(cards, { ...deck, __day: { day, n: 10 } }, now);
  check(capped.queue.length === 0 && capped.over === 15, "with 10 done, nothing more opens by itself, and 15 still due are counted");
  eq(T.prodSession(cards, { ...deck, __day: { day, n: 12 } }, now, { more: true }).queue.length, T.PROD_DAILY, "keep going opens the due cards, ten at a time");
  // PRD-8: tiles test the spelling choices: same-sound consonants and long/short vowels.
  let withPartner = 0;
  let gotPartner = 0;
  th.filter((i) => i.tier !== "glyph").forEach((i) => {
    const need = [...T.prodNorm(i.th)];
    const cons = T.prodPartners(need, "th", "cons");
    if (!cons.length) return;
    withPartner += 1;
    const tiles = T.prodTiles(i.th, "th", rnd).map((x) => x.ch);
    if (cons.some(([, x]) => tiles.includes(x))) gotPartner += 1;
  });
  eq(gotPartner, withPartner, `every word with a same-sound partner gets one as a tile (${withPartner})`);
  const sala = T.prodTiles("ศาลา", "th", rnd).map((x) => x.ch);
  check(["ส", "ษ", "ซ"].some((x) => sala.includes(x)), "ศาลา offers another s");
  eq(T.prodSlip("สาลา", "ศาลา", "th")?.kind, "cons", "ส for ศ is named as the same sound");
  eq(T.prodSlip("ดิ", "ดี", "th")?.kind, "vowel", "a short vowel for a long one is named");
  eq(T.prodSlip("ข่าว", "ข้าว", "th")?.kind, "mark", "a swapped tone mark is named");
  eq(T.prodSlip("กิน", "ข้าว", "th"), null, "an unrelated build names nothing");
  const loTiles = T.prodTiles("ໄປ", "lo", rnd).map((x) => x.ch);
  check(loTiles.includes("ໃ"), "Lao ໄ offers ໃ as a tile");
}

// Wave 4, PR 9 (0.72): a tracer that can't be fooled, memory writing counts, the S Pen canvas (W1-W3).
{
  const S = T.TRACE_SIZE;
  const DAYMS = 86400e3;
  const line = (x0, y0, x1, y1, n = 30) => Array.from({ length: n + 1 }, (_, k) => [x0 + ((x1 - x0) * k) / n, y0 + ((y1 - y0) * k) / n]);
  // A made-up letter: a bowl (left wall, floor, right wall). Its lookalike adds a flag on the right.
  const bowl = [[...line(110, 120, 110, 220), ...line(110, 220, 210, 220), ...line(210, 220, 210, 120)]];
  const flag = [line(210, 120, 245, 95, 12)];
  const glyphOf = (st) => T.strokeMask(st, S, 18);
  const A = glyphOf(bowl);
  const B = glyphOf([...bowl, ...flag]);
  const grow = (m, r) => T.dilateMask(m, S, r);
  const looksFor = (G, L) => { const Ld = grow(L, 13); const Gd = grow(G, 13); const own = G.map((v, i) => (v && !Ld[i] ? 1 : 0)); const foreign = L.map((v, i) => (v && !Gd[i] ? 1 : 0)); return { own, foreign }; };
  const score = (G, L, strokes, extra = {}) => {
    const box = T.maskBox(G, S);
    return T.traceScore({ G, T: grow(G, 13), U: T.strokeMask(strokes, S, 22), looks: [{ g: "B", ...looksFor(G, L) }], pathRatio: T.strokeLength(strokes) / box.length, ...extra });
  };
  const right = score(A, B, bowl);
  check(right.score >= 85 && !right.notes.length, `the right letter traced scores ${right.score} with no notes`);
  const lookA = score(A, B, [...bowl, ...flag]);
  check(lookA.score <= 49 && lookA.notes.some((n) => n.kind === "lookalike"), `writing the lookalike (an extra flag) can't pass (${lookA.score})`);
  const lookB = score(B, A, bowl);
  check(lookB.score <= 49 && lookB.notes.some((n) => n.kind === "lookalike"), `leaving out the letter's own flag can't pass (${lookB.score})`);
  const zig = [Array.from({ length: 40 }, (_, k) => [100 + (k % 2) * 120, 110 + k * 2.8])];
  const scrib = score(A, B, zig);
  check(scrib.score <= 60 && scrib.notes.some((n) => n.kind === "scribble"), `a scribble over the box can't pass (${scrib.score})`);
  const palm = T.traceScore({ G: A, T: grow(A, 13), U: T.strokeMask([line(20, 20, 40, 40)], S, 60), startOk: false, dir: -1, lifts: 3 });
  check(palm.score >= 0 && palm.score <= 100, `the score stays between 0 and 100 (${palm.score})`);
  // WRT-4: writing from memory off-centre and smaller is moved onto the letter before scoring.
  const box = T.maskBox(A, S);
  const off = bowl.map((st) => st.map(([x, y]) => [x * 0.8 + 50, y * 0.8 + 10]));
  const raw = T.traceScore({ G: A, T: grow(A, 13), U: T.strokeMask(off, S, 22) }).score;
  const moved = T.traceScore({ G: A, T: grow(A, 13), U: T.strokeMask(T.normalizeStrokes(off, box, box.strokeW), S, 22) }).score;
  check(raw < 60 && moved >= 85, `a well-formed letter off-centre scores ${raw} as drawn, ${moved} once moved onto the letter`);
  check(Math.abs(box.strokeW - 18) < 4, `the letter's stroke width is measured (${box.strokeW.toFixed(1)})`);
  // WRT-8: direction along the letter, and pen lifts.
  const dist = new Float32Array(S * S).fill(-1);
  for (let i = 0; i < S * S; i += 1) if (A[i]) dist[i] = 0;
  // Distance along the bowl: down the left wall, along the floor, up the right wall.
  for (let y = 0; y < S; y += 1) for (let x = 0; x < S; x += 1) { const i = y * S + x; if (!A[i]) continue; dist[i] = x < 120 ? y - 120 : x > 200 ? 100 + 100 + (220 - y) : 100 + (x - 110); }
  const field = { S, dist };
  const near = T.nearestInk(A, S);
  check(T.strokeDirection(bowl, field, near) > 0.9, "written from the head, the strokes run along the letter");
  check(T.strokeDirection(bowl.map((st) => [...st].reverse()), field, near) < 0, "written backwards, they run against it");
  eq(T.maskPieces(T.strokeMask([line(20, 20, 60, 20), line(200, 200, 240, 200)], S, 10), S), 2, "two separate pieces of ink are two pieces");
  eq(T.maskPieces(A, S), 1, "one bowl is one piece");
  const dabs = score(A, B, bowl[0].filter((_, k) => k % 10 === 0).map((p) => [p, [p[0] + 3, p[1] + 3]]), { lifts: 5 });
  check(dabs.notes.some((n) => n.kind === "lifts"), "many dabs are flagged as pen lifts");
  check(/backwards/.test(T.traceNoteText({ kind: "direction" }, "ด", "th")) && /ค/.test(T.traceNoteText({ kind: "lookalike", g: "ค" }, "ด", "th")), "the notes say what went wrong");
  check(T.traceLookalikes("ด", "th").includes("ค") && T.traceLookalikes("ด", "th").includes("ต"), "ด is checked against ค and ต");
  check(T.traceLookalikes("ພ", "lo").includes("ຜ"), "Lao ພ is checked against ຜ");
  eq(T.traceTolerance("ข", "ช"), 6, "ข and ช differ by a small flag, so the tolerance is tight");
  // W2 (SRS-9, WRT-6, WRT-7): new letters aren't due; a first clean trace starts the track for tomorrow.
  const now = Date.UTC(2026, 10, 30, 12);
  const targets = T.traceTargets("th");
  const srsW = { [targets[0].id]: { stage: 2 }, [targets[1].id]: { stage: 2 }, [targets[2].id]: { stage: 2, write: { S: 1, D: 5, last: now - 3 * DAYMS } } };
  eq(T.writeDue(srsW, "th", now).map((t) => t.id), [targets[2].id], "only letters with a write track come due");
  eq(T.writeNew(srsW, "th").map((t) => t.id), [targets[0].id, targets[1].id], "started letters with no write track are new");
  const fw = T.firstWrite(now);
  check(T.writeDueAt(fw) - now < 1 * DAYMS && T.writeDueAt(fw) - now > 6 * 3600e3, "a first clean trace makes the letter due for Memory Writer within a day");
  const started = Object.fromEntries(targets.slice(0, 6).map((t) => [t.id, { stage: 2 }]));
  const newDay = [0, 1, 2, 3, 4, 5].map((d) => T.todayPractice({ srs: started, mode: "th", bridgeSched: {}, log: {}, now: now + d * DAYMS })).find((p) => p?.kind === "trace");
  check(newDay && /^Trace new letters/.test(newDay.label) && / new$/.test(newDay.note), `with nothing due the step traces new letters (${newDay?.label} · ${newDay?.note})`);
  const dueSrs = { ...started };
  targets.slice(0, 3).forEach((t) => { dueSrs[t.id] = { stage: 2, write: { S: 1, D: 5, last: now - 5 * DAYMS } }; });
  const dueDay = [0, 1].map((d) => T.todayPractice({ srs: dueSrs, mode: "th", bridgeSched: {}, log: {}, now: now + d * DAYMS })).find((p) => p?.kind === "trace");
  check(dueDay && /^Write 3 letters from memory/.test(dueDay.label), `with letters due the step writes from memory (${dueDay?.label})`);
  // WRT-10: the phone keyboard box keeps what matches; a wrong letter or a backspace is a miss.
  const tgt = [..."ข้าว"];
  eq(T.phoneStep("", "ข", tgt), { typed: "ข", added: 1, miss: false, bad: null }, "a right letter is kept");
  eq(T.phoneStep("ข", "ข่", tgt), { typed: "ข", added: 0, miss: true, bad: "่" }, "a wrong tone mark is dropped and counted");
  eq(T.phoneStep("ข้", "ข", tgt).miss, true, "a backspace counts as a miss");
  eq(T.phoneStep("ข้", "ข้าว", tgt), { typed: "ข้าว", added: 2, miss: false, bad: null }, "a keyboard that types two letters at once is fine");
  check(T.DEFAULT_PREFS.penOnly === false, "pen-only starts off until an S Pen touches the square");
}

// Wave 4, PR 10 (0.73): not by colour alone, and a shorter Learn tab (M4, M6).
{
  // Timers (A11Y-12): Relaxed doubles a drill's time, Off has no limit.
  eq(T.timerSeconds(60, "normal"), 60, "a normal sprint is a minute");
  eq(T.timerSeconds(60, "relaxed"), 120, "a relaxed sprint is two minutes");
  check(T.timerSeconds(14, "off") === Infinity, "with timers off a Ride stop never times out");
  eq(T.loadPrefs({ timers: "fast" }).timers, "normal", "an unknown timer setting falls back to Normal");
  eq(T.loadPrefs({}).timers, "normal", "timers default to Normal");
  eq(T.loadPrefs({}).tonePatterns, false, "tone patterns are off by default");
  // A relaxed or untimed sprint keeps letter speeds but sets no best, ghost or fluent day.
  const before = { best: { "c:see": 20 }, ghost: { "c:see": [1, 2] }, days: {}, fluent: {}, runs: 3 };
  const untimed = T.sprintRecord(before, { deck: "c", mode: "see", score: 50, misses: 0, times: [1], speed: { ก: { ms: 800, n: 1 } }, day: "2026-11-30", target: 30, timed: false });
  eq(untimed.best["c:see"], 20, "an untimed run doesn't set a best");
  eq(untimed.ghost["c:see"], [1, 2], "an untimed run doesn't replace the ghost");
  check(!untimed.fluent.c, "an untimed run doesn't count as a fluent day");
  check(!untimed.days.c, "an untimed run doesn't go on the daily-best chart");
  eq(untimed.speeds["c:see"].ก.ms, 800, "an untimed run still keeps letter speeds");
  eq(untimed.runs, 4, "an untimed run still counts as a run");
  const timed = T.sprintRecord(before, { deck: "c", mode: "see", score: 50, misses: 0, times: [1], speed: {}, day: "2026-11-30", target: 30 });
  check(timed.best["c:see"] === 50 && timed.fluent.c?.includes("2026-11-30"), "a normal run sets the best and a fluent day");
  // Language tags (A11Y-10).
  const lo = T.scriptProps("lo");
  check(lo.lang === "lo" && lo.translate === "no" && /Noto Serif Lao/.test(lo.style.fontFamily), "scriptProps tags Lao, stops page translation and sets the font");
  check(/Kanit/.test(T.scriptProps("th", "street").style.fontFamily), "scriptProps uses the street face when asked");
  // Tone patterns (A11Y-7): five tones, five line styles.
  eq(new Set(Object.values(T.TONE_DECOR)).size, 5, "each tone has its own line style");
  eq(T.toneDecor("rising").textDecorationStyle, "wavy", "rising is wavy");
  // One home per tool (IA-8, IA-9).
  eq(T.LEARN_PARTS.map((x) => x.id), ["path", "garden", "decks"], "Learn has Path, Garden and Decks");
  check(!T.READ_TABS.some((x) => T.READ_MOVED.has(x.id)), "Read no longer holds the timed drills");
  for (const [id, group] of [["slicer", "Read faster"], ["fonts", "Script"], ["ride", "Read faster"]]) check(T.PRACTICE_TOOLS.some((t) => t.id === id && t.group === group && t.tab === "lab" && t.sub === id && t.intro), `${id} lives in Practice → ${group} with an intro`);
  eq(T.PRACTICE_TOOLS.find((t) => t.id === "ride").level, T.STREET_LEVEL, "Ride the line stays hidden until its level");
  eq(new Set(T.PRACTICE_TOOLS.map((t) => t.id)).size, T.PRACTICE_TOOLS.length, "no tool is listed twice");
  // Pixel-sized text ignored the Text size setting (A11Y-9).
  const src = readFileSync(join(root, "SuvarnaKani.jsx"), "utf8");
  check(!/text-\[1[0-3]px\]/.test(src), "no pixel-sized text classes are left");
  const fakeButtons = [...src.matchAll(/role="button"/g)].map((m) => src.slice(m.index, m.index + 500));
  check(fakeButtons.every((t) => /tabIndex=\{0\}/.test(t) && /onKeyDown=/.test(t)), "every role=button can be reached and pressed from a keyboard");
}

// Wave 4, PR 11 (0.74): best streak, mends, weekly lamps, what moved up (G8).
{
  const now = new Date(2026, 10, 30, 12).getTime(); // a Monday
  const k = (n) => T.todayKey(T.calendarDay(now, -n));
  const days = (from, to, extra = {}) => Object.fromEntries(Array.from({ length: to - from + 1 }, (_, i) => [k(from + i), { reviews: 5, ...extra }]));
  // Best streak: the longest run in the log, even after it broke.
  const log = { ...days(1, 3), ...days(10, 49) }; // 40 days, a gap, then 3
  eq(T.longestStreak(log), 40, "the best streak is the longest run, after it broke");
  eq(T.computeStreak(log, now, null), 3, "the current streak is only the new run");
  eq(T.longestStreak({}), 0, "no log, no best streak");
  // Mends: one per 30 study days, at most 2 kept.
  eq(T.earnMends(undefined, 29), { n: 0, earned: 0 }, "no mend before 30 study days");
  eq(T.earnMends({ n: 0, earned: 0 }, 30).n, 1, "a mend at 30 study days");
  eq(T.earnMends({ n: 2, earned: 2 }, 95), { n: 2, earned: 3 }, "never more than two kept");
  const had = { n: 1, earned: 1 };
  check(T.earnMends(had, 45) === had, "nothing changes between mends");
  // A two-day break after a 20-day run can be mended; a one-day break is the free rest day.
  const broke = days(3, 22);
  const offer = T.mendOffer(broke, now, null);
  check(offer && offer.days.length === 2 && offer.days[0] === k(2) && offer.days[1] === k(1), "the two missed days are offered, oldest first");
  eq(offer?.streak, 20, "a mend gives the 20-day run back");
  eq(offer?.before, 0, "without it the streak is 0");
  eq(T.mendOffer(days(2, 21), now, null), null, "one missed day is already the free rest day");
  eq(T.mendOffer(days(5, 30), now, null), null, "four missed days can't be mended");
  eq(T.mendOffer(days(3, 6), now, null), null, "a run under a week isn't offered a mend");
  const mended = { ...broke, ...Object.fromEntries(offer.days.map((d) => [d, { rest: 1 }])) };
  eq(T.computeStreak(mended, now, null), 20, "mended days count as rest");
  eq(T.dayNames(["2026-11-28", "2026-11-29"]), "Sat and Sun", "mended days are named");
  // Weekly lamps: Monday to Sunday, lit by a full plan.
  const wed = new Date(2026, 11, 2, 12).getTime();
  const wk = T.weekLamps({ "2026-11-30": { reviews: 3, planDone: 1 }, "2026-12-01": { reviews: 2 } }, wed);
  eq(wk.days.map((d) => (d.done ? "L" : d.active ? "d" : d.future ? "f" : ".")).join(""), "Ld.ffff", "lit Monday, dim Tuesday, Wednesday today, the rest ahead");
  eq(wk.week, "2026-11-30", "the week starts on Monday");
  const full = (mon) => Object.fromEntries([0, 1, 2, 3, 4].map((i) => [T.todayKey(T.calendarDay(mon, i)), { reviews: 1, planDone: 1 }]));
  const twoWeeks = { ...full(new Date(2026, 10, 23, 12).getTime()), ...full(new Date(2026, 10, 30, 12).getTime()) };
  eq(T.weeksAtGoal(twoWeeks, 5, new Date(2026, 11, 6, 12).getTime()), 2, "two weeks in a row at five full days");
  eq(T.weeksAtGoal(twoWeeks, 6, new Date(2026, 11, 6, 12).getTime()), 0, "not at a goal of six");
  // Milestones each have a title, and the goal is kept in range.
  check(T.STREAK_MILESTONES.every((n) => T.STREAK_TITLES[n]), "every streak milestone has its own title");
  eq(new Set(Object.values(T.STREAK_TITLES)).size, Object.keys(T.STREAK_TITLES).length, "no two milestones share a title");
  eq(T.loadPrefs({ weeklyGoal: 12 }).weeklyGoal, 7, "the weekly goal is at most 7");
  eq(T.loadPrefs({ weeklyGoal: "x" }).weeklyGoal, 5, "a broken weekly goal falls back to 5");
}

// Wave 4, PR 12 (0.75): sprint records, real-world decks, reading speed, passport refresh (G9).
{
  const DAY = 864e5;
  const decks = T.sprintDecks({}, true, () => 0.3);
  const deck = (id) => decks.find((d) => d.id === id);
  // Real-world decks: Thai only, beside the ladder, open once Letters is fluent.
  check(["signs", "numbers", "loans"].every((id) => deck(id)?.side && deck(id).ready), "Signs, Numbers and Loanwords decks are ready with every letter");
  check(T.sprintDecksLo({}, true).every((d) => !d.side), "the Lao sprint has no Thai-only decks");
  // Everyday lines (0.90): every word of every line has a reading and a meaning, and the line's own word stays whole.
  {
    const parts = T.wordList().map((w) => [w, T.lineParts(w.ex, w)]);
    eq(parts.flatMap(([w, p]) => p.filter((x) => !x.meaning || !x.roman).map((x) => `${x.text} in ${w.ex}`)), [], "no word in a line without its reading and meaning");
    check(parts.every(([w, p]) => p.map((x) => x.text).join("") === w.ex.replace(/[^ก-๛]/g, "")), "the parts are the whole line");
    eq(T.lineParts("ไม่ต้องห่อ", T.wordList().find((w) => w.th === "ไม่ต้อง")).map((x) => x.text), ["ไม่ต้อง", "ห่อ"], "ไม่ต้อง stays whole");
  }
  // Meanings (0.89): the words you've met in Words or with their letters.
  {
    const w = T.wordList(), rec = { n: 0, due: 0, last: 0, t0: 0, ok: 2, miss: 0, dir: "hear" };
    const met = (n) => Object.fromEntries(w.slice(0, n).map((x) => [x.th, rec]));
    const at = (n, srs = {}) => T.sprintDecks(srs, false, () => 0.3, met(n)).find((d) => d.id === "meanings");
    eq([at(0).ready, at(7).ready, at(8).ready, at(8).items.length], [false, false, true, 8], "Meanings opens with 8 words met");
    check(T.sprintOpen(T.sprintDecks({}, false, () => 0.3, met(8)), {}, false).has("meanings"), "and needs no letters at all");
    eq(T.sprintSessionDeck(T.sprintDecks({}, true, () => 0.3), new Set(["letters", "meanings"]), {})?.id, "letters", "the daily sprint still starts with Letters");
    const it = at(8).items[0];
    check(it.sub && !T.sprintDecks(Object.fromEntries(T.courseItems("th").filter((i) => i.tier === "glyph").map((i) => [i.id, { stage: 1 }])), false, () => 0.3, met(8)).find((d) => d.id === "meanings").items[0].sub, "its reading shows only while its letters are new");
    ["see", "hear"].forEach((m) => { const o = T.sprintOptions(at(8), it, m, () => 0.4); eq([o.length, o.filter((x) => x.right).map((x) => x.label)], [4, [it.answer]], `${m}: four meanings, one right`); });
    const st = { onboarded: true, srs: {}, log: { "2026-12-22": { words: 6 } }, words: met(3) };
    eq(T.readBackup(JSON.stringify(T.makeBackup(st))).state.words, met(3), "a backup carries Words");
    check(T.sanitizeState({ srs: {}, words: [] }).problems.includes("words"), "a damaged Words map is named and dropped");
  }
  eq([...T.sprintOpen(decks, {}, false)], ["letters", "meanings"], "Letters opens at first, and Meanings, which waits for no letters (0.89)");
  const fluentLetters = T.sprintOpen(decks, { fluent: { letters: ["2026-11-01", "2026-11-02"] } }, false);
  check(["vowels", "signs", "numbers", "loans"].every((id) => fluentLetters.has(id)) && !fluentLetters.has("marks"), "fluent Letters opens Vowels and the real-world decks, not Tone marks");
  const signs = deck("signs");
  check(signs.items.length >= 25 && signs.items.every((x) => x.card && x.face && /^[ก-ฮะ-ฺเ-๎]+$/.test(x.text)), "sign words carry their sign's card and font, and no digits");
  check(signs.items.some((x) => x.text === "ทางออก" && x.answer === "exit"), "ทางออก is on the sign deck as exit");
  eq(new Set(signs.items.map((x) => x.text)).size, signs.items.length, "each sign word is on the deck once");
  const opts = T.sprintOptions(signs, signs.items[0], "see", () => 0.4);
  check(opts.length === 4 && opts.filter((o) => o.right).length === 1 && new Set(opts.map((o) => o.label)).size === 4, "a sign card has four different meanings, one right");
  const nums = deck("numbers");
  check(nums.items.every((x) => [...x.text].every((c) => "๐๑๒๓๔๕๖๗๘๙".includes(c)) && T.thaiNumeral(Number(x.answer)) === x.text), "number cards are Thai digits answered with their value");
  check(nums.items.find((x) => x.answer === "350")?.audio === "สามร้อยห้าสิบ", "Hear it says the number in Thai");
  eq(T.sprintNumberItems({ "n-1": { stage: 1 }, "n-0": { stage: 1 } }).map((x) => x.answer), ["10", "100", "1000"], "only numbers written with met digits");
  check(deck("loans").items.every((x) => x.text && x.answer && x.key.startsWith("ln:")), "loanword cards answer with the English word");
  // Hard mode keeps its own best and ghost; recent runs feed the ghost picker.
  let sp = T.sprintRecord({}, { deck: "letters", mode: "see", score: 30, misses: 1, times: [1, 2], target: 40 });
  sp = T.sprintRecord(sp, { deck: "letters", mode: "see", score: 22, misses: 1, times: [1], target: 40, hard: true });
  eq(sp.best, { "letters:see": 30, "letters:see:hard": 22 }, "a hard run sets its own best and leaves the normal one");
  eq(T.sprintRecordKey("letters", "see", true), "letters:see:hard", "hard mode has its own record key");
  for (let i = 0; i < 20; i += 1) sp = T.sprintRecord(sp, { deck: "letters", mode: "see", score: 10, misses: 0, times: [1], target: 40, at: i });
  eq(sp.recent["letters:see"].length, T.SPRINT_RECENT, "only the last 14 runs are kept");
  const untimed = T.sprintRecord({}, { deck: "letters", mode: "see", score: 50, misses: 0, times: [1], target: 40, timed: false });
  check(!untimed.recent?.["letters:see"] && !untimed.best?.["letters:see"], "an untimed run sets no best and no recent run");
  const now = Date.now();
  let st = T.sprintRecord({}, { deck: "letters", mode: "see", score: 40, misses: 0, times: [9], target: 40, at: now - 20 * DAY });
  for (let i = 0; i < 5; i += 1) st = T.sprintRecord(st, { deck: "letters", mode: "see", score: 30 + i, misses: 0, times: [i], target: 40, at: now - (5 - i) * 1000 });
  const g = T.sprintGhost(st, "letters:see", null, now);
  check(g.stale && g.choice === "week" && g.score === 34, "after five runs short of the all-time ghost, you race this week's best");
  eq(T.sprintGhost(st, "letters:see", "best", now).score, 40, "the all-time ghost can still be picked");
  eq(T.sprintGhost(st, "letters:see", "last", now).times, [4], "the last run's ghost races its own times");
  eq(T.sprintGhost({}, "letters:see", null, now), { choice: "best", stale: false, score: 0, times: [] }, "no runs, no ghost");
  // Reading speed: stories and signs, weekly best, and the change against the month before.
  const D = DAY;
  const lib = { reads: { a: [{ at: now - 40 * D, cpm: 60 }, { at: now - 35 * D, cpm: 70 }, { at: now - D, cpm: 4000 }], b: [{ at: now - 2 * D, cpm: 80 }, { at: now - 3600e3, cpm: 90 }] }, signReads: { bts: [{ at: now - 1000, cpm: 120 }] } };
  const speed = T.readingSpeed(lib, now);
  eq(speed.points.length, 5, "every real timed read is a point (an impossible 4000/min is left out)");
  eq(speed.recent, 97, "the last 30 days average stories and signs");
  eq(speed.change, 49, "+49% against the 30 days before");
  eq(speed.todayBest, 120, "the fastest read today");
  eq(speed.weekly.length, T.SPEED_WEEKS, "twelve weeks of weekly bests");
  eq(speed.weekly[T.SPEED_WEEKS - 1], 120, "this week's best is the newest point on the line");
  eq(T.readingSpeed({ reads: { x: "broken" } }, now).points, [], "a broken read list is skipped");
  const bts = T.STREET_PACKS.find((p) => p.id === "bts");
  eq(T.packLetters(bts), [...T.STREET_PACKS.find((p) => p.id === "bts").lines.map((l) => l.map((t) => t.t).join("")).join("")].filter((c) => /[ก-๛]/.test(c)).length, "a sign's letters are counted as a story counts them");
  // Passport: stamps keep their pool, go stale at +25%, and a full gold is a seal.
  eq(T.passportPool("consonants", {}, true), { pool: 42, full: 42 }, "the consonant test covers all 42 letters when every letter is met");
  const gold8 = T.passportRecord({}, "consonants", { stamp: "gold", acc: 1, median: 2, right: 8, total: 8 }, "2026-11-01", { pool: 8, full: 42 });
  eq([gold8.consonants.pool, gold8.consonants.full], [8, 42], "a stamp keeps the pool it was earned on");
  eq(T.passportStale(gold8.consonants, { pool: 34, full: 42 }), { stale: true, gained: 26, was: 8 }, "34 letters after a stamp on 8: re-stamp with 26 new");
  eq(T.passportStale(gold8.consonants, { pool: 9, full: 42 }).stale, false, "one new letter doesn't make a stamp stale");
  const silver34 = T.passportRecord(gold8, "consonants", { stamp: "silver", acc: 0.9, median: 4, right: 18, total: 20 }, "2026-11-20", { pool: 34, full: 42 });
  eq([silver34.consonants.stamp, silver34.consonants.pool], ["silver", 34], "a stale gold gives way to a stamp earned on the bigger pool");
  const kept = T.passportRecord(silver34, "consonants", { stamp: null, acc: 0.5, median: 4, right: 10, total: 20 }, "2026-11-21", { pool: 36, full: 42 });
  eq(kept.consonants.stamp, "silver", "a failed retake keeps the stamp");
  const full = T.passportRecord(kept, "consonants", { stamp: "gold", acc: 1, median: 2, right: 20, total: 20 }, "2026-11-25", { pool: 42, full: 42 });
  check(T.passportFull(full.consonants) && full.consonants.sealDay === "2026-11-25", "gold on all 42 is the Full passport seal");
  check(!T.passportFull(gold8.consonants), "gold on 8 is not a full passport");
  eq(T.passportStale({ stamp: "gold", last: { total: 8 } }, { pool: 20, full: 42 }).was, 8, "an old stamp without a pool guesses it from the test size");
  eq(T.passportStale({ stamp: "gold", last: { total: 20 } }, { pool: 40, full: 42 }).stale, false, "an old full-size stamp isn't guessed stale");
}

// Wave 4, PR 13 (0.76): the river through the Word Garden, harvest trials, field missions (G10, G11).
{
  const course = T.courseItems("th");
  const bed = T.GARDEN_BEDS[0];
  const srs = Object.fromEntries(course.filter((i) => !i.garden).map((i) => [i.id, { stage: 3 }]));
  const chain = T.unlockChain(srs, "th");
  let boxes = T.gardenBoxes(course, srs, chain);
  eq(T.gardenFocus(course, srs, chain, boxes, []), null, "nothing planted, no garden focus");
  let f = T.gardenFocus(course, srs, chain, boxes, [bed.id]);
  check(f && f.bed.id === bed.id && f.box.n === 0 && f.goal.done === 0 && !!f.next, "a fresh bed's focus is its first box");
  course.filter((i) => i.garden === bed.id && i.box === 0).forEach((i) => { srs[i.id] = { stage: 2 }; });
  boxes = T.gardenBoxes(course, srs, chain);
  f = T.gardenFocus(course, srs, chain, boxes, [bed.id]);
  eq(f?.box.n, 1, "once box 1 passes, the focus moves to box 2");
  const h0 = T.harvestState(bed, course, srs, boxes, {}, "th");
  check(!h0.ready && !h0.allOpen && h0.need === Math.ceil(h0.total * T.HARVEST_PASS), "no harvest while boxes are still shut");
  course.filter((i) => i.garden === bed.id).forEach((i) => { srs[i.id] = { stage: 2 }; });
  boxes = T.gardenBoxes(course, srs, chain);
  const h1 = T.harvestState(bed, course, srs, boxes, {}, "th");
  check(h1.ready && h1.allOpen && !h1.passed, "every box open and 90% learned: the harvest trial is ready");
  eq(T.gardenFocus(course, srs, chain, boxes, [bed.id]), null, "a bed whose boxes have all passed has no focus");
  const trial = T.buildTrial([], "th", srs, { garden: bed.id, rng: () => 0.5 });
  check(trial.length === 12 && trial.every((q) => q.item.garden === bed.id), "a harvest trial tests only the bed's own words");
  check(["recognise", "listen", "read"].every((r) => trial.some((q) => q.round === r)), "a harvest trial has the usual rounds");
  eq(T.buildTrial([1], "th", srs).filter((q) => q.item.garden).length, 0, "a level trial still leaves garden words out");
  const h2 = T.harvestState(bed, course, srs, boxes, { [`th:${T.harvestKey(bed.id)}`]: { passed: 1, gold: true } }, "th");
  check(h2.passed && h2.gold, "a harvest stamp is kept per bed and course");
  eq(T.harvestKey("food"), "bed:food", "harvest trials are kept as th:bed:<bed>");
  // Field missions: one a week from what you know.
  eq(T.missionsOpen({}, {}).map((m) => m.id), ["keep5", "share5"], "a new learner gets only the keep and share missions");
  eq(T.missionsOpen({}, { sandbox: true }).length, T.FIELD_MISSIONS.length, "every mission is open with every letter");
  check(T.FIELD_MISSIONS.filter((m) => m.word).every((m) => T.courseIdOf(m.word, "th")), "every mission word is a course word");
  eq(new Set(T.FIELD_MISSIONS.map((m) => m.id)).size, T.FIELD_MISSIONS.length, "mission ids are unique");
  const knowHam = T.missionsOpen({ [T.courseIdOf("ห้าม", "th")]: { stage: 1 } }, {}).map((m) => m.id);
  check(knowHam.includes("ham") && !knowHam.includes("raan"), "a word mission opens once you've met the word");
  const open = T.missionsOpen({}, { sandbox: true });
  const wk = "2026-11-30";
  eq(T.weekMission(wk, open).id, T.weekMission(wk, open).id, "the same week picks the same mission");
  eq(T.weekMission(wk, open, "keep5").id, "keep5", "a mission picked earlier in the week stays");
  eq(T.weekMission(wk, []), null, "no open missions, no mission");
  const since = T.weekStartOf(wk);
  eq(new Date(since).getDay(), 1, "the week starts on Monday");
  const shares = [{ at: since + 1000, text: "ห้ามจอด" }, { at: since - 1000, text: "ห้ามเข้า" }, { at: since + 2000, text: "hello" }];
  const saved = [{ kind: "line", th: "ห้ามสูบบุหรี่", at: since + 5000 }, { th: "ห้าม", src: "ห้ามถ่ายรูป", at: since + 6000 }, { kind: "line", th: "ราคา ๓๕ บาท", at: since + 7000 }];
  const mission = (id) => T.FIELD_MISSIONS.find((m) => m.id === id);
  eq(T.missionProgress(mission("ham"), { week: wk, shares, saved }), { n: 3, done: true }, "shared, kept and saved-word lines this week all count, last week's don't");
  eq(T.missionProgress(mission("keep5"), { week: wk, shares, saved }).n, 2, "kept lines this week count toward keep 5");
  eq(T.missionProgress(mission("share5"), { week: wk, shares, saved }).n, 1, "only Thai shares this week count");
  eq(T.missionProgress(mission("digits"), { week: wk, shares, saved }).n, 1, "a text with Thai digits counts for the digits mission");
  eq(T.missionProgress(mission("signs10"), { week: wk, log: { "2026-11-30": { signs: 4 }, "2026-12-02": { signs: 7 }, "2026-11-29": { signs: 9 } } }), { n: 10, done: true }, "a drill mission sums the week's log, not the Sunday before");
  eq(T.missionProgress(null, {}), { n: 0, done: false }, "no mission, no progress");
}

// Wave 4, PR 14 (0.77): content files, the review write path, named stages (T5, T6).
{
  const DAY = 864e5;
  eq(T.STAGE, { LOCKED: 0, SEED: 1, MONK: 2, NAGA: 3, GUARDIAN: 4, NIRVANA: 5 }, "stages have names");
  check(T.SRS_STAGES[T.STAGE.MONK].name === "Novice Monk" && T.SRS_STAGES[T.STAGE.NIRVANA].name === "Golden Nirvana", "the names match the stage list");
  check(T.HEAR_STAGE === T.STAGE.NAGA && T.EXAMPLE_GAP_STAGE === T.STAGE.NAGA && T.PROD_UNLOCK_STAGE === T.STAGE.NAGA, "the three Naga Adept thresholds are one stage");
  // Content lives in content/*.js and the logic file imports it (T5).
  const src = readFileSync(join(root, "SuvarnaKani.jsx"), "utf8");
  for (const name of ["CURRICULUM_SRC", "TH_SPLITS", "TH_WORDS", "WHATS_NEW", "LETTER_PICS", "GARDEN_SRC", "GARDEN_LAYOUT", "GARDEN_LINES_SRC", "SENTENCES", "PATTERNS_SRC", "LIBRARY_SRC", "BRIDGE_LAWS", "STREET_PACKS", "SIGN_SRC", "SCRIPT_SIGNS_SRC"]) {
    check(!new RegExp(`^const ${name} = `, "m").test(src), `${name} is not declared in the logic file`);
  }
  check(src.length < 1400000, "the logic file stays under 1.4 MB without its content");
  check(T.CURRICULUM.length > 150 && T.GARDEN_ITEMS.length > 500 && T.LIBRARY.length > 10 && T.SCRIPT_SIGNS.every((x) => x.sign && x.tier === "glyph"), "the imported content still builds the course");
  // The review write path (ARC-7).
  const now = Date.UTC(2026, 10, 30, 12);
  const id = "c-ko-kai";
  const first = T.applyReview({}, id, { read: true, second: true }, { now });
  eq(first.grades, { read: 3, second: 3, spell: null }, "a plain right answer grades Good on both parts");
  eq(first.srs[id].stats, { read: [1, 1], second: [1, 1] }, "right and seen are counted per part");
  eq(first.moved, { ups: 1, monk: 1, downs: 0, partMiss: 0 }, "a new card answered right moves up to Novice Monk");
  eq(T.applyReview({}, id, { read: true, guessed: true }, { now }).grades.read, 2, "a guessed answer grades Hard");
  eq(T.applyReview({}, id, { read: true, typo: true }, { now }).grades.read, 2, "a mistyped answer grades Hard");
  eq(T.applyReview({}, id, { read: true }, { now, speed: "fast" }).grades.read, 4, "a fast reading grades Easy");
  let st = first.srs;
  for (let i = 1; i <= 4; i += 1) st = T.applyReview(st, id, { read: true, second: true }, { now: now + i * 3 * DAY }).srs;
  const wrong = T.applyReview(st, id, { read: false, second: true }, { now: now + 30 * DAY });
  check(wrong.srs[id].stage < st[id].stage && wrong.moved.downs === 1 && wrong.srs[id].ladder != null, "a miss drops the card back onto the ladder and counts as a drop");
  eq(wrong.srs[id].stats.read, [st[id].stats.read[0], st[id].stats.read[1] + 1], "the miss is counted in the reading stats");
  const frozen = Object.freeze({ [id]: Object.freeze({ stage: 3, next: 0 }) });
  check(T.applyReview(frozen, id, { read: true }, { now }).srs !== frozen, "the review write never changes the state it was given");
  // A trial's writes.
  const srs = { a: { stage: 3, next: now + DAY, grad: true }, b: { stage: 0 }, c: { stage: 2, next: now } };
  const res = [{ id: "a", ok: false }, { id: "b", ok: false }, { id: "c", ok: true }];
  const fail = T.applyTrial({ srs, trials: {} }, { key: "th:2", results: res, now });
  check(fail.srs.a.stage < 3 && fail.srs.a.ladder != null && fail.srs.b === srs.b && fail.srs.c === srs.c, "a trial miss drops a started item onto the ladder; unstarted and right ones stay");
  eq([fail.trials["th:2"].failed, fail.trials["th:2"].owed, fail.trials["th:2"].best], [now, ["a", "b"], 1], "a failed trial records what is owed");
  check(T.applyTrial({ srs, trials: {} }, { key: "th:2", optional: true, results: res, now }).srs === srs, "an optional trial changes nothing in reviews");
  const pass = T.applyTrial({ trials: fail.trials }, { key: "th:2", passed: true, results: [{ id: "a", ok: true }], now: now + 1 }).trials["th:2"];
  check(pass.passed === now + 1 && !pass.owed && !pass.failed && pass.best === 1 && pass.gold === false, "a pass clears what was owed and keeps the best score");
  const gold = T.applyTrial({ trials: { "th:2": pass } }, { key: "th:2", passed: true, gold: true, results: [], now: now + 2 }).trials["th:2"];
  check(gold.gold && gold.passed === now + 1, "gold is added without moving the pass date");
  // A deck card's write, shared by sentences and patterns (ARC-6).
  let d = T.gradeDeck({}, "s1", true, { now });
  eq([d.s1.reps, d.__new], [1, { day: T.todayKey(now), n: 1 }], "a new deck card counts toward today's new cards");
  d = T.gradeDeck(d, "s1", false, { now });
  eq([d.s1.reps, d.__new.n], [2, 1], "a card already in the deck isn't new again");
  eq(T.gradeDeck({}, "p1", true, { counter: "__pnew", now }).__pnew.n, 1, "patterns keep their own new-card count");
}

// Roadmap VI wave 1, PL1: one wrong part brings back one part; UN1: the class rule.
{
  const H = 3600e3, DAY = 24 * H, now = Date.UTC(2026, 11, 4, 12);
  const kho = "g-kho";
  const onRung = { [kho]: { stage: 1, ladder: 2, next: now, learnedAt: now - 3 * DAY, fsrs: { read: { S: 2, D: 5, last: now - DAY, lapses: 0 }, second: { S: 2, D: 5, last: now - DAY, lapses: 1 } } } };
  eq(T.reviewPartTracks(kho), ["second", "spell"], "on a letter card the class and spelling are parts");
  eq(T.reviewPartTracks("s-khaa"), ["spell"], "on a syllable the tone stays part of the reading");
  const classMiss = T.applyReview(onRung, kho, { read: true, second: false, kind: "class" }, { now });
  const cm = classMiss.srs[kho];
  check(cm.ladder === 2 && cm.stage === 1 && cm.part === "second" && !cm.relearn, `a class miss on a letter read right keeps its rung (rung ${cm.ladder}, part ${cm.part})`);
  eq(cm.next - now, 10 * 60e3, "...and brings the class question back in 10 minutes");
  eq([classMiss.moved.downs, classMiss.moved.partMiss], [0, 1], "...counted as a part miss, not a drop");
  check(cm.fsrs.second.lapses === 2 && cm.fsrs.second.S < 2, "the class track still records the miss");
  eq(T.reviewDirection(cm, T.CURRICULUM.find((i) => i.id === kho)), "second", "the next review asks only the class");
  const alone = T.applyReview(classMiss.srs, kho, { second: true, kind: "class", only: "second" }, { now: cm.next });
  const al = alone.srs[kho];
  check(al.ladder === 2 && !al.part && al.next - cm.next === T.LADDER_HOURS[2] * H, `the class answered alone clears the part and waits the rung's time, without climbing (rung ${al.ladder})`);
  eq(T.reviewDirection(al, null), "read", "then the whole card comes back");
  const aloneMiss = T.applyReview(classMiss.srs, kho, { second: false, kind: "class", only: "second" }, { now: cm.next }).srs[kho];
  check(aloneMiss.ladder === 2 && !aloneMiss.part && aloneMiss.stage === 1, "a class miss on its own doesn't drop the rung either");
  const climb = T.applyReview(alone.srs, kho, { read: true, second: true, kind: "class" }, { now: al.next }).srs[kho];
  eq(climb.ladder, 3, "with both parts right the letter climbs again");
  const both = T.applyReview(onRung, kho, { read: false, second: false, kind: "class" }, { now }).srs[kho];
  check(both.ladder === 1 && !both.part && both.relearn, "a reading miss still drops a rung");
  // On a word the tone is part of reading it: a tone miss is still a miss.
  const word = { "s-khaa": { stage: 1, ladder: 2, next: now, fsrs: { read: { S: 2, D: 5, last: now - DAY, lapses: 0 }, second: { S: 2, D: 5, last: now - DAY, lapses: 0 } } } };
  check(T.applyReview(word, "s-khaa", { read: true, second: false, kind: "tone" }, { now }).srs["s-khaa"].ladder === 1, "a word's tone miss still drops a rung");
  // A graduated word: a wrong spelling turn keeps its stage and brings only the spelling back.
  const grad = { "s-khaa": { stage: 3, ladder: null, grad: true, next: now, fsrs: { read: { S: 20, D: 5, last: now - 5 * DAY, lapses: 0 }, second: { S: 20, D: 5, last: now - 5 * DAY, lapses: 0 }, spell: { S: 10, D: 5, last: now - 10 * DAY, lapses: 0 } } } };
  const sp = T.applyReview(grad, "s-khaa", { spell: false }, { now });
  const spe = sp.srs["s-khaa"];
  check(spe.stage === 3 && spe.ladder === null && !spe.relearn && sp.moved.downs === 0 && sp.moved.partMiss === 1, `a wrong spelling pick on a word read well keeps it at its stage (stage ${spe.stage}, rung ${spe.ladder})`);
  check(spe.next - now >= T.REVIEW_GAP_MS && spe.next - now <= 4 * DAY, `...and comes back within days (${((spe.next - now) / DAY).toFixed(1)} d), before the reading`);
  eq(T.reviewDirection(spe, null, false), "spell", "...as a spelling turn");
  // A graduated letter's class miss: stage kept, the class alone back in 10 minutes.
  const gl = { [kho]: { stage: 2, ladder: null, grad: true, next: now, fsrs: { read: { S: 5, D: 5, last: now - 5 * DAY, lapses: 0 }, second: { S: 5, D: 5, last: now - 5 * DAY, lapses: 0 } } } };
  const glm = T.applyReview(gl, kho, { read: true, second: false, kind: "class" }, { now }).srs[kho];
  check(glm.stage === 2 && glm.ladder === null && glm.part === "second" && glm.next - now === 10 * 60e3, "a Novice Monk letter missed only on its class stays Novice Monk and its class comes back alone");
  // Josh's month in miniature: reading right 9 times in 10, class right half the time. The old rule
  // dropped a rung on every class miss; now the letter reaches Novice Monk.
  const walk = (partTracks) => {
    let rng = 7;
    const rnd = () => { rng = (rng * 16807) % 2147483647; return rng / 2147483647; };
    const reach = [];
    for (let k = 0; k < 200; k += 1) {
      let s = { stage: 1, ladder: 0, next: now + 4 * H, fsrs: { read: { S: 1, D: 5, last: now, lapses: 0 }, second: { S: 1, D: 5, last: now, lapses: 0 } } };
      let t = s.next, n = 0;
      while (s.stage < 2 && n < 40) {
        const only = s.part === "second";
        const ratings = only ? { second: rnd() < 0.5 ? 3 : 1 } : { read: rnd() < 0.9 ? 3 : 1, second: rnd() < 0.5 ? 3 : 1 };
        s = T.scheduleItem(s, ratings, t, { ladder: true, partTracks, only });
        t = s.next; n += 1;
      }
      reach.push(s.stage >= 2 ? (t - now) / DAY : Infinity);
    }
    const sorted = reach.sort((a, b) => a - b);
    return { median: sorted[100], done: reach.filter(Number.isFinite).length };
  };
  const before = walk([]), after = walk(["second", "spell"]);
  check(after.done > before.done && after.done >= 190, `with cheaper misses more letters reach Novice Monk in 40 reviews (${before.done} → ${after.done} of 200)`);
  console.log(`  PL1 walk: ${before.done} → ${after.done} of 200 letters reach Novice Monk; median ${after.median.toFixed(1)} days; spelling miss back in ${((spe.next - now) / DAY).toFixed(1)} d`);
  check(after.median < 30, `...a median of ${after.median.toFixed(1)} days (was ${before.median === Infinity ? "never" : before.median.toFixed(1)})`);
  // The lesson guard counts the reading: a week of part misses doesn't look like 50%.
  const day = T.todayKey(now);
  eq(T.weekAccuracy({ [day]: { reviews: 40, reviewsRight: 20, partMiss: 16 } }, now, 10), 0.9, "part misses count as read right in the week's accuracy");
  eq(T.weekAccuracy({ [day]: { reviews: 40, reviewsRight: 20 } }, now, 10), 0.5, "old days without the count read as before");
  // UN1: the rule that settles a letter's class.
  const thaiLetters = T.CURRICULUM.filter((i) => i.tier === "glyph" && i.cls);
  check(thaiLetters.length >= 40 && thaiLetters.every((i) => T.letterNameTh(i)), "every Thai consonant card has a name to say");
  const rising = (i) => /\u030C/.test(T.letterNameTh(i).roman.normalize("NFD"));
  const odd = thaiLetters.filter((i) => rising(i) !== (i.cls === "high")).map((i) => i.th);
  eq(odd, [], "every High letter's name rises and no other name does");
  const highSounds = [...T.HIGH_SENTENCE.th].filter((c) => thaiLetters.find((i) => i.th === c && i.cls === "high"));
  eq([...new Set(highSounds)].sort(), T.HIGH_SENTENCE.letters.split(" ").sort(), "the ghost sentence holds the seven everyday High letters");
  eq(T.CLASS_MID_TH.split(" ").filter((c) => thaiLetters.find((i) => i.th === c)?.cls !== "mid"), [], "the Middle list is all Middle letters");
  const kh = T.CURRICULUM.find((i) => i.id === kho);
  check(/rises like a question/.test(T.diagnoseClass(kh, "low")) && /ขอ/.test(T.diagnoseClass(kh, "low")), "a class miss on ข says its name rises");
  check(/stays level/.test(T.diagnoseClass(T.CURRICULUM.find((i) => i.th === "ค" && i.tier === "glyph"), "high")), "a class miss on ค says its name stays level");
}

// Roadmap VI wave 1, UN2: say what new words wait for; UN4: signs above the letter in two families.
{
  const now = Date.UTC(2026, 11, 4, 12), D = 864e5;
  const course = T.courseItems("th");
  const f = (S) => ({ S, D: 5, last: now - D, lapses: 0 });
  const srs = {};
  course.forEach((i) => {
    if (i.level === 1) srs[i.id] = { stage: 3, grad: true, ladder: null, next: now + 5 * D, fsrs: { read: f(20), second: f(20) } };
    if (i.level === 2 && i.tier === "glyph") srs[i.id] = { stage: 1, ladder: 1, next: now + 3600e3, fsrs: { read: f(1), second: f(1) } };
  });
  const chain = T.unlockChain(srs, "th");
  const open = (i) => i.level <= 2 && !srs[i.id];
  const waits = T.waitingLetters(course, chain, open, "th");
  check(waits.length >= 5 && waits.every((w) => w.card.tier === "glyph" && w.words > 0), `a Level 2 held by its letters lists the letter cards (${waits.map((w) => w.card.th).join(" ")})`);
  check(waits.every((w, k) => !k || waits[k - 1].words >= w.words), "most-blocking letters first");
  const amw = waits.find((w) => w.card.id === "vw-am");
  check(amw && amw.card.th === "◌ำ", "a vowel shows as its card, ◌ำ");
  check(!waits.some((w) => w.card.level === 1) && new Set(waits.map((w) => w.card.id)).size === waits.length, "letters already at Novice Monk aren't listed, and no card twice");
  check(waits.find((w) => w.chars.includes("ข"))?.card.id === "g-kho", "ข is ข's own card, not the final -k card");
  eq(T.waitLabel("า", "th"), "◌า", "a waited-for vowel reads ◌า");
  const words = course.filter((i) => open(i) && !chain.ready(i)).length;
  check(Math.max(...waits.map((w) => w.words)) <= words, "no letter blocks more words than are waiting");
  eq(T.waitingLetters(course, chain, () => false, "th"), [], "nothing open, nothing listed");
  const base = { srs: {}, reviewCount: 0, leeches: [], log: {}, dailyMinutes: 12 };
  const wait = { cards: [{ label: "ข" }, { label: "◌า" }], words: 7, onClick: () => {} };
  const dry = T.planToday({ ...base, lessonQueue: [], wait });
  const step = dry.steps?.find?.((s) => s.id === "wait") || dry.planned.find((s) => s.id === "wait");
  check(step && /New words wait for ข ◌า/.test(step.label) && /7 words open/.test(step.note), `an empty lesson queue puts the waiting letters on Today (${step?.label})`);
  check(dry.planned.some((s) => s.id === "wait"), "...and the step fits the day's plan");
  check(!T.planToday({ ...base, lessonQueue: [course[0]], wait }).planned.some((s) => s.id === "wait"), "with lessons ready, no waiting step");
  // UN4: two families, and a weak sign card holds back the next.
  const ek = course.find((i) => i.id === "mk-ek"), am = course.find((i) => i.id === "vw-am"), vi = course.find((i) => i.id === "vw-i");
  eq([T.signFamily(ek), T.signFamily(am), T.signFamily(course.find((i) => i.th === "ข"))], ["mark", "vowel", null], "tone marks and vowels are two families; consonants are neither");
  eq([T.signFoil(ek, "th")?.id, T.signFoil(am, "th")?.id, T.signFoil(course.find((i) => i.id === "vw-aa"), "th")], ["vw-i", "mk-ek", null], "◌่ is shown beside ◌ิ, an above-the-letter vowel beside ◌่, and ◌า (after the letter) beside nothing");
  check(T.CURRICULUM.filter((i) => i.sign && i.mark).every((i) => T.signFoil(i, "th")?.id === vi.id), "every tone mark has ◌ิ beside it");
  const weak = { [ek.id]: { stage: 1, ladder: 0, next: now, stats: { read: [0, 5] } } };
  eq(T.signHold(course, weak).map((i) => i.id), [ek.id], "◌่ at 0 of 5 holds back new signs");
  eq(T.signHold(course, { [ek.id]: { stage: 1, stats: { read: [1, 2] } } }), [], "two answers are too few to judge");
  eq(T.signHold(course, { [ek.id]: { stage: 1, stats: { read: [3, 5] } } }), [], "over half right releases the hold");
  eq(T.signHold(course, { [ek.id]: { stage: 2, stats: { read: [1, 5] } } }), [], "a sign at Novice Monk no longer holds");
  const lo = (extra) => T.lessonOrder({ course, srs: { ...srs, ...extra }, mode: "th", unlockedLevels: new Set([1, 2, 3]), chain: T.unlockChain({ ...srs, ...extra }, "th"), dailyMinutes: 12 });
  const signsIn = (q) => q.filter((i) => i.sign).length;
  const freeQ = lo({}), heldQ = lo(weak);
  check(signsIn(freeQ) <= 1, `at most one new sign card at a time (${signsIn(freeQ)})`);
  eq(signsIn(heldQ), 0, "a weak sign card holds back every new sign card");
  check(heldQ.filter((i) => !i.sign).length === freeQ.filter((i) => !i.sign).length, "...but no other lesson");
}

// Roadmap VI wave 1, PL3: a Mix-ups step for the pairs you confuse; UN3: meaning misses that explain themselves.
{
  const course = T.courseItems("th");
  const g = (th) => course.find((i) => i.tier === "glyph" && i.th === th);
  const [kho, tho, cho, khoh, jo, o, tho2, so] = ["ค", "ถ", "ช", "ข", "จ", "อ", "ท", "ส"].map(g);
  const srs = Object.fromEntries([kho, tho, cho, khoh, jo, o, tho2, so].map((i) => [i.id, { stage: 1 }]));
  const pairs = new Map([[T.pairKey(kho.id, tho.id), 6], [T.pairKey(cho.id, khoh.id), 4], [T.pairKey(tho2.id, so.id), 3], [T.pairKey(jo.id, o.id), 1]]);
  const top = T.mixupPairs(pairs, course, srs);
  eq(top.map((p) => [p.a.th, p.b.th].sort().join("/")), ["ค/ถ", "ข/ช"], "Mix-ups takes the two pairs mixed up most");
  eq(T.mixupPairs(pairs, course, { [kho.id]: { stage: 1 } }), [], "both cards must be started");
  eq(T.mixupPairs(new Map([[T.pairKey(jo.id, o.id), 1]]), course, srs), [], "one slip isn't a pattern");
  const shared = T.mixupPairs(new Map([[T.pairKey(kho.id, tho.id), 5], [T.pairKey(tho.id, so.id), 4], [T.pairKey(tho2.id, so.id), 3]]), course, srs);
  eq(shared.map((p) => [p.a.th, p.b.th].sort().join("/")), ["ค/ถ", "ท/ส"], "a letter is in one pair a day");
  check(/hook/.test(T.mixupTell(cho, khoh)) && /foot/.test(T.mixupTell(kho, tho)), "each pair gets what tells it apart");
  Object.keys(T.MIXUP_TELLS).forEach((k) => check(k.split("|").every((c) => g(c)) && [...k.split("|")].sort().join("|") === k, `Mix-ups tell ${k} names two course letters, in order`));
  const ek = course.find((i) => i.id === "mk-ek"), vi = course.find((i) => i.id === "vw-i");
  check(/tone mark/.test(T.mixupTell(ek, vi)) && /vowel/.test(T.mixupTell(vi, ek)), "a tone mark and a vowel are told apart by family");
  const step = T.planToday({ srs: {}, reviewCount: 0, lessonQueue: [], leeches: [], log: {}, dailyMinutes: 12, mixups: { label: "ค/ถ · ข/ช", onClick: () => {} } }).planned.find((st) => st.id === "mixups");
  check(step && step.label === "Mix-ups: ค/ถ · ข/ช" && step.min === 2, "the plan names today's mix-ups in a 2-minute step");
  // UN3
  const all = [...T.CURRICULUM, ...T.GARDEN_ITEMS];
  const w = (th) => all.find((i) => i.th === th && i.tier !== "glyph");
  eq(T.meaningParts(w("ดีใจ")).map((p) => p.th), ["ดี", "ใจ"], "ดีใจ splits into ดี and ใจ");
  const trap = T.meaningTrap(w("ดีใจ"));
  check(/ดี good \+ ใจ heart/.test(trap) && /ใจดี means kind/.test(trap), `a ดีใจ meaning miss names its parts and ใจดี (${trap})`);
  check(/ดีใจ/.test(T.meaningTrap(w("ใจ"), { [w("ดีใจ").id]: { stage: 1 } }) || ""), "a ใจ miss names the words it joins that you've started");
  eq(T.meaningParts(w("สวัสดี")), null, "a word that doesn't split has no parts");
  check(T.meaningMatch(w("ดีใจ"), "pleased") && T.meaningMatch(w("ดีใจ"), "glad / happy") && T.meaningMatch(w("ใจ"), "heart, mind"), "pleased, and two meanings typed together, count");
  check(!T.meaningMatch(w("ดีใจ"), "glad / kind") && !T.meaningMatch(w("ดีใจ"), "kind"), "a wrong meaning with a right one doesn't");
  const ex = T.reviewExtra({ stage: 1 }, "th", { read: false, reading: true, meaning: false, mt: "kind" }, "read");
  eq([ex.rd, ex.mn, ex.mt], [1, 0, "kind"], "the review log keeps the meaning typed on a miss");
}

// Audit item 1 (0.81): a miss on another card's answer becomes a contrast you answer.
{
  const course = T.courseItems("th");
  const g = (th) => course.find((i) => i.tier === "glyph" && i.th === th);
  const w = (th) => course.find((i) => i.th === th && i.tier !== "glyph");
  const started = (...xs) => Object.fromEntries(xs.map((i) => [i.id, { stage: 1 }]));
  const kho = g("ค"), tho = g("ถ"), khoh = g("ข");
  const read = T.contrastFor(kho, { as: tho.id });
  check(read && read.field === "read" && read.partner === tho && /foot/.test(read.tell), "ค typed as ถ: the two side by side, with what tells them apart");
  const r = T.contrastRounds(read, kho);
  check(r[0].target === kho && r[1].target === tho && r[0].options[0] === r[1].options[1], "two questions: the missed card, then its partner, the tiles swapped");
  eq(T.contrastPrompt(read, kho).text, "kh · khɔɔ khwaai", "a letter is asked by its reading and name");
  const glad = T.contrastFor(w("ดีใจ"), { mt: "heart" });
  eq(glad?.set.map((x) => x.th), ["ดีใจ", "ใจ", "ใจดี"], "ดีใจ typed heart: ใจ, and ใจดี the other way round");
  check(/order changes the meaning/.test(glad.tell) && T.contrastPrompt(glad, w("ดีใจ")).text === "glad / happy?", "asked by meaning, with the parts in the tell");
  eq(T.meaningAs(w("ใจ"), "kind")?.th, "ใจดี", "ใจ typed kind is ใจดี, the word sharing its letters, before อย่าง");
  eq(T.meaningAs(w("ใจ"), "heart"), null, "its own meaning isn't another word's");
  const twin = T.contrastFor(w("ใจ"), { mt: "nice", srs: started(w("ใจ"), w("ดีใจ")), pairs: new Map([[T.pairKey(w("ใจ").id, w("ดีใจ").id), 3]]) });
  eq(twin?.partner.th, "ดีใจ", "a meaning no card owns still meets the twin you mix up");
  eq(T.contrastFor(w("ใจ"), { mt: "nice", pairs: new Map() }), null, "no owner and no twin: no contrast");
  const cls = T.contrastFor(khoh, { kind: "class", pick: "low", srs: started(khoh, kho) });
  check(cls?.field === "class" && cls.partner === kho && /ขอ/.test(cls.tell) && /High/.test(cls.tell), "ข picked low meets ค: same kh, and the name that rises");
  eq(T.contrastPrompt(cls, khoh).text, "High class?", "the class contrast asks by class");
  eq(T.contrastFor(khoh, { kind: "class", pick: "low", srs: {} }), null, "the partner letter must be started");
  eq(T.contrastFor(kho, { as: tho.id, mode: "lo" }), null, "Thai only");
  const am = T.contrastFor(g("◌ำ"), { as: T.typedAs(g("◌ำ"), "o")?.id });
  check(am?.partner.th === "โ◌ะ" && /circle/.test(am.tell), "◌ำ typed o meets โ◌ะ, each vowel with its picture");
  const ex = T.reviewExtra({ stage: 1 }, "th", { read: false, as: tho.id, cx: tho.id, cxo: 1, cxf: "read" }, "read");
  eq([ex.cx, ex.cxo], [tho.id, 1], "the log keeps the contrast and how many of its two were right");
  const exc = T.reviewExtra({ stage: 1 }, "th", { second: false, kind: "class", cx: kho.id, cxo: 2, cxf: "class" }, "second");
  eq([exc.cx, exc.cxo], [kho.id, 2], "a class contrast is logged on the class answer");
}

// Audit item 7 (0.81): twins you mix up are never in the same review round.
{
  const course = T.courseItems("th");
  const w = (th) => course.find((i) => i.th === th && i.tier !== "glyph");
  const jai = w("ใจ"), glad = w("ดีใจ"), dii = w("ดี");
  const now = Date.UTC(2026, 11, 8, 12);
  const H = 3600e3;
  const seen = (t) => ({ stage: 1, next: now - 1, fsrs: { read: { S: 1, D: 5, last: t } } });
  const pairs = new Map([[T.pairKey(jai.id, glad.id), 3]]);
  const srs = { [jai.id]: seen(now - 30 * H), [glad.id]: seen(now - 20 * H), [dii.id]: seen(now - 10 * H) };
  const both = T.twinHold([glad, dii, jai], srs, pairs, now);
  eq(both.queue.map((i) => i.th), ["ดี", "ใจ"], "ใจ and ดีใจ both due: the one seen longer ago goes, order kept");
  eq(both.held.map((h) => h.id), [glad.id], "...and ดีใจ waits");
  const after = { ...srs, [jai.id]: seen(now - 20 * 60e3) };
  const soon = T.twinHold([glad], after, pairs, now);
  eq([soon.queue.length, soon.held[0]?.until], [0, now - 20 * 60e3 + T.TWIN_GAP], "a twin answered 20 minutes ago holds the other until an hour after it");
  eq(T.twinHold([glad], { ...srs, [jai.id]: seen(now - 2 * H) }, pairs, now).queue.length, 1, "after an hour it comes back");
  eq(T.twinHold([glad, jai], srs, new Map([[T.pairKey(jai.id, glad.id), 1]]), now).queue.length, 2, "one slip doesn't make twins");
  const log = [{ t: now - 5 * H, id: glad.id, track: "read", g: 1, mt: "heart", sc: "th" }, { t: now - 4 * H, id: glad.id, track: "read", g: 1, mt: "mind", sc: "th" }, { t: now - 3 * H, id: glad.id, track: "read", g: 1, mt: "giid", sc: "th" }];
  eq(T.countPairs(log).map((p) => p.n), [2], "a meaning typed as another word's counts as a mix-up, from the log already kept");
  // Letters are spaced in the round, not held: they gate new words.
  const g = (th) => course.find((i) => i.tier === "glyph" && i.th === th);
  const [kho, tho, ko, so] = ["ค", "ถ", "ก", "ส"].map(g);
  const lsrs = Object.fromEntries([kho, tho, ko, so].map((i) => [i.id, seen(now - 30 * H)]));
  const lp = new Map([[T.pairKey(kho.id, tho.id), 6]]);
  eq(T.twinHold([kho, tho, ko], lsrs, lp, now).queue.length, 3, "letter twins are both in the round");
  const twins = T.twinsOf(lp, lsrs);
  const spaced = T.spaceTwins([ko, kho, tho, so], twins).map((i) => i.th);
  check(Math.abs(spaced.indexOf("ค") - spaced.indexOf("ถ")) > 1, `...never back to back (${spaced.join(" ")})`);
  eq(T.spaceTwins([kho, tho], twins).map((i) => i.th), ["ค", "ถ"], "with nothing to put between them, the order stays");
}

// Audit item 2 (0.82): a letter counts for the gate once it has passed Novice Monk.
{
  const course = T.courseItems("th");
  const l2 = course.filter((i) => i.level === 2 && i.tier === "glyph");
  const now = Date.UTC(2026, 11, 8, 12);
  const monk = { stage: 2, ladder: null, grad: true, next: now + 864e5 };
  const slipped = { stage: 1, ladder: 1, grad: true, next: now + 3600e3 };
  check(T.passedCard(monk) && T.passedCard(slipped) && !T.passedCard({ stage: 1, ladder: 3 }) && !T.passedCard(null), "passed: at Novice Monk now, or climbed off the ladder before a slip");
  const srs = Object.fromEntries(l2.slice(0, 9).map((i, k) => [i.id, k < 8 ? monk : slipped]));
  const chain = T.unlockChain(srs, "th");
  const g = T.levelGoal(2, course, srs, chain);
  eq([g.done, g.slipped], [9, 1], "a slipped letter still counts toward the level test, and is told apart");
  const ho = course.find((i) => i.id === "g-ho-nokhuuk");
  check(T.unlockChain({ [ho.id]: slipped }, "th").mastered.has("ฮ"), "...and toward word unlocks");
  const eta = T.guardianEta(2, course, { ...srs }, chain, { now });
  check(eta && eta.at > now, "the guardian estimate still waits for the letters not yet passed");
}

// Audit item 3 (0.82): the forecast runs on your accuracy and names the fastest win.
{
  const course = T.courseItems("th");
  const l2 = course.filter((i) => i.level === 2 && i.tier === "glyph");
  const now = new Date(2026, 11, 8, 12).getTime();
  const D = 864e5;
  const srs = Object.fromEntries(l2.map((i) => [i.id, { stage: 1, ladder: 2, next: now + 3600e3, stats: { read: [9, 10], second: [9, 10] } }]));
  const chain = T.unlockChain(srs, "th");
  const good = new Map(l2.map((i) => [i.id, { read: [20, 20], second: [20, 20] }]));
  const fcGood = T.gateForecast(2, course, srs, chain, { now, acc: good, seed: 3 });
  check(fcGood && Number.isFinite(fcGood.at) && fcGood.share === 1 && fcGood.at - now < 5 * D, `all right lately: the test within days (${(fcGood.at - now) / D} d)`);
  check(fcGood.at >= fcGood.earliest - 60e3, "never sooner than the every-answer-right estimate");
  const kho = l2.find((i) => i.id === "g-kho");
  const weak = new Map(good); l2.slice(0, 6).forEach((i) => weak.set(i.id, { read: [4, 10], second: [2, 10] }));
  weak.set(kho.id, { read: [23, 23], second: [2, 19] });
  const fcWeak = T.gateForecast(2, course, srs, chain, { now, acc: weak, seed: 3 });
  check(fcWeak.at > fcGood.at, "misses push the forecast out");
  check(fcWeak.ranked.some((r) => r.item.id === kho.id && r.part === "class" && r.r === 2 && r.n === 19), "counterfactual includes the weak class with its actual observations");
  check(fcWeak.p25 <= fcWeak.at && fcWeak.at <= fcWeak.p75, "middle forecast and quartiles are ordered");
  check(fcWeak.ranked.every((r, i, a) => i === 0 || a[i - 1].meanDays >= r.meanDays), "modeled priorities rank by paired expected days saved");
  check(/(?:What would help most|Weak spot):/.test(T.forecastLine(fcWeak, now)), "forecast names what would help most or a weak spot without claiming certainty");
  eq(T.forecastLine({ at: Infinity, blocker: null }, now), "Not likely within 4 months at your recent accuracy.", "and says so when it's out of reach");
  eq(T.gateForecast(2, course, Object.fromEntries(l2.map((i) => [i.id, { stage: 2, grad: true }])), chain, { now }), null, "no forecast once the gate is met");
  const again = T.gateForecast(2, course, srs, chain, { now, acc: weak, seed: 3 });
  eq(again.at, fcWeak.at, "the same hour gives the same forecast");
  // Sittings: your usual hours on the days you study; a miss's 10-minute return fits once.
  const sit = T.sittingClock(now, [19], 1, () => 0);
  const at19 = new Date(2026, 11, 8, 19).getTime();
  eq([sit(at19 + 5 * 60e3), sit(at19 + 25 * 60e3)], [at19 + 5 * 60e3, at19 + D], "inside a sitting at once; after it, the next day's");
  eq(T.sittingClock(now, [], 1, () => 0)(now + 5), now + 5, "no usual hours yet: on time");
  const log = Object.fromEntries(Array.from({ length: 7 }, (_, k) => [T.todayKey(now - (k + 1) * D), { reviews: 3 }]));
  eq(T.studyRate(log, now), 0.5, "studied 7 of the last 14 days");
  const rec = T.countRecent([{ t: now, id: "a", track: "read", g: 3 }, { t: now, id: "a", track: "read", g: 1 }, { t: now, id: "a", track: "second", g: 2 }, { t: now, id: "a", track: "read", g: 3, sc: "lo" }, { t: 0, id: "a", track: "read", g: 3 }], now - D);
  eq(rec.get("a"), { read: [1, 2], second: [1, 1] }, "recent accuracy counts the last two weeks of Thai answers");
}

// Audit item 4 (0.83): length only where it changes a tone; a tone mark's tone on a real syllable.
{
  let seed = 11; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const course = T.courseItems("th");
  const g = (id) => course.find((i) => i.id === id);
  ["vw-am", "vw-ai-malai", "vw-ai-muan", "vw-ao"].forEach((id) => eq(T.secondPrompt(g(id)), null, `${g(id).th} is always live: no length question`));
  eq(T.secondPrompt(g("vw-aa")), "length", "◌า still asks long or short");
  const now = Date.UTC(2026, 11, 8, 12);
  const old = { "vw-am": { stage: 1, ladder: 1, part: "second", next: now - 1, fsrs: { read: { S: 1, D: 5, last: now - 864e5 }, second: { S: 0.2, D: 8, last: now - 864e5 } } } };
  const after = T.applyReview(old, "vw-am", { read: true }, { now }).srs["vw-am"];
  check(!after.fsrs.second && !after.part && after.ladder === 2, "◌ำ's old length track and pending part go at its next answer, and it climbs");
  const ek = T.markSyllable(g("mk-ek")), tho = T.markSyllable(g("mk-tho"));
  eq([ek.th, tho.th, ek.word], ["ป่า", "ป้า", "forest"], "the marks' tone is asked on ป่า and ป้า, real words");
  eq(T.readThai(ek.th)[0].tone, g("mk-ek").tone[0], "ป่า's tone is mai ek's answer");
  eq(T.readThai(tho.th)[0].tone, g("mk-tho").tone[0], "ป้า's tone is mai tho's answer");
  const vow = T.passportQuestions("vowels", { "vw-am": { stage: 1 }, "vw-aa": { stage: 1 }, "vw-i": { stage: 1 }, "vw-ii": { stage: 1 }, "vw-ai-malai": { stage: 1 } }, false, rnd);
  check(vow.length && vow.every((q) => (q.steps.length === 1) === !!T.ALWAYS_LIVE[q.id]), "the vowels passport skips long or short for the always-live ones");
}

// Audit item 5 (0.83): Sound it out reads real words you haven't learned, and no made-up ใ.
{
  let seed = 13; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const g = (th) => T.CURRICULUM.find((i) => i.th === th && i.tier === "glyph").id;
  const letters = [..."กดตบปมนหขคช"].map(g);
  const srs = Object.fromEntries([...letters, "vw-aa", "vw-i", "vw-ii", "vw-ai-malai", "vw-ai-muan", "mk-ek", "mk-tho"].map((id) => [id, { stage: 1 }]));
  const words = T.courseItems("th").filter((i) => i.tier !== "glyph");
  const maa = words.find((i) => i.th === "มา");
  srs[maa.id] = { stage: 1 };
  const kit = T.decodeKit(srs, false);
  check(kit.words.length >= 10 && kit.words.every((w) => !srs[w.id]), `real words you haven't started (${kit.words.length})`);
  check(!kit.words.some((w) => w.th === "มา"), "a started word isn't one (it's in the sprint)");
  check(kit.words.some((w) => w.th === "ไม่") && kit.words.some((w) => w.th === "หมา"), "ไม่ and หมา are");
  check(kit.words.every((w) => kit.nuclei.has(T.decodeNucleus(w.thRoman.split(" ·")[0]))), "each with a vowel sound you've met");
  const round = Array.from({ length: 30 }, () => T.decodeRound(kit, 15, rnd)).flat();
  check(round.filter((x) => x.unseen).length > round.length / 5, "a good share of each round is unseen real words");
  check(!round.some((x) => !x.unseen && x.text.includes("ใ")), "no made-up syllable uses ใ");
  eq(T.planToday({ srs: {}, reviewCount: 0, lessonQueue: [], leeches: [], log: {}, dailyMinutes: 12, decode: true }).planned.find((st) => st.id === "decode")?.label, "Sound out 15 new syllables", "the step's promise now holds");
}

// Audit item 6 (0.83): while lessons are blocked, the day aims at the blockers.
{
  const course = T.courseItems("th");
  const g = (th) => course.find((i) => i.tier === "glyph" && i.th === th);
  const base = { srs: {}, reviewCount: 3, lessonQueue: [], leeches: [], log: {}, dailyMinutes: 15, decode: true, sprint: true };
  const free = T.planToday(base).planned.map((st) => st.id);
  const stuck = { wait: { cards: [{ id: g("ข").id, label: "ข" }], words: 7, onClick: () => {} }, mixups: { label: "ค/ถ", onClick: () => {} } };
  const blockedPlan = T.planToday({ ...base, ...stuck });
  const blocked = blockedPlan.planned.map((st) => st.id);
  // 0.84.1: 0.83 dropped the sprint here, which took it away for weeks. Now it stays and drills the blockers.
  check(free.includes("sprint") && blocked.includes("sprint") && blocked.includes("wait"), `blocked: the sprint stays beside Waiting letters (${blocked.join(",")})`);
  // 0.89: one drill for weak spots a day, the one done longest ago, and Words after the lessons.
  {
    const k = (n) => T.todayKey(T.calendarDay(Date.now(), -n)), noop = () => {};
    const all = { ...base, dailyMinutes: 30, ...stuck, leeches: [{ th: "ก" }], recovery: { count: 2, onClick: noop }, words: { met: 12, due: 4, left: 900 } };
    const ids = (x) => T.planToday({ ...all, ...x }).planned.map((st) => st.id);
    const weak = (x) => ids(x).filter((id) => T.WEAK_SPOTS.includes(id));
    eq(ids({}).slice(0, 4), ["reviews", "sprint", "words", "recovery"], "a stuck day: reviews, sprint, Words, then one drill");
    eq(ids({ lessonQueue: [g("ก")] }).slice(0, 4), ["reviews", "sprint", "lessons", "words"], "with lessons ready they come before Words");
    const log = {}; const seen = [];
    for (let day = 0; day < 8; day += 1) { const [id] = weak({ log }); seen.push(id); const older = {}; Object.entries(log).forEach(([key, v]) => { older[T.todayKey(T.calendarDay(new Date(`${key}T12:00:00`).getTime(), -1))] = v; }); Object.keys(log).forEach((key) => delete log[key]); Object.assign(log, older, { [k(1)]: { [{ recovery: "recovery", wait: "waitDrill", mixups: "mixups", leech: "leech" }[id]]: 1 } }); }
    eq(seen, ["recovery", "wait", "mixups", "leech", "recovery", "wait", "mixups", "leech"], "the drills take turns");
    eq(weak({ log: { [k(1)]: { recovery: 1 }, [k(0)]: { recovery: 1 } } }), ["recovery"], "today's drill stays once it is done");
    const morning = T.planToday({ ...all, recovery: null }), pinned = T.planPinFor(morning, "th", 30);
    eq(weak({ recovery: null }), ["wait"], "with no recovery due, waiting letters go first");
    eq(weak({ pinned }), ["wait"], "a drill that comes due later doesn't push out the one the day started with");
    const old = { ...pinned, steps: [{ id: "reviews", label: "Reviews", min: 3 }, { id: "mixups", label: "Mix-ups", min: 2 }, { id: "wait", label: "Wait", min: 2 }] };
    check(T.planToday({ ...all, pinned: old }).planned.filter((st) => T.WEAK_SPOTS.includes(st.id)).every((st) => !st.disabled), "a day started before the update keeps its drills");
    // Everyday lines (0.90): after Words, before the drill; three lines open it, a finished round ticks it.
    eq(ids({ read: 88 }).slice(0, 5), ["reviews", "sprint", "words", "read", "recovery"], "everyday lines come after Words");
    eq([ids({ read: 2 }).includes("read"), T.planToday({ ...all, read: 88, log: { [k(0)]: { lineSets: 1 } } }).planned.find((st) => st.id === "read").done], [false, true], "it needs three lines, and a round ticks it");
    eq(T.planToday({ ...all, read: 88, wait: { cards: [{ id: "a", label: "◌้" }, { id: "b", label: "ข" }, { id: "c", label: "เ◌ือ" }], words: 3 } }).planned.find((st) => st.id === "read").aim, ["้", "ข"], "lines with the letters lessons wait on come first");
    const step = (words, today = {}) => T.planToday({ ...base, words, log: { [k(0)]: today } }).planned.find((st) => st.id === "words");
    eq([step({ met: 0, due: 0, left: 1000 }).label, step({ met: 5, due: 4, left: 9 }).note], ["Your first words", "4 to check, then new ones"], "the Words step says what waits");
    eq([step({ met: 5, due: 0, left: 9 }, { wordSets: 1, wordsNew: 6 }).done, step({ met: 5, due: 0, left: 9 }, { words: 4 }).done, step({ met: 5, due: 0, left: 9 }, { wordSets: 1, wordsNew: 6 }).note], [true, false, "6 new today"], "a finished sitting ticks it, a few answers don't");
    eq([step({ met: 9, due: 0, left: 0 }), step(null)], [undefined, undefined], "nothing due and nothing new, or the Lao course: no step");
  }
  const step = blockedPlan.planned.find((st) => st.id === "sprint");
  eq([step.aim, step.note], [[g("ข").id], "60 seconds · ข come up more"], "and is aimed at the waiting letters");
  check(!T.planToday(base).planned.find((st) => st.id === "sprint").aim, "with nothing waiting it isn't aimed");
  // A full day: recovery, tricky items, production and a heap of reviews can't squeeze it out.
  const full = { ...base, ...stuck, reviewCount: 60, leeches: [{ th: "ก" }], recovery: { count: 4, onClick: () => {} }, prod: { label: "Build and say", done: false, note: "", onClick: () => {} } };
  [10, 12, 15, 20].forEach((m) => check(T.planToday({ ...full, dailyMinutes: m }).planned.some((st) => st.id === "sprint"), `the sprint keeps its place on a full ${m}-minute day`));
  check(!T.planToday({ ...full, dailyMinutes: 5 }).planned.some((st) => st.id === "sprint"), "a full 5-minute day still puts reviews first");
  check(T.planToday({ ...base, lessonQueue: [g("ก")], wait: { cards: [{ label: "ข" }], words: 7, onClick: () => {} } }).planned.some((st) => st.id === "sprint"), "with lessons to take, the sprint stays");
  // The aimed sprint: waiting letters come up more, and a waiting vowel or mark gets its own deck every other day.
  {
    const met = {}; course.filter((i) => i.tier === "glyph" && i.level <= 2).forEach((i) => { met[i.id] = { stage: 1 }; });
    const decks = T.sprintDecks(met, false), open = T.sprintOpen(decks, {}, false);
    const deck = (id) => decks.find((d) => d.id === id);
    let sd = 11; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
    const share = (aim) => { let n = 0; for (let i = 0; i < 6000; i += 1) if (T.sprintPick(deck("letters").items, {}, null, rnd, aim).key === g("ข").id) n += 1; return n / 6000; };
    const plain = share(null), aimed = share([g("ข").id]);
    check(aimed > plain * 1.6 && aimed < plain * 2.6, `a waiting letter comes up about twice as often (${plain.toFixed(3)} to ${aimed.toFixed(3)})`);
    const vowel = deck("vowels").items[0].key, mark = deck("marks").items.find((x) => x.sign).sign;
    const days = Array.from({ length: 8 }, (_, i) => `2026-12-${String(i + 10).padStart(2, "0")}`);
    eq(days.map((d) => T.sprintSessionDeck(decks, open, {}, null, d).id), days.map(() => "letters"), "with nothing waiting the session keeps the ladder's deck");
    eq(days.map((d) => T.sprintSessionDeck(decks, open, {}, [g("ข").id], d).id), days.map(() => "letters"), "a waiting consonant is already in Letters");
    const meant = decks.map((d) => (d.meaning ? { ...d, ready: true } : d));
    eq(days.slice(0, 6).map((d) => T.sprintSessionDeck(meant, open, {}, null, d).id).filter((x) => x === "meanings").length, 2, "every third day is Meanings once it's open");
    const turn = days.map((d) => T.sprintSessionDeck(decks, open, {}, [vowel, mark], d).id);
    check(turn.filter((x) => x === "letters").length === 4 && turn.includes("vowels") && turn.includes("marks"), `a waiting vowel and mark take turns with Letters (${turn})`);
  }
  const [kho, tho, cho, khoh] = ["ค", "ถ", "ช", "ข"].map(g);
  const srs = Object.fromEntries([kho, tho, cho, khoh].map((i) => [i.id, { stage: 1 }]));
  const pairs = new Map([[T.pairKey(kho.id, tho.id), 6], [T.pairKey(cho.id, khoh.id), 2]]);
  eq(T.mixupPairs(pairs, course, srs, 1, new Set([khoh.id])).map((p) => [p.a.th, p.b.th].sort().join("/")), ["ข/ช"], "Mix-ups takes a blocker's pair first");
  const m = T.blockerMission(khoh, "class");
  eq([m.id, m.track, m.n, m.text], [`blk:${khoh.id}:class`, "second", 5, "Get ข's class right 5 times in your reviews"], "the week's mission aims at the blocker");
  eq(T.weekMission("2026-12-07", [], m.id)?.text, m.text, "and comes back from its id");
  const prog = (right, base) => T.missionProgress(m, { week: "2026-12-07", srs: { [khoh.id]: { stats: { second: [right, 30] } } }, base });
  eq([prog(4, 2), prog(9, 2).done, prog(2, null).n], [{ n: 2, done: false }, true, 0], "counted from the right answers since it began");
}

// Every screen renders (T1). The whole app is rendered to HTML in Node for each tab and tool,
// in each course, with and without "unlock all", so a crash on one screen fails CI instead of
// white-screening the phone. Effects don't run here; tests/smoke.cjs drives the built app in a browser.
{
  const entry = join(tmp, "ssr-entry.jsx");
  writeFileSync(entry, `import React from "react";
import { renderToString } from "react-dom/server.browser";
import App from ${JSON.stringify(join(root, "SuvarnaKani.jsx"))};
export const render = () => renderToString(React.createElement(App));`);
  const ssrOut = join(tmp, "ssr.mjs");
  await build({ entryPoints: [entry], bundle: true, format: "esm", platform: "node", jsx: "automatic", outfile: ssrOut, nodePaths: [join(root, "node_modules")], logLevel: "error", define: { "process.env.NODE_ENV": '"production"' } });
  const store = {};
  const noop = () => {};
  const saved = { window: globalThis.window, speechSynthesis: globalThis.speechSynthesis };
  globalThis.window = {
    localStorage: { getItem: (k) => store[k] ?? null, setItem: (k, v) => { store[k] = String(v); }, removeItem: (k) => { delete store[k]; } },
    location: { search: "", pathname: "/", hash: "", protocol: "file:", reload: noop }, history: { replaceState: noop, pushState: noop, back: noop },
    addEventListener: noop, removeEventListener: noop, matchMedia: () => ({ matches: false, addEventListener: noop, removeEventListener: noop }),
    speechSynthesis: { getVoices: () => [], addEventListener: noop, removeEventListener: noop, cancel: noop, speak: noop },
  };
  globalThis.speechSynthesis = globalThis.window.speechSynthesis;
  const { render } = await import(pathToFileURL(ssrOut).href);
  const version = /const APP_VERSION = "([^"]+)"/.exec(readFileSync(join(root, "SuvarnaKani.jsx"), "utf8"))[1];
  const screens = [["today"], ...["path", "garden", "decks"].map((s) => ["learn", s]), ["me"], ["practice"], ...["dojo", "shadow", "talk", "bank"].map((s) => ["ear", s]), ["tracer"],
    ...["reactor", "orbit", "bridge", "decode", "loans", "tonetaps", "sprint", "passport", "clock", "corral", "slicer", "fonts", "ride"].map((s) => ["lab", s]),
    ...["album", "library", "decoder", "street", "slicer"].map((s) => ["read", s])];
  // A learner well into the course: every item at Naga Adept, so sentences, patterns, production and trials all show.
  const deep = Object.fromEntries(T.courseItems("dual").map((i) => [i.id, { stage: 3, next: Date.now() + 86400000, ladder: null, grad: true, fsrs: { read: { S: 20, D: 5, last: Date.now() - 86400000, lapses: 0 }, second: { S: 20, D: 5, last: Date.now() - 86400000, lapses: 0 } } }]));
  const profiles = [["new", {}], ["deep", { srs: deep, garden: T.GARDEN_BEDS.map((b) => b.id), prefs: { production: true } }]];
  let rendered = 0;
  const renderOne = (label, state) => {
    store["suvarnakani.v1"] = JSON.stringify(state);
    try {
      const html = render();
      check(html.length > 2000, `${label}: rendered only ${html.length} characters`);
      rendered += 1;
    } catch (e) {
      check(false, `${label}: render threw ${String(e?.message || e).split("\n")[0]}`);
    }
  };
  renderOne("fresh install (onboarding)", {});
  for (const [pname, extra] of profiles) for (const mode of ["th", "lo", "dual"]) for (const sandbox of [false, true]) for (const [tab, sub] of screens) {
    renderOne(`${pname} ${mode}${sandbox ? " unlocked" : ""} ${tab}${sub ? "/" + sub : ""}`, { onboarded: true, seenVersion: version, mode, sandbox, tab, earTab: sub, labTab: sub, readTab: sub, learnPart: sub, ...extra });
  }
  // Damaged saves open the app (with the damage repaired) or the rescue screen, never a blank page (K1).
  const firstId = T.courseItems("dual")[0].id;
  const damaged = { onboarded: true, seenVersion: version, mode: "dual", srs: { [firstId]: null, x: { stage: 2, next: null }, y: { stage: 3, next: "soon", fsrs: 3 } }, sentSrs: { s: null }, prodSrs: { p: "x" }, garden: {}, log: [], trials: 5, prefs: "x", marks: null, dailyMinutes: "lots" };
  for (const tab of ["today", "learn", "practice", "read", "me", "nowhere"]) {
    renderOne(`damaged save ${tab}`, { ...damaged, tab });
    check(!/data-recovery/.test(render()), `damaged save ${tab}: repaired instead of the rescue screen`);
  }
  const rescue = (label, raw) => {
    store["suvarnakani.v1"] = raw;
    try {
      const html = render();
      check(/data-recovery="unreadable"/.test(html) && /couldn(’|'|&#x27;)t be read/.test(html), `${label}: shows the rescue screen`);
      rendered += 1;
    } catch (e) {
      check(false, `${label}: render threw ${String(e?.message || e).split("\n")[0]}`);
    }
  };
  rescue("unreadable save (cut-off JSON)", '{"onboarded":true,"srs":{"a":');
  rescue("unreadable save (a list)", "[1,2,3]");
  // Learn's parts, the moved drills and the pressed states (IA-8, IA-9, A11Y-8).
  const page = (state) => { store["suvarnakani.v1"] = JSON.stringify({ onboarded: true, seenVersion: version, mode: "th", ...state }); return render(); };
  const path = page({ tab: "learn", learnPart: "path" });
  check(/data-learn-part="path"/.test(path) && /data-river/.test(path) && !/Everyday words, one bed at a time/.test(path), "Learn opens on the path, without the garden");
  check(/data-placement/.test(path), "a newcomer sees the skip-ahead test on the path");
  check(!/data-placement/.test(page({ tab: "learn", learnPart: "path", trials: { "th:1": { passed: true, at: Date.now() } } })), "the skip-ahead test goes once a level test is passed");
  const meTab = page({ tab: "me" });
  check(/data-passport/.test(meTab) && /data-stages/.test(meTab) && !/data-passport/.test(path), "stamps and stage counts are on Me, not over the path (0.88)");
  check(!/data-script-stamps/.test(path), "the Script passport row is only in Practice");
  check(/aria-current="page"[^>]*data-subtab="path"|data-subtab="path"[^>]*aria-current="page"/.test(path), "the open part is marked as current");
  check(/aria-pressed=/.test(page({ tab: "read", readTab: "album" })), "chips say whether they're pressed");
  const garden = page({ tab: "learn", learnPart: "garden" });
  check(/Everyday words, one bed at a time/.test(garden) && !/data-river/.test(garden), "Garden shows only the Word Garden");
  check(/data-learn-part="decks"/.test(page({ tab: "learn", learnPart: "decks" })), "Decks renders");
  const moved = page({ tab: "read", readTab: "slicer" });
  check(/data-practice-back/.test(moved) && /Script Slicer/.test(moved), "an old save on Read → Slicer opens the Slicer in Practice");
  check(/data-live-region/.test(path), "the app has one live region for announcements");
  // With the course learned and no bed planted, Today says to plant one (IA-8).
  const learned = Object.fromEntries(T.courseItems("th").filter((i) => !i.garden).map((i) => [i.id, { stage: 3, next: Date.now() + 3 * 86400000, ladder: null, grad: true, fsrs: { read: { S: 20, D: 5, last: Date.now() - 86400000, lapses: 0 } } }]));
  const allTrials = Object.fromEntries(T.COURSE_LEVELS.map((l) => [`th:${l.n}`, { passed: true, at: Date.now() - 86400000 }]));
  check(/data-plant-nudge/.test(page({ tab: "today", srs: learned, trials: allTrials, garden: [] })), "Today asks to plant a bed when lessons run out");
  check(!/data-plant-nudge/.test(page({ tab: "today", srs: learned, trials: allTrials, garden: T.GARDEN_BEDS.map((b) => b.id) })), "no plant nudge once every bed is planted");
  // A broken run with a mend in hand shows the offer on Today; the week's lamps are on the session card (G8).
  const runDays = Object.fromEntries(Array.from({ length: 20 }, (_, i) => [T.todayKey(T.calendarDay(Date.now(), -(i + 3))), { reviews: 4 }]));
  check(/data-mend-use/.test(page({ tab: "today", log: runDays, marks: { mends: { n: 1, earned: 1 } } })), "Today offers a mend for a broken run");
  check(!/data-mend-use/.test(page({ tab: "today", log: runDays, marks: { mends: { n: 0, earned: 1 } } })), "no mend offer without a mend");
  check(/data-week-lamps/.test(page({ tab: "me", log: runDays })), "Me shows the week's lamps");
  // After Level 9 the home card follows the garden, and the river runs on through the beds (G10).
  const gardenSrs = { ...learned, ...Object.fromEntries(T.courseItems("th").filter((i) => i.garden === T.GARDEN_BEDS[0].id && i.box === 0).map((i) => [i.id, { stage: 1, next: Date.now() + 86400000 }])) };
  const doneHome = page({ tab: "today", srs: gardenSrs, trials: allTrials, garden: [T.GARDEN_BEDS[0].id] });
  check(new RegExp(`data-home-garden="${T.GARDEN_BEDS[0].id}"`).test(doneHome) && !/data-home-level/.test(doneHome), "after Level 9, Today shows the active bed instead of Level 9");
  check(/data-garden-box/.test(doneHome) && /Box 1 · /.test(doneHome), "the garden card names the box you're on");
  const doneMap = page({ tab: "learn", learnPart: "path", srs: gardenSrs, trials: allTrials, garden: [T.GARDEN_BEDS[0].id] });
  eq((doneMap.match(/data-garden-stop="/g) || []).length, T.GARDEN_BEDS.length, "every bed is a stop on the river");
  check(new RegExp(`data-garden-stop="${T.GARDEN_BEDS[0].id}" data-current-stop`).test(doneMap), "the planted bed is where you are");
  check(/data-river-plant=/.test(doneMap) && new RegExp(`data-stamp-bed="${T.GARDEN_BEDS[0].id}"`).test(page({ tab: "me", srs: gardenSrs, trials: allTrials, garden: [T.GARDEN_BEDS[0].id] })), "unplanted beds offer Plant, and the planted bed has a passport stamp");
  check(/data-garden-downstream/.test(page({ tab: "learn", learnPart: "path" })), "a new learner sees the garden downstream in one line");
  // A field mission on Today, Thai only (G11).
  check(/data-field-mission=/.test(page({ tab: "today", sandbox: true })), "Today shows this week's field mission");
  check(!/data-field-mission=/.test(page({ tab: "today", sandbox: true, mode: "lo" })), "no field missions in the Lao course yet");
  // Real-world sprint decks and passport stamps that say what they cover (G9).
  const lettersFluent = { sprint: { fluent: { letters: ["2026-11-01", "2026-11-02"] } } };
  const sprintPage = page({ tab: "lab", labTab: "sprint", sandbox: true, drills: lettersFluent });
  check(/data-sprint-decks="side"/.test(sprintPage) && /data-deck="signs"/.test(sprintPage), "the sprint lists the real-world decks");
  check(/data-ghost-picker/.test(sprintPage), "the sprint offers a ghost to race");
  const stale = page({ tab: "lab", labTab: "passport", sandbox: true, drills: { passport: { consonants: { stamp: "gold", pool: 8, full: 42, last: { acc: 1, median: 2 } } } } });
  check(/data-passport-stale="34"/.test(stale) && /Re-stamp: 34 new letters/.test(stale), "a gold on 8 letters asks for a re-stamp with 34 new");
  check(/gold · 8\/42/.test(stale), "the stamp shows the pool it was earned on");
  const sealed = page({ tab: "lab", labTab: "passport", sandbox: true, drills: { passport: { consonants: { stamp: "gold", pool: 42, full: 42, sealDay: "2026-11-25", last: { acc: 1, median: 2 } } } } });
  check(/data-passport-seal/.test(sealed) && /Full passport/.test(sealed), "a gold on all 42 shows the Full passport seal");
  console.log(`  screens rendered: ${rendered}`);
  globalThis.window = saved.window;
  globalThis.speechSynthesis = saved.speechSynthesis;
  // One version everywhere: package.json, APP_VERSION and the newest What's new entry.
  const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
  eq(pkg.version, version, "package.json version matches APP_VERSION");
  eq(/export const WHATS_NEW = \[\s*\{ v: "([^"]+)"/.exec(readFileSync(join(root, "content", "whats-new.js"), "utf8"))?.[1], version, "the newest What's new entry is for APP_VERSION");
}


// v0.84: skill-specific, bounded recovery and delayed recall.
{
  const at = Date.UTC(2026, 0, 1);
  const kho = T.CURRICULUM.find((i) => i.id === "g-kho");
  const glad = T.CURRICULUM.find((i) => i.id === "v-diijai");
  const am = T.CURRICULUM.find((i) => i.id === "vw-am");
  const srs = {
    [kho.id]: { stage: 1, ladder: 2, stats: { read: [18, 18], second: [2, 20] } },
    [glad.id]: { stage: 1, stats: { read: [0, 8], meaning: [0, 8], second: [8, 8] } },
    [am.id]: { stage: 1, stats: { read: [4, 10], second: [0, 10] } },
  };
  const course = [kho, glad, am], opts = { now: at, acc: new Map(), limit: 3 };
  const due = T.recoveryQueue(course, srs, {}, opts);
  check(due.some((c) => c.item === kho && c.skill === "class") && !due.some((c) => c.item === kho && c.skill === "read"), "recovery isolates a weak class, not its mastered reading");
  check(due.some((c) => c.item === glad && c.skill === "meaning"), "persistent word meaning gets its own recovery");
  check(!due.some((c) => c.item === am && c.skill === "length"), "removed vowel length never enters recovery");
  const c = due.find((c) => c.item === kho), q = T.recoveryQuestion(c, srs);
  check(q.matches("high class") && !q.matches("low"), "class recall accepts correct typed answer, rejects confusion");
  const qWord = T.recoveryQuestion(due.find((c) => c.item === glad), srs);
  check(qWord.matches("happy") && !qWord.matches("kind"), "meaning recovery checks true meaning");
  let rec = T.gradeRecovery(c, true, at);
  eq([rec.step, rec.due, !!rec.done], [1, at + 600000, false], "immediate success schedules 10-minute check, never mastery");
  check(!T.recoveryQueue(course, srs, { [c.key]: rec }, { ...opts, now: at + 1 }).some((x) => x.key === c.key), "early recovery unavailable");
  rec = T.gradeRecovery({ ...c, step: 1 }, true, rec.due, rec);
  eq([rec.step, rec.due], [2, at + 600000 + 86400000], "10-minute success schedules next-day recall");
  const fail = T.gradeRecovery({ ...c, step: 2 }, false, rec.due, rec);
  eq([fail.step, fail.done || false, fail.due], [0, false, rec.due + 600000], "delayed failure restarts teaching");
  rec = T.gradeRecovery({ ...c, step: 2 }, true, rec.due, rec);
  eq(rec.step, 3, "24-hour success schedules 72-hour recall");
  rec = T.gradeRecovery({ ...c, step: 3 }, true, rec.due, rec);
  check(rec.done && rec.delayedRight === 3 && rec.delayedSeen === 3, "three delayed passes complete recovery");
  check(!T.recoveryQueue(course, srs, { [c.key]: rec }, opts).some((x) => x.key === c.key), "completed recovery is not immediately reseeded by lifetime errors");
  check(T.recoveryQueue(course, { ...srs, [kho.id]: { ...srs[kho.id], stats: { ...srs[kho.id].stats, second: [2, 22] } } }, { [c.key]: rec }, opts).some((x) => x.key === c.key), "two fresh errors can reactivate recovery");
  const decoded = { text: "มา", real: {}, unseen: true }, first = T.decodeEncounter({}, decoded, false, true, false);
  eq(first.firstRecordedRead, [1, 1], "first recorded word has reading count");
  eq(first.firstRecordedTone, [0, 1], "first recorded word has tone count");
  eq(T.decodeEncounter(first, decoded, false, true, true), {}, "repeat word is not a new encounter");
  check(!T.decodeEncounter({}, decoded, true, true, true).firstRecordedRead, "tone-only checks do not count reading");
  const parts = T.reviewExtra({}, "th", { guessed: true, wallMs: 1200, feedbackMs: 300 }, "read", at);
  eq([parts.guessed, parts.wallMs, parts.feedbackMs], [1, 1200, 300], "separate wall and feedback durations are exported");
  const active = T.reviewExtra({}, "th", { activeMs: 2000, activeFeedbackMs: 300, attemptId: "test-1" }, "read", at);
  eq([active.activeMs, active.activeFeedbackMs, active.attemptId], [2000, 300, "test-1"], "active-time estimate and attempt identifier are exported");
  const pass = T.simulatePass(kho, { stage: 1, ladder: 3, part: "second", next: at, fsrs: { read: { S: 2, D: 5, last: at - 86400000, lapses: 0 }, second: { S: 1, D: 5, last: at - 86400000, lapses: 0 } } }, { read: 1, second: 0 }, { now: at, sit: (x) => x, lessonAt: at, rnd: () => 0.5, end: at + 86400000 });
  check(pass === Infinity, "isolated part cannot advance the ladder by itself");
  check(T.planToday({ srs: {}, reviewCount: 0, lessonQueue: [], leeches: [], log: {}, dailyMinutes: 20, recovery: { count: 2, onClick: () => {} } }).planned.some((s) => s.id === "recovery"), "recovery joins today's plan");
}

console.log(`${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
