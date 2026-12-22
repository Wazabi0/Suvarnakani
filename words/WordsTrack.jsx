import React, { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronLeft, Search, Volume2, X } from "lucide-react";
import { KNOWN_STEP, answerCard, claimKnown, dayStart, inCourse, meaningOptions, meaningRight, startSitting, wordStats } from "./track.js";

/**
 * The Words track's screens: the start card, a sitting, its summary and the word list.
 * The app passes in what it owns (voice, readings, fonts, saving), so this file has no copy of it:
 *   list, state, setState, srs   the words, their memory here, and the course's memory
 *   speak(text)                  the app's Thai voice
 *   canRead(th)                  whether every letter of a word has been taught
 *   roman(text), polite(line)    the reading system and polite particle from Settings
 *   drill                        "tap" or "type": how a meaning is answered
 */
const CARD_SECONDS = 30; // a longer pause on one card doesn't eat the sitting's minutes
const OPTIONS_WAIT = 600; // the word shows alone first, so you recall before you recognise
const THAI = { fontFamily: "'Noto Serif Thai', 'Noto Sans Thai', serif" };
const thaiSize = (t) => ([...t].length > 12 ? "text-4xl" : [...t].length > 7 ? "text-5xl" : "text-6xl");
const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

const main = "min-h-14 w-full rounded-2xl bg-amber-500 px-4 py-3 text-base font-bold text-black active:opacity-90";
const plain = "min-h-14 w-full rounded-2xl border border-white/15 bg-white/[0.04] px-4 py-3 text-base font-semibold text-white active:bg-white/[0.1]";

/** Bar on top, word in the middle, buttons that stay put at the bottom. */
function DefaultFrame({ top, children, actions }) {
  return (
    <div className="flex min-h-[70dvh] flex-col" data-words-frame>
      <div className="min-h-8">{top}</div>
      <div className="flex flex-1 flex-col items-center justify-center py-4 text-center">{children}</div>
      <div className="min-h-[8.5rem] space-y-2">{actions}</div>
    </div>
  );
}

function Hear({ onClick, label = "Hear it again" }) {
  return <button type="button" onClick={onClick} aria-label={label} className="mt-3 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white"><Volume2 size={20} /></button>;
}

export default function WordsTrack({ list, state, setState, srs = {}, speak, canRead = () => false, roman = (x) => x, polite = (x) => x, drill = "tap", minutes = 5, session = false, muted = false, onAnswer, onFinish, haptic = () => {}, announce = () => {}, Frame = DefaultFrame, now = () => Date.now() }) {
  const by = useMemo(() => new Map(list.map((w) => [w.th, w])), [list]);
  const [view, setView] = useState("home");
  const [sitting, setSitting] = useState(null);
  const spent = useRef(0);

  const stats = useMemo(() => wordStats(list, state, srs, now()), [list, state, srs, view]); // eslint-disable-line react-hooks/exhaustive-deps
  const card = sitting?.queue[0] || null;

  const begin = (mins = minutes) => {
    spent.current = 0;
    const s = startSitting({ list, state, srs, now: now(), minutes: mins });
    setSitting(s); setView(s.queue.length ? "sit" : "home");
  };
  const step = (res, th) => {
    if (res.record) setState((m) => ({ ...m, [th]: res.record }));
    setSitting(res.sitting);
    if (!res.sitting.queue.length) { setView("done"); onFinish?.(res.sitting); }
  };
  /** A finished card: the answer, and how long it was on screen. */
  const next = (ok, ms) => {
    spent.current += Math.min(CARD_SECONDS, ms / 1000);
    if (card.kind === "ask") onAnswer?.({ th: card.th, ok, dir: card.dir, review: card.review, first: card.first, ms });
    step(answerCard(sitting, state, ok, now(), spent.current), card.th);
  };
  const know = (ms) => { spent.current += Math.min(CARD_SECONDS, ms / 1000); step(claimKnown(sitting, now(), spent.current), card.th); };

  if (view === "list") return <WordList list={list} state={state} srs={srs} speak={speak} roman={roman} onBack={() => setView("home")} now={now()} />;

  if (view === "sit" && card) {
    return (
      <Turn key={`${sitting.answers}|${sitting.queue.length}|${card.th}|${card.kind}`} card={card} sitting={sitting} by={by} list={list} step={state[card.th]?.n || 0}
        {...{ speak, canRead, roman, polite, drill, muted, haptic, announce, Frame, now }} onNext={next} onKnow={know} onStop={() => setView(sitting.answers ? "done" : "home")} />
    );
  }

  if (view === "done" && sitting) {
    const tomorrow = Object.entries(state).filter(([th, r]) => by.has(th) && !inCourse(by.get(th), srs) && r.due <= dayStart(now(), 1)).length;
    const learnt = sitting.met.filter((th) => state[th]);
    return (
      <Frame top={null} actions={<><button type="button" className={main} onClick={() => begin()} data-words-again>{`${plural(minutes, "more minute")}`}</button><button type="button" className={plain} onClick={() => setView("home")}>Done</button></>}>
        <div className="text-3xl font-bold text-white" data-words-done>{learnt.length ? plural(learnt.length, "new word") : "Words done"}</div>
        <p className="mt-2 text-slate-300">{sitting.right} of {plural(sitting.answers, "answer")} right. {tomorrow ? `${plural(tomorrow, "word")} to check tomorrow.` : "Nothing due tomorrow."}</p>
        {learnt.length > 0 && <ul className="mt-5 w-full max-w-sm divide-y divide-white/10 text-left">{learnt.map((th) => <li key={th} className="flex items-baseline justify-between gap-3 py-2"><span className="text-xl text-white" lang="th" style={THAI}>{th}</span><span className="text-right text-sm text-slate-300">{by.get(th).meaning}</span></li>)}</ul>}
        {sitting.left > 0 && <p className="mt-3 text-sm text-slate-400">{plural(sitting.left, "more word")} due when you have time.</p>}
      </Frame>
    );
  }

  const fresh = stats.met === 0;
  return (
    <div data-words-home>
      <div className="flex items-baseline justify-between gap-3">
        <div className="text-3xl font-bold tabular-nums text-white">{stats.met}<span className="text-base font-semibold text-slate-400"> of {(stats.total - stats.course).toLocaleString("en")} words met</span></div>
        <button type="button" onClick={() => setView("list")} className="min-h-11 text-sm font-semibold text-slate-200 underline underline-offset-4" data-words-list>All words</button>
      </div>
      <div className="mt-2 flex h-2.5 gap-0.5 overflow-hidden rounded-full bg-white/10" role="img" aria-label={`${stats.known} known, ${stats.met - stats.known} still learning`}><div className="bg-emerald-400" style={{ width: `${(stats.known / stats.total) * 100}%` }} /><div className="bg-amber-400" style={{ width: `${((stats.met - stats.known) / stats.total) * 100}%` }} /></div>
      <p className="mt-2 text-sm text-slate-300">{fresh ? "Learn the most useful Thai words by sound, without waiting for the letters. Two right answers today, then checks after 1, 3 and 7 days." : `${stats.known} past the 7-day check · ${stats.due ? `${stats.due} due now` : "nothing due now"}`}</p>
      {!session && stats.course > 0 && <p className="mt-1 text-sm text-slate-400">{plural(stats.course, "word")} you already review with their letters {stats.course === 1 ? "isn't" : "aren't"} asked here.</p>}
      <button type="button" onClick={() => begin()} className={`${main} mt-4`} data-words-start>{fresh ? "Learn your first words" : stats.due ? `Check ${stats.due}, then new words` : "Learn new words"}</button>
    </div>
  );
}

/**
 * One card. It is a new component for every turn, so nothing of the last card (its answer, its
 * options) can show for a moment on the next one.
 */
function Turn({ card, sitting, by, list, step, speak, canRead, roman, polite, drill, muted, haptic, announce, Frame, now, onNext, onKnow, onStop }) {
  const word = by.get(card.th);
  const [shown, setShown] = useState(false); // the answer is on screen
  const [picked, setPicked] = useState(null); // { ok, th } for a tapped or typed answer
  const [options, setOptions] = useState(null);
  const [typed, setTyped] = useState("");
  const [peek, setPeek] = useState(false); // "Show the word" on a sound-only card
  const at = useRef(now());
  const timer = useRef(null);
  // Past its 3-day check a word is asked by sound alone, as you'd meet it in a conversation.
  const soundOnly = !muted && card.kind === "ask" && card.dir === "hear" && card.review && step >= 2;
  useEffect(() => {
    if (card.kind === "meet" || card.dir === "hear") speak?.(word.th);
    if (card.kind === "ask" && card.dir === "hear" && drill === "tap") {
      const near = sitting.queue.slice(1).map((c) => by.get(c.th));
      timer.current = setTimeout(() => setOptions(meaningOptions(word, list, Math.random, near)), OPTIONS_WAIT);
    }
    return () => clearTimeout(timer.current);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const next = (ok) => onNext(ok, now() - at.current);
  const mark = (ok, th = null) => {
    if (picked) return;
    setPicked({ ok, th }); setShown(true); haptic(ok ? "ok" : "bad"); announce(ok ? "Right" : `It means ${word.meaning}`);
    if (ok) timer.current = setTimeout(() => next(true), 550);
    else speak?.(word.th);
  };

  const total = sitting.answers + sitting.queue.reduce((a, c) => a + (c.kind === "meet" ? 2 : c.need), 0);
  const top = (
    <div className="flex items-center gap-3">
      <button type="button" onClick={onStop} aria-label="Stop here" className="-ml-2 flex h-11 w-11 items-center justify-center rounded-full text-slate-300"><X size={20} /></button>
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-label="This sitting" aria-valuemin={0} aria-valuemax={total} aria-valuenow={sitting.answers}><div className="h-full rounded-full bg-amber-400 transition-[width] duration-300 motion-reduce:transition-none" style={{ width: `${total ? (sitting.answers / total) * 100 : 0}%` }} /></div>
      <span className="w-10 text-right text-sm tabular-nums text-slate-400">{sitting.right}</span>
    </div>
  );
  const thai = <div className={`${thaiSize(word.th)} leading-[1.5] text-white`} lang="th" translate="no" style={THAI} data-word>{word.th}</div>;
  const reading = <div className="mt-1 text-lg text-slate-300" data-word-roman>{roman(word.roman)}</div>;
  const example = <div className="mt-5 text-slate-300"><div className="text-xl leading-relaxed" lang="th" translate="no" style={THAI}>{polite(word.ex)}</div><div className="text-sm text-slate-400">{word.en}</div></div>;

  if (card.kind === "meet") {
    return (
      <Frame top={top} actions={<><button type="button" className={main} onClick={() => next(true)} data-words-next>Got it, ask me</button><button type="button" className="min-h-11 w-full text-sm text-slate-300 underline underline-offset-4" onClick={() => onKnow(now() - at.current)} data-words-know>I know this one</button></>}>
        <div className="mb-2 text-sm font-semibold text-amber-300">New word</div>
        {thai}{reading}
        <div className="mt-3 text-2xl font-bold text-white" data-word-meaning>{word.meaning}</div>
        {example}
        <Hear onClick={() => speak?.(word.th)} />
      </Frame>
    );
  }
  if (card.dir === "say") {
    return (
      <Frame top={top} actions={shown
        ? <div className="grid grid-cols-2 gap-2"><button type="button" className={plain} onClick={() => { haptic("bad"); next(false); }} data-words-miss>Missed it</button><button type="button" className={main} onClick={() => { haptic("ok"); next(true); }} data-words-ok>Said it</button></div>
        : <button type="button" className={main} onClick={() => { setShown(true); speak?.(word.th); }} data-words-show>Check</button>}>
        <div className="text-3xl font-bold text-white" data-word-meaning>{word.meaning}</div>
        {shown ? <div className="mt-4">{thai}{reading}</div> : <div className="mt-3 text-slate-300">Say it in Thai, out loud</div>}
        {shown && <Hear onClick={() => speak?.(word.th)} />}
      </Frame>
    );
  }
  const hidden = soundOnly && !peek && !shown;
  const reads = canRead(word.th);
  let actions;
  if (shown && !picked?.ok) {
    actions = (
      <><button type="button" className={main} onClick={() => next(false)} data-words-next>Next</button>
        {drill === "type" && typed.trim() && <button type="button" className="min-h-11 w-full text-sm text-slate-300 underline underline-offset-4" onClick={() => next(true)} data-words-mine>My answer was right too</button>}</>
    );
  } else if (drill === "type") {
    actions = (
      <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); if (typed.trim()) mark(meaningRight(typed, word)); }}>
        <input value={typed} onChange={(e) => setTyped(e.target.value)} aria-label="Meaning in English" placeholder="Meaning in English" autoComplete="off" autoCapitalize="off" spellCheck={false} enterKeyHint="go" autoFocus className="min-h-14 w-full min-w-0 rounded-2xl border border-white/20 bg-white/[0.04] px-4 text-lg text-white placeholder:text-slate-500" data-words-input />
        <button type="submit" className="min-h-14 rounded-2xl bg-amber-500 px-5 font-bold text-black">Check</button>
      </form>
    );
  } else {
    actions = (
      <div className="grid grid-cols-2 gap-2" data-words-options={options ? "ready" : "wait"}>
        {(options || [0, 1, 2, 3]).map((o, i) => options
          ? <button key={o.th} type="button" disabled={!!picked} onClick={() => mark(o.th === word.th, o.th)} data-words-opt={o.th === word.th ? "right" : "wrong"} className={`min-h-16 rounded-2xl border-2 px-3 py-2 text-base font-semibold leading-snug text-white ${picked && o.th === word.th ? "border-emerald-400 bg-emerald-500/20" : "border-white/10 bg-white/[0.04] active:bg-white/[0.1]"}`}>{o.meaning}</button>
          : <div key={i} className="min-h-16 rounded-2xl border-2 border-white/5" />)}
      </div>
    );
  }
  return (
    <Frame top={top} actions={actions}>
      {hidden
        ? <><button type="button" onClick={() => speak?.(word.th)} aria-label="Hear it again" className="flex h-24 w-24 items-center justify-center rounded-full bg-amber-500 text-black"><Volume2 size={36} /></button><button type="button" onClick={() => setPeek(true)} className="mt-3 min-h-11 text-sm text-slate-300 underline underline-offset-4" data-words-peek>Show the word</button></>
        : <>{thai}{(!reads || shown) && reading}<Hear onClick={() => speak?.(word.th)} /></>}
      <div className="mt-3 min-h-16" aria-live="polite">
        {picked && !picked.ok && <div data-words-answer><div className="text-2xl font-bold text-white">{word.meaning}</div>{picked.th && <div className="mt-1 text-sm text-slate-300">You picked {by.get(picked.th).meaning}: <span lang="th" style={THAI}>{picked.th}</span></div>}</div>}
        {picked?.ok && <div className="flex items-center justify-center gap-1 font-bold text-emerald-300"><Check size={18} />Right</div>}
      </div>
    </Frame>
  );
}

const PAGE = 60;
function WordList({ list, state, srs, speak, roman, onBack, now }) {
  const [q, setQ] = useState("");
  const [more, setMore] = useState(PAGE);
  const find = q.trim().toLowerCase();
  const bare = (x) => x.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const rows = useMemo(() => (find ? list.filter((w) => w.th.includes(find) || w.meaning.toLowerCase().includes(find) || bare(w.roman).replace(/-/g, "").includes(bare(find).replace(/[- ]/g, ""))) : [...list].sort((a, b) => (state[b.th] ? 1 : 0) - (state[a.th] ? 1 : 0) || a.rank - b.rank)), [list, find, state]);
  const status = (w) => {
    if (inCourse(w, srs)) return "In your reviews";
    const r = state[w.th];
    if (!r) return "";
    if (r.due <= now) return "Due now";
    const days = Math.max(1, Math.round((r.due - dayStart(now)) / 864e5));
    return `${r.n >= KNOWN_STEP ? "Known, " : ""}${days === 1 ? "tomorrow" : `in ${days} days`}`;
  };
  return (
    <div data-words-all>
      <button type="button" onClick={onBack} className="-ml-1 flex min-h-11 items-center gap-1 text-sm font-semibold text-slate-200"><ChevronLeft size={18} />Words</button>
      <label className="mt-1 flex items-center gap-2 rounded-2xl border border-white/15 bg-white/[0.04] px-3"><Search size={18} className="text-slate-400" /><input value={q} onChange={(e) => { setQ(e.target.value); setMore(PAGE); }} placeholder="Thai, reading or English" aria-label="Search the words" className="min-h-12 w-full min-w-0 bg-transparent text-base text-white placeholder:text-slate-500 focus:outline-none" data-words-search /></label>
      <ul className="mt-3 divide-y divide-white/10">
        {rows.slice(0, more).map((w) => (
          <li key={w.th}><button type="button" onClick={() => speak?.(w.th)} className="flex min-h-14 w-full items-center gap-3 py-2 text-left"><span className="min-w-0 flex-1"><span className="text-xl text-white" lang="th" style={THAI}>{w.th}</span> <span className="text-sm text-slate-400">{roman(w.roman)}</span><span className="block text-sm text-slate-300">{w.meaning}</span></span><span className="shrink-0 text-right text-xs text-slate-400">{status(w)}</span></button></li>
        ))}
      </ul>
      {!rows.length && <p className="mt-6 text-center text-slate-300">No word matches "{q.trim()}".</p>}
      {rows.length > more && <button type="button" onClick={() => setMore(more + PAGE)} className={`${plain} mt-3`}>Show more</button>}
    </div>
  );
}
