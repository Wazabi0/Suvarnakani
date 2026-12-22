// Browser smoke test for the built app (run after `npm run build`): `node tests/smoke.cjs`.
// Serves dist/ on localhost and opens it on a Galaxy S25-sized screen. It visits every tab,
// every Practice tool, every Read tab, Settings and the daily session in each course, starts a
// few drills, then installs the service worker, goes offline and reloads. It fails on any
// uncaught exception or console error, a blank screen, or a page that scrolls sideways.
// Name runs to do only those: `node tests/smoke.cjs flow contrast` (th, lo, dual, offline …).
const http = require("http");
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

const root = path.join(__dirname, "..", "dist");
const KEY = "suvarnakani.v1";
const VERSION = /const APP_VERSION = "([^"]+)"/.exec(fs.readFileSync(path.join(__dirname, "..", "SuvarnaKani.jsx"), "utf8"))[1];
const TOOLS = ["words", "lines", "dojo", "shadow", "talk", "bank", "write", "reactor", "orbit", "bridge", "decode", "loans", "sprint", "passport", "tonetaps", "slicer", "fonts", "ride", "clock", "corral"];
const READ = ["Library", "Street Reader", "Decoder"];
const LEARN = ["garden", "decks", "path"];
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".webmanifest": "application/manifest+json", ".png": "image/png", ".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf", ".json": "application/json", ".mp3": "audio/mpeg", ".m4a": "audio/mp4", ".ogg": "audio/ogg" };

const problems = [];
let visited = 0;
const only = process.argv.slice(2);
const wanted = (label) => !only.length || only.includes(label);

function serve() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
      if (p.endsWith("/")) p += "index.html";
      const f = path.join(root, p);
      if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
      res.writeHead(200, { "content-type": TYPES[path.extname(f)] || "application/octet-stream", "cache-control": "no-cache" });
      fs.createReadStream(f).pipe(res);
    });
    server.listen(0, "127.0.0.1", () => resolve(server));
  });
}

async function session(browser, url, label, state, steps) {
  if (!wanted(label)) return;
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1, serviceWorkers: "block" });
  if (state) await ctx.addInitScript(([k, s]) => { if (!sessionStorage.getItem("seeded")) { localStorage.setItem(k, s); sessionStorage.setItem("seeded", "1"); } }, [KEY, typeof state === "string" ? state : JSON.stringify(state)]);
  const page = await ctx.newPage();
  let where = "load";
  page.on("pageerror", (e) => problems.push(`${label} @ ${where}: ${e.message.split("\n")[0]}`));
  page.on("console", (m) => { if (m.type() === "error") problems.push(`${label} @ ${where}: console.error ${m.text().slice(0, 200)}`); });
  await page.goto(url);
  await page.waitForTimeout(800);
  const step = async (name, fn) => {
    where = name;
    try { await fn(); await page.waitForTimeout(300); visited += 1; } catch (e) { problems.push(`${label} @ ${name}: ${e.message.split("\n")[0]}`); }
    // A phone-sized page widens its layout to fit what overflows, so innerWidth grows with it: measure against the screen.
    const st = await page.evaluate((w) => ({ text: (document.getElementById("root")?.innerText || "").trim().length, sw: document.documentElement.scrollWidth, w, rescue: document.querySelector("[data-recovery]")?.dataset.recovery || "" }), page.viewportSize().width);
    if (st.text < 20) problems.push(`${label} @ ${name}: the screen is blank`);
    if (st.rescue && !label.startsWith("unreadable")) problems.push(`${label} @ ${name}: the rescue screen opened (${st.rescue})`);
    if (st.sw > st.w + 1) problems.push(`${label} @ ${name}: the page scrolls sideways (${st.sw}px in a ${st.w}px screen)`);
  };
  await steps(page, step, label);
  await ctx.close();
}

(async () => {
  const server = await serve();
  const url = `http://127.0.0.1:${server.address().port}/`;
  const browser = await chromium.launch();
  try {
    // A first run: the three questions, the sound check, then the first lesson with its tone
    // primer and the letter-picking Try beat (S11, H7, L12).
    await session(browser, url, "fresh", null, async (page, step, label) => {
      await step("onboarding", () => page.getByText(/./).first().waitFor());
      for (const v of ["th", "none", "12"]) await step(`onboarding ${v}`, () => page.click(`[data-onb-opt="${v}"]`, { timeout: 2000 }));
      await step("sound check", async () => { await page.click("[data-sound-play]"); await page.click("[data-sound-heard]"); });
      await step("first lesson", async () => {
        await page.click("[data-nav=learn]");
        await page.click("[data-learn-lessons]", { timeout: 2000 });
        await page.waitForSelector("[data-tone-primer]", { timeout: 2000 });
        for (let i = 0; i < 3; i += 1) await page.click("[data-primer-next]");
        await page.click("[data-lesson-try]", { timeout: 2000 });
        if (!(await page.locator('[data-lesson-try-beat="glyph"]').count())) problems.push(`${label}: the first letter's Try beat doesn't show letters`);
        await page.click('[data-try-opt="wrong"]');
        if (!(await page.locator("[data-try-compare]").count())) problems.push(`${label}: a wrong letter isn't shown beside the right one`);
      });
    });
    // Glide (0.87): the old screen leaves as a copy nobody can tap or read out, the new one works from its
    // first frame, nothing stays behind, and a phone with animations off gets none of it.
    await session(browser, url, "motion", { onboarded: true, mode: "th", seenVersion: VERSION, srs: {}, prefs: { tonePrimerSeen: true } }, async (page, step, label) => {
      const leaving = () => page.locator("[data-leaving]").count();
      await step("a tab glides", async () => {
        const mid = await page.evaluate(() => new Promise((done) => {
          document.querySelector("[data-nav=learn]").click();
          requestAnimationFrame(() => requestAnimationFrame(() => {
            const box = document.querySelector("[data-leaving]");
            done({ box: !!box, inert: box?.inert, hidden: box?.getAttribute("aria-hidden"), named: box?.querySelectorAll("[id],[name],[role=dialog]").length, wide: document.documentElement.scrollWidth, moving: document.getAnimations().length, view: !!document.querySelector("[data-view=learn]") });
          }));
        }));
        if (!mid.box || !mid.moving) problems.push(`${label}: changing tabs doesn't move`);
        if (!mid.inert || mid.hidden !== "true" || mid.named) problems.push(`${label}: the screen that leaves can still be reached (${JSON.stringify(mid)})`);
        if (!mid.view) problems.push(`${label}: the new screen waits for the movement`);
        if (mid.wide > 413) problems.push(`${label}: the page is ${mid.wide}px wide while it moves`);
      });
      await step("taps in a row", async () => {
        await page.evaluate(() => ["practice", "today", "read", "learn"].forEach((id) => document.querySelector(`[data-nav=${id}]`).click()));
        await page.waitForSelector("[data-view=learn]", { timeout: 2000 });
        await page.waitForTimeout(1000);
        if (await leaving()) problems.push(`${label}: ${await leaving()} old screens stayed behind`);
      });
      await step("a lesson opens, moves on and folds back", async () => {
        await page.click("[data-learn-lessons]", { timeout: 2000 });
        await page.click("[data-lesson-try]", { timeout: 2000 });
        await page.click("[data-try-opt=right]", { timeout: 2000 });
        await page.click("[data-lesson-next]", { timeout: 2000 });
        await page.waitForSelector("[data-lesson-meet]", { timeout: 2000 });
        await page.keyboard.press("Escape");
        if (await page.locator("[data-leave-go]").count()) await page.click("[data-leave-go]");
        await page.waitForSelector("[data-frame]", { state: "detached", timeout: 2000 });
        await page.waitForTimeout(1000);
        if (await leaving()) problems.push(`${label}: the lesson stayed behind after it closed`);
      });
      await step("animations off", async () => {
        await page.emulateMedia({ reducedMotion: "reduce" });
        const n = await page.evaluate(() => new Promise((done) => { document.querySelector("[data-nav=read]").click(); requestAnimationFrame(() => requestAnimationFrame(() => done(document.querySelectorAll("[data-leaving]").length))); }));
        if (n) problems.push(`${label}: the screen still moves with animations off`);
      });
    });
    // A save with damaged parts opens the app with the damage repaired; an unreadable one opens
    // the rescue screen, which must not overwrite the saved data (K1).
    await session(browser, url, "damaged", { onboarded: true, sandbox: true, mode: "dual", seenVersion: VERSION, srs: { a: null, b: { stage: 2, next: null } }, garden: {}, log: [], trials: 5 }, async (page, step) => {
      for (const t of ["today", "learn", "me"]) await step(`tab ${t}`, () => page.click(`[data-nav=${t}]`));
    });
    // A class slip brings back only the class (PL1), with the rule to say the name (UN1).
    {
      const now = Date.now(), D = 864e5, f = (S, l) => ({ S, D: 5, last: now - l * D, lapses: 0 });
      const srs = { "g-kho": { stage: 1, ladder: 2, next: now - 60e3, part: "second", fsrs: { read: f(2, 1), second: f(0.5, 0) } } };
      await session(browser, url + "?go=reviews", "class part", { onboarded: true, mode: "th", seenVersion: VERSION, srs }, async (page, step, label) => {
        await step("class alone", async () => {
          await page.waitForSelector('[data-review-only="class"]', { timeout: 3000 });
          if (!(await page.locator("[data-class-rule]").count())) problems.push(`${label}: the class rule doesn't show before the first class question`);
          if (await page.locator("#review-input").count()) problems.push(`${label}: the class-only card still asks for the reading`);
          await page.getByText("River Spirits").click();
          await page.waitForSelector("[data-class-rule-name]", { timeout: 2000 });
        });
      });
    }
    // A tone mark read as a vowel: the two families side by side (UN4).
    {
      const now = Date.now(), D = 864e5, f = (S, l) => ({ S, D: 5, last: now - l * D, lapses: 0 });
      const srs = { "mk-ek": { stage: 1, ladder: 0, next: now - 60e3, stats: { read: [0, 5] }, fsrs: { read: f(1, 1), second: f(1, 1) } } };
      await session(browser, url + "?go=reviews", "sign family", { onboarded: true, mode: "th", seenVersion: VERSION, srs }, async (page, step, label) => {
        await step("mark typed as a vowel", async () => {
          await page.waitForSelector('[data-review-family="mark"]', { timeout: 3000 });
          await page.fill("#review-input", "i");
          await page.keyboard.press("Enter");
          if (!(await page.locator('[data-mark-syllable="ป่า"]').count())) problems.push(`${label}: the mark's tone isn't asked on ป่า`);
          await page.getByText("Low", { exact: true }).first().click();
          await page.waitForSelector('[data-sign-family-card="vowel"]', { timeout: 2000 });
        });
      });
    }
    // A miss on another card's answer: the contrast holds Next until both questions are answered (audit item 1).
    {
      const now = Date.now(), D = 864e5, f = (S, l) => ({ S, D: 5, last: now - l * D, lapses: 0 });
      const srs = { "g-kho2": { stage: 1, ladder: 1, next: now - 60e3, fsrs: { read: f(1, 1), second: f(1, 1) } }, "g-tho-thung": { stage: 1, ladder: 1, next: now + D, fsrs: { read: f(1, 1), second: f(1, 1) } } };
      await session(browser, url + "?go=reviews", "contrast", { onboarded: true, mode: "th", seenVersion: VERSION, srs, prefs: { classRule: true } }, async (page, step, label) => {
        await step("ค typed as ถ", async () => {
          await page.waitForSelector("#review-input", { timeout: 3000 });
          await page.fill("#review-input", "th");
          await page.keyboard.press("Enter");
          await page.getByText("River Spirits").click();
          if (await page.locator("[data-contrast]").count()) problems.push(`${label}: the contrast covers the answer before Next`);
          await page.click("[data-review-next]");
          await page.waitForSelector('[data-contrast="read"]', { timeout: 2000 });
          if (!(await page.locator("[data-review-next]").isDisabled())) problems.push(`${label}: Next works before the contrast is answered`);
          for (let i = 0; i < 2; i += 1) {
            await page.click('[data-contrast-opt="right"]');
            await page.waitForTimeout(900);
          }
          await page.waitForSelector('[data-contrast-step="done"]', { timeout: 2000 });
          if (await page.locator("[data-review-next]").isDisabled()) problems.push(`${label}: Next stays off after both contrast questions`);
        });
      });
    }

    // Recovery: a persistent class error gets free recall, schedules the delayed check, and does not change SRS.
    {
      const now = Date.now();
      const card = { stage: 1, ladder: 2, next: now + 864e5, stats: { read: [12, 12], second: [1, 12] }, fsrs: { read: { S: 3, D: 5, last: now, lapses: 0 }, second: { S: .2, D: 9, last: now, lapses: 8 } } };
      await session(browser, url, "recall recovery", { onboarded: true, tab: "today", mode: "th", seenVersion: VERSION, srs: { "g-kho": card }, dailyMinutes: 20 }, async (page, step, label) => {
        await step("recovery teach", async () => {
          await page.click("[data-session-card]", { timeout: 5000 });
          await page.click("[data-plan-step=recovery]", { timeout: 2000 });
          await page.waitForSelector('[data-recovery-skill="class"][data-recovery-step="0"]');
          await page.getByText("Hide explanation and recall").click();
          await page.fill("[data-recovery-input]", "high");
          await page.getByText("Check recall", { exact: true }).click();
          await page.waitForSelector('[data-recovery-result="right"]');
          await page.click("[data-finish]", { timeout: 2000 });
        });
        await step("recovery persisted", async () => {
          await page.waitForTimeout(1200);
          const saved = await page.evaluate((k) => JSON.parse(localStorage.getItem(k)), KEY);
          const rec = saved.drills?.recovery?.["g-kho|class"];
          if (!rec || rec.step !== 1 || rec.done || rec.due < Date.now()) problems.push(label + ": delayed check was not persisted");
          if (saved.srs["g-kho"].ladder !== card.ladder || saved.srs["g-kho"].next !== card.next || saved.srs["g-kho"].stats.second[1] !== 12) problems.push(label + ": recovery changed SRS");
        });
      });
    }
    // Moving around (0.85): tabs keep their scroll place, a finished sheet runs the step its button
    // names, no sheet opens on its "done" title, and the main button keeps its place.
    {
      const now = Date.now(), D = 864e5, f = (S, l) => ({ S, D: 5, last: now - l * D, lapses: 0 });
      const card = (due) => ({ stage: 1, ladder: 1, next: now + due, fsrs: { read: f(1, 1), second: f(1, 1) } });
      const srs = { "g-kho2": card(-60e3), "g-tho-thung": card(D) };
      const prefs = { classRule: true, toolsSeen: Object.fromEntries(TOOLS.map((t) => [t, true])) };
      await session(browser, url, "flow", { onboarded: true, mode: "th", seenVersion: VERSION, srs, prefs, dailyMinutes: 20 }, async (page, step, label) => {
        const at = () => page.evaluate(() => Math.round(window.scrollY));
        const nav = async (t) => { await page.click(`[data-nav=${t}]`); await page.waitForTimeout(450); }; // once it stands still: the test tool scrolls to reach a moving button
        const place = async (what, want) => { const y = await at(); if (Math.abs(y - want) > 2) problems.push(`${label}: ${what} is at ${y}px, not ${want}px`); };
        await step("tabs keep their place", async () => {
          await page.setViewportSize({ width: 412, height: 560 }); // short, so that Practice scrolls
          await nav("learn");
          await page.evaluate(() => window.scrollTo(0, 600));
          await nav("practice");
          await place("Practice, opened from a scrolled Learn,", 0);
          await page.evaluate(() => window.scrollTo(0, 300)); // or as far as Practice goes: it is short since 0.88
          const left = await at();
          if (!left) problems.push(`${label}: Practice doesn't scroll, so its place can't be checked`);
          await page.click("[data-tool=dojo]"); // on screen from there: a click on one that isn't would scroll first
          await page.waitForTimeout(150);
          await place("a tool", 0);
          await page.goBack();
          await page.waitForTimeout(250);
          await place("Practice after a tool", left);
          await nav("learn");
          await place("Learn on coming back", 600);
          await page.reload();
          await page.waitForTimeout(800);
          await place("Learn after a reload", 600);
          await page.setViewportSize({ width: 412, height: 915 });
        });
        await step("Mix-ups hands over", async () => {
          await page.evaluate((t) => new Promise((done, fail) => {
            const req = indexedDB.open("suvarnakani");
            req.onerror = () => fail(req.error);
            req.onsuccess = () => {
              const tx = req.result.transaction("reviews", "readwrite");
              for (let i = 0; i < 3; i += 1) tx.objectStore("reviews").add({ t: t + i, id: "g-kho2", track: "confuse", p: "g-tho-thung" });
              tx.oncomplete = () => { req.result.close(); done(); };
              tx.onerror = () => fail(tx.error);
            };
          }), now - 36e5);
          await page.reload();
          await nav("today");
          await page.click("[data-session-card]");
          await page.waitForSelector("[data-plan-step=mixups]", { timeout: 6000 });
          await page.evaluate(() => {
            window.__titles = [];
            const see = () => document.querySelectorAll("[data-frame] h2").forEach((h) => { if (window.__titles.at(-1) !== h.textContent) window.__titles.push(h.textContent); });
            new MutationObserver(see).observe(document.body, { subtree: true, childList: true, characterData: true });
          });
          await page.click("[data-plan-step=mixups]");
          const sheet = page.locator("[data-frame]").last();
          await sheet.waitFor({ timeout: 2000 });
          for (let i = 0; i < 6; i += 1) {
            await sheet.locator(".grid button").first().click();
            await sheet.getByRole("button", { name: "Next", exact: true }).click();
          }
          const first = await page.evaluate(() => window.__titles[0]);
          if (!/^Mix-ups 1 /.test(first)) problems.push(`${label}: Mix-ups opens on "${first}"`);
          const said = (await page.locator("[data-finish]").innerText()).trim();
          if (!said.startsWith("Next:")) problems.push(`${label}: Mix-ups ends on "${said}", not the next step`);
          await page.click("[data-finish]");
          await page.waitForTimeout(400);
          if (await page.locator("[data-session-list]").count() && !(await page.locator("[data-frame]").count())) problems.push(`${label}: Mix-ups said "${said}" but went back to the step list`);
          const titles = await page.evaluate(() => window.__titles);
          if (titles.some((t) => /complete$/.test(t))) problems.push(`${label}: a sheet opened on its finished screen (${titles.join(" → ")})`);
        });
        // The main button has one place (0.86): asking, right, wrong, and on every sheet of the session.
        await step("the main button stays put", async () => {
          const where = () => page.evaluate(() => {
            const frame = [...document.querySelectorAll("[data-frame]")].pop() || document.querySelector("[data-session]");
            const main = frame && [...frame.querySelectorAll(".sk-foot [data-main]")].filter((e) => e.offsetParent !== null);
            if (!main) return null;
            const r = main[0]?.getBoundingClientRect();
            const stage = frame.querySelector("[data-stage]");
            return { n: main.length, top: r && Math.round(r.top), bottom: r && Math.round(r.bottom), high: innerHeight, says: main[0]?.innerText, title: frame.querySelector("h2")?.textContent, body: (frame.querySelector(".sk-frame-body")?.scrollHeight || 0) - (frame.querySelector(".sk-frame-body")?.clientHeight || 0), stage: stage?.clientHeight };
          });
          const seen = [];
          const look = async () => {
            const w = await where();
            if (!w) return;
            if (w.n !== 1) problems.push(`${label}: ${w.n} main buttons on "${w.title}"`);
            else if (w.bottom > w.high) problems.push(`${label}: "${w.says}" is off the screen on "${w.title}"`);
            if (w.body > 2) problems.push(`${label}: "${w.title}" scrolls ${w.body}px as a whole, so its button can move`);
            if (w.n === 1) seen.push(w);
          };
          await look();
          await page.fill("#review-input", "th");
          await look();
          await page.keyboard.press("Enter");
          await look();
          await page.locator("[data-frame] [data-answers] button").first().click();
          await look();
          await page.click("[data-review-next]");
          await look();
          const tops = [...new Set(seen.map((w) => w.top))];
          if (seen.length < 5 || tops.length !== 1) problems.push(`${label}: the main button moves in a review (${seen.map((w) => `${w.says} ${w.top}`).join(", ")})`);
        });
      });
    }
    const broken = '{"onboarded":true,"srs":{"a":';
    await session(browser, url, "unreadable", broken, async (page, step, label) => {
      await step("rescue screen", async () => {
        await page.waitForSelector('[data-recovery="unreadable"]', { timeout: 3000 });
        await page.waitForTimeout(1200); // give any stray save a chance to run
        if ((await page.evaluate((k) => localStorage.getItem(k), KEY)) !== broken) problems.push(`${label}: the unreadable save was overwritten`);
      });
    });
    const prefs = { toolsSeen: Object.fromEntries(TOOLS.map((t) => [t, true])) };
    for (const mode of ["th", "lo", "dual"]) {
      // Thai mode carries a few falling/high mix-ups, so Ear Dojo offers the focus drill (H4).
      const ear = mode === "th" ? { confusions: { "falling>high": 5, "high>falling": 2 } } : undefined;
      // And four words met by ear, so Words offers walking mode (0.91).
      const words = Object.fromEntries(["น้ำ", "กิน", "ดี", "ไป"].map((th) => [th, { n: 1, due: 1, last: 1, t0: 1, ok: 2, miss: 0, dir: "hear" }]));
      const state = { onboarded: true, sandbox: true, mode, seenVersion: VERSION, prefs, srs: {}, ...(ear ? { ear } : {}), words };
      await session(browser, url, mode, state, async (page, step, label) => {
        for (const t of ["today", "learn", "practice", "read", "me"]) await step(`tab ${t}`, () => page.click(`[data-nav=${t}]`));
        await page.click("[data-nav=learn]");
        for (const l of LEARN) await step(`learn ${l}`, () => page.click(`[data-subtab=${l}]`));
        // Settings (0.88): four groups; back in a group leads to the list, and closing from the list leaves.
        await step("settings", async () => {
          await page.click('[aria-label="Settings"]');
          for (const g of ["course", "reading", "sound", "phone"]) {
            await page.click(`[data-setting-group=${g}]`, { timeout: 2000 });
            await page.waitForSelector("[data-sheet-back]", { timeout: 2000 });
            await page.waitForTimeout(350);
            const wide = await page.evaluate(() => { const d = document.querySelector("[role=dialog]"); return d.scrollWidth - d.clientWidth; });
            if (wide > 1) problems.push(`${label} @ settings ${g}: ${wide}px too wide`);
            if (g === "sound") await page.goBack(); else await page.keyboard.press("Escape");
            await page.waitForSelector("[data-settings-top]", { timeout: 2000 });
          }
          await page.click("[data-hear-pref]");
          if ((await page.getAttribute("[data-hear-pref]", "aria-checked")) !== "false") problems.push(`${label} @ settings: the hear-it switch doesn't switch`);
          await page.click("[data-hear-pref]");
          await page.keyboard.press("Escape");
          await page.waitForSelector("[role=dialog]", { state: "detached", timeout: 2000 });
        });
        for (const tool of TOOLS) {
          await step(`tool ${tool}`, async () => { await page.click("[data-nav=practice]"); await page.click(`[data-tool=${tool}]`); await page.waitForSelector("[data-practice-back]", { timeout: 3000 }); });
        }
        // Words, Sprint, Sound it out, Loanwords and Tone in three taps are Thai only for now.
        const runs = [["words", "[data-words-start]"], ["lines", "[data-lines-start]"], ["sprint", "[data-sprint-start]"], ["decode", "[data-decode-start]"], ["tonetaps", "[data-decode-start]"], ["loans", "[data-loan-start]"], ["dojo", "[data-ear-start]"]].filter(([t]) => mode !== "lo" || t === "dojo");
        for (const [tool, sel] of runs) {
          await step(`run ${tool}`, async () => {
            await page.click("[data-nav=practice]");
            await page.click(`[data-tool=${tool}]`);
            const b = page.locator(sel).first();
            if (!(await b.count())) { problems.push(`${label} @ run ${tool}: no ${sel} button`); return; }
            await b.click({ timeout: 2000 });
            await page.waitForTimeout(400);
            for (let i = 0; i < 3; i += 1) {
              const o = page.locator("[data-lines-check],[data-lines-ok],[data-words-next],[data-words-opt],[data-sprint-opt],[data-step-opt],[data-read-opt],[data-loan-opt]").first();
              if (await o.count()) await o.click({ timeout: 1000 }).catch(() => {});
              await page.waitForTimeout(200);
            }
            // A round runs on its own frame (0.86): Escape leaves it, and a sprint asks first.
            if (!(await page.locator("[data-frame]").count())) problems.push(`${label} @ run ${tool}: the round didn't open on the study frame`);
            await page.keyboard.press("Escape");
            if (await page.locator("[data-leave-go]").count()) await page.click("[data-leave-go]");
            await page.waitForSelector("[data-frame]", { state: "detached", timeout: 2000 });
          });
        }
        await page.click("[data-nav=read]");
        for (const r of READ) await step(`read ${r}`, () => page.getByRole("button", { name: r, exact: true }).first().click());
        // Real sign text (L1, L2, L5): abbreviations and times in the Decoder, written prices and dates, real spacing.
        if (mode === "th") {
          await step("walking mode", async () => {
            await page.click("[data-nav=practice]");
            await page.click("[data-tool=words]");
            await page.click("[data-words-listen]", { timeout: 2000 });
            await page.click("[data-listen-lock]", { timeout: 2000 });
            await page.locator("[data-listen-pocket]").click();
            if (!(await page.locator("[data-listen-pocket]").count())) problems.push(`${label}: a tap opens the pocket screen`);
            await page.locator("[data-listen-pocket]").click({ delay: 1000 });
            await page.waitForSelector("[data-listen-pocket]", { state: "detached", timeout: 2000 });
            await page.keyboard.press("Escape");
            await page.waitForSelector("[data-frame]", { state: "detached", timeout: 2000 });
          });
          await step("ear focus drill", async () => {
            await page.click("[data-nav=practice]");
            await page.click("[data-tool=dojo]");
            const b = page.locator("[data-focus-start]");
            if (!(await b.count())) { problems.push(`${label}: Ear Dojo offers no focus drill for a falling/high mix-up`); return; }
            await b.click();
            await page.waitForSelector("[data-focus]", { timeout: 3000 });
            await page.locator("[data-focus] .grid button").first().click();
            await page.waitForSelector("[data-focus-next]", { timeout: 2000 });
            await page.keyboard.press("Escape");
          });
          await step("decoder signs", async () => {
            await page.click("[data-nav=read]");
            await page.getByRole("button", { name: "Decoder", exact: true }).first().click();
            await page.fill("#decoder-input", "เปิด จ.-ศ. 08.30-16.30 น.");
            const sp = page.locator("[data-decoder-special]");
            if ((await sp.count()) < 5) { problems.push(`${label}: the Decoder marked ${await sp.count()} of 5 abbreviations and times`); return; }
            await sp.nth(1).click();
            if (!(await page.locator('[data-sign-card="abbr"]').count())) problems.push(`${label}: tapping an abbreviation in the Decoder shows no card`);
          });
          await step("clock on the sign", async () => {
            await page.click("[data-nav=practice]");
            await page.click("[data-tool=clock]");
            await page.click('[data-clock-show="sign"]', { timeout: 2000 });
            if (!(await page.waitForSelector("[data-clock-sign]", { timeout: 2000 }).catch(() => null))) problems.push(`${label}: Market Clock's On the sign view shows no tag`);
            await page.click('[data-clock-kind="date"]');
            await page.locator("[data-clock-opt]").first().click({ timeout: 2000 });
          });
          await step("street reader spacing", async () => {
            await page.click("[data-nav=read]");
            await page.getByRole("button", { name: "Street Reader", exact: true }).first().click();
            const chip = page.locator("[data-real-spacing]").first();
            if (!(await chip.count())) { problems.push(`${label}: Street Reader has no Real spacing chip`); return; }
            await chip.click();
          });
        }
        await step("daily session", async () => {
          await page.click("[data-nav=today]");
          const b = page.locator("[data-start-session]:visible").first();
          if (await b.count()) await b.click();
        });
      });
    }
    // Offline: install the service worker, cut the network, reload. The app must still open.
    if (wanted("offline")) {
      const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true });
      await ctx.addInitScript(([k, s]) => { if (!localStorage.getItem(k)) localStorage.setItem(k, s); }, [KEY, JSON.stringify({ onboarded: true, mode: "th", seenVersion: VERSION, srs: {} })]);
      const page = await ctx.newPage();
      page.on("pageerror", (e) => problems.push(`offline: ${e.message.split("\n")[0]}`));
      await page.goto(url);
      await page.evaluate(async () => { if (!navigator.serviceWorker.controller) await navigator.serviceWorker.register("sw.js"); await navigator.serviceWorker.ready; });
      await page.waitForTimeout(1500);
      await ctx.setOffline(true);
      await page.reload();
      await page.waitForTimeout(1200);
      const text = await page.evaluate(() => (document.getElementById("root")?.innerText || "").trim().length);
      if (text < 20) problems.push("offline: the app didn't open without a network");
      else visited += 1;
      const csp = await page.evaluate(() => document.querySelector('meta[http-equiv="Content-Security-Policy"]')?.content || "");
      if (!/connect-src 'self'(;|$)/.test(csp)) problems.push("the installed app has no Content-Security-Policy limiting it to its own site");
      await ctx.close();
    }
  } finally {
    await browser.close();
    server.close();
  }
  console.log(`smoke: ${visited} screens checked`);
  if (problems.length) { console.error(problems.map((p) => "✗ " + p).join("\n")); process.exit(1); }
  console.log("smoke: no errors, blank screens or sideways scrolling");
})();
