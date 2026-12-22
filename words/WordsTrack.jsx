import React, { useEffect, useMemo, useRef, useState } from "react";
import { Headphones, Search, Volume2 } from "lucide-react";
import { KNOWN_STEP, LISTEN_MIN, answerCard, claimKnown, dayStart, inCourse, meaningOptions, meaningRight, metWords, startSitting, wordStats } from "./track.js";
import Listen from "./Listen.jsx";

/**
 * The Words track's screens: the start card, a sitting, its summary and the word list.
 * The app passes in what it owns (voice, readings, fonts, saving), so this file has no copy of it:
 *   list, state, setState, srs   the words, their memory here, and the course's memory
 *   speak(text)                  the app's Thai voice
 *   canRead(th)                  whether every letter of a word has been taught
 *   roman(text), polite(line)    the reading system and polite particle from Settings
 *   drill                        "tap" or "type": how a meaning is answered
 *   autoStart                    open straight into a sitting, as a step of the daily session does
 *   away                         when time off began: nothing new comes due after it
 *   play(parts), stop(), onHeard walking mode: plays [{ th }] or [{ en }] in turn, resolves once heard
 *   ui                           the study frame: Run, Stage, Foot, Main, Side, Ask, Verdict, RoundFoot
 */
const CARD_SECONDS = 30; // a longer pause on one card doesn't eat the sitting's minutes
const OPTIONS_WAIT = 600; // the word shows alone first, so you recall before you recognise
const THAI = { fontFamily: "'Noto Serif Thai', 'Noto Sans Thai', serif" };
const thaiSize = (t) => ([...t].length > 12 ? "text-4xl" : [...t].length > 7 ? "text-5xl" : "text-6xl");
const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

const plain = "min-h-14 w-full rounded-2xl border border-white/15 px-4 text-base font-semibold text-slate-200 hover:bg-white/5";

function Hear({ onClick, label = "Hear it again" }) {
  return <button type="button" onClick={onClick} aria-label={label} className="mx-auto mt-3 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white"><Volume2 size={20} /></button>;
}

export default function WordsTrack({ list, state, setState, srs = {}, speak, canRead = () => false, roman = (x) => x, polite = (x) => x, drill = "tap", minutes = 3, autoStart = false, away = Infinity, muted = false, play, stop, onHeard, onAnswer, onFinish, haptic = () => {}, announce = () => {}, ui, now = () => Date.now() }) {
  const by = useMemo(() => new Map(list.map((w) => [w.th, w])), [list]);
  const open = (mins) => startSitting({ list, state, srs, now: Math.min(now(), away), minutes: mins });
  const [sitting, setSitting] = useState(() => (autoStart ? open(minutes) : null));
  const [view, setView] = useState(sitting?.queue.length ? "sit" : "home"); // home | sit | done | list | listen
  const spent = useRef(0);

  const stats = useMemo(() => wordStats(list, state, srs, Math.min(now(), away)), [list, state, srs, view]); // eslint-disable-line react-hooks/exhaustive-deps
  const card = sitting?.queue[0] || null;

  const begin = () => {
    spent.current = 0;
    const s = open(minutes);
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
    const res = answerCard(sitting, state, ok, now(), spent.current);
    if (card.kind === "ask") onAnswer?.({ word: by.get(card.th), ok, dir: card.dir, review: card.review, first: card.first, step: state[card.th]?.n || 0, learned: !state[card.th] && !!res.record, ms });
    step(res, card.th);
  };
  const know = (ms) => { spent.current += Math.min(CARD_SECONDS, ms / 1000); step(claimKnown(sitting, now(), spent.current), card.th); };

  // The phone's back button closes the list before it leaves Words.
  ui.useBack(view === "list", () => setView("home"));

  if (view === "list") return <WordList list={list} state={state} srs={srs} speak={speak} roman={roman} onBack={() => setView("home")} now={now()} />;

  if (view === "listen") return <Listen list={list} state={state} srs={srs} speak={play} stop={stop} roman={roman} polite={polite} muted={muted} onHeard={onHeard} onLeave={() => setView("home")} ui={ui} now={now} />;

  // The sitting and its end screen share one frame: it stays put, and only what's inside changes.
  const { Run, Stage, RoundFoot } = ui;
  if (view === "sit" && card) {
    const turn = `${sitting.answers}|${sitting.queue.length}|${card.th}|${card.kind}`;
    const total = sitting.answers + sitting.queue.reduce((a, c) => a + (c.kind === "meet" ? 2 : c.need), 0);
    return (
      <Run title="Words" at={sitting.answers} of={total} count={`${sitting.right} right`} turn={turn} onLeave={() => setView("home")}>
        <Turn key={turn} card={card} sitting={sitting} by={by} list={list} record={state[card.th]}
          {...{ speak, canRead, roman, polite, drill, muted, haptic, announce, ui, now }} onNext={next} onKnow={know} />
      </Run>
    );
  }

  if (view === "done" && sitting) {
    const tomorrow = Object.entries(state).filter(([th, r]) => by.has(th) && !inCourse(by.get(th), srs) && r.due <= dayStart(now(), 1)).length;
    const learnt = sitting.met.filter((th) => state[th]);
    return (
      <Run title="Words" turn="over" onLeave={() => setView("home")}>
        <Stage>
          <div className="text-center">
            <div className="text-3xl font-bold text-white" data-words-done>{learnt.length ? plural(learnt.length, "new word") : "Words done"}</div>
            <p className="mt-2 text-slate-300">{sitting.right} of {plural(sitting.answers, "answer")} right. {tomorrow ? `${plural(tomorrow, "word")} to check tomorrow.` : "Nothing due tomorrow."}</p>
            {sitting.left > 0 && <p className="mt-1 text-sm text-slate-400">{plural(sitting.left, "more word")} due when you have time.</p>}
          </div>
          {learnt.length > 0 && <ul className="mx-auto mt-5 w-full max-w-sm divide-y divide-white/10">{learnt.map((th) => <li key={th} className="flex items-baseline justify-between gap-3 py-2"><span className="text-xl text-white" lang="th" style={THAI}>{th}</span><span className="text-right text-sm text-slate-300">{by.get(th).meaning}</span></li>)}</ul>}
        </Stage>
        <RoundFoot onAgain={begin} again={plural(minutes, "more minute")} data-words-again />
      </Run>
    );
  }

  const { Foot, Main, Side } = ui;
  const canListen = play && metWords(list, state, srs).length >= LISTEN_MIN;
  const fresh = stats.met === 0, size = stats.total - stats.course;
  return (
    <Stage data-words-home>
      <div className="text-center">
        <div className="text-7xl font-black leading-none tabular-nums text-white">{stats.met}</div>
        <div className="mt-2 text-lg text-slate-300">of {size.toLocaleString("en")} words met</div>
        <div className="mx-auto mt-5 flex h-2.5 max-w-sm gap-0.5 overflow-hidden rounded-full bg-white/10" role="img" aria-label={`${stats.known} known, ${stats.met - stats.known} still learning`}><div className="bg-emerald-400" style={{ width: `${(stats.known / size) * 100}%` }} /><div className="bg-amber-400" style={{ width: `${((stats.met - stats.known) / size) * 100}%` }} /></div>
        <p className="mx-auto mt-4 max-w-sm text-base leading-relaxed text-slate-300">{fresh ? "The most useful Thai words first, by sound. Two right answers today, then checks after 1, 3 and 7 days." : `${stats.known} past the 7-day check · ${stats.due ? `${stats.due} due now` : "nothing due now"}`}</p>
        {stats.course > 0 && <p className="mx-auto mt-2 max-w-sm text-sm text-slate-400">{plural(stats.course, "more word is", "more words are")} already in your reviews, so {stats.course === 1 ? "it isn't" : "they aren't"} asked here.</p>}
        <button type="button" onClick={() => setView("list")} className="mt-3 min-h-11 px-3 text-base font-semibold text-amber-300" data-words-list>See all words</button>
      </div>
      {(stats.due > 0 || stats.left > 0 || canListen) && <Foot>{canListen && <Side onClick={() => setView("listen")} data-words-listen><span className="flex items-center gap-2"><Headphones size={18} />Listen</span></Side>}{(stats.due > 0 || stats.left > 0) && <Main onClick={begin} data-words-start>{fresh ? "Learn your first words" : stats.due ? `Check ${stats.due}, then new words` : "Learn new words"}</Main>}</Foot>}
    </Stage>
  );
}

/**
 * One card. It is a new component for every turn, so nothing of the last card (its answer, its
 * options) can show for a moment on the next one.
 */
function Turn({ card, sitting, by, list, record, speak, canRead, roman, polite, drill, muted, haptic, announce, ui, now, onNext, onKnow }) {
  const { Stage, Foot, Main, Side, Ask, Verdict } = ui;
  const word = by.get(card.th);
  const [shown, setShown] = useState(false); // the answer is on screen
  const [picked, setPicked] = useState(null); // { ok, th } for a tapped or typed answer
  const [options, setOptions] = useState(null);
  const [typed, setTyped] = useState("");
  const [peek, setPeek] = useState(false); // "Show the word" on a sound-only card
  const at = useRef(now());
  const timer = useRef(null);
  // Past its 3-day check a word is asked by sound alone, as you'd meet it in a conversation.
  const soundOnly = !muted && card.kind === "ask" && card.dir === "hear" && card.review && (record?.n || 0) >= 2;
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

  const thai = <div className={`${thaiSize(word.th)} text-center leading-[1.5] text-white`} lang="th" translate="no" style={THAI} data-word data-shared={word.th}>{word.th}</div>;
  const reading = <div className="mt-1 text-center text-lg text-slate-300" data-word-roman>{roman(word.roman)}</div>;
  const hear = <Hear onClick={() => speak?.(word.th)} />;

  if (card.kind === "meet") {
    return (
      <>
        <Stage>
          <div className="mb-2 text-center text-sm font-semibold text-amber-300">New word</div>
          {thai}{reading}
          <div className="mt-3 text-center text-2xl font-bold text-white" data-word-meaning>{word.meaning}</div>
          <div className="mt-5 text-center text-xl leading-relaxed text-slate-200" lang="th" translate="no" style={THAI}>{word.th === "ครับ" ? word.ex : polite(word.ex)}</div>
          <div className="text-center text-[0.9375rem] text-slate-400">{word.en}</div>
          {hear}
        </Stage>
        <Foot><Side onClick={() => onKnow(now() - at.current)} data-words-know>I know it</Side><Main onClick={() => next(true)} data-words-next>Got it, ask me</Main></Foot>
      </>
    );
  }
  if (card.dir === "say") {
    // The word in a situation: its scene, a different one each time round (0.90).
    const seen = record ? record.ok + record.miss : 0;
    const [before, after] = word.scenes.length ? word.scenes[seen % word.scenes.length].split("_") : [];
    return (
      <>
        <Stage>
          <div className="text-balance text-center text-3xl font-bold text-white" data-word-meaning>{word.meaning}</div>
          {before != null && <p className="mx-auto mt-3 max-w-md text-balance text-center text-lg leading-relaxed text-slate-300" data-word-scene>{before}{shown ? <span className="font-semibold text-amber-300" lang="th" translate="no" style={THAI}>{word.th}</span> : <span className="mx-0.5 inline-block w-14 border-b-2 border-amber-400" role="img" aria-label="blank">&nbsp;</span>}{after}</p>}
          {shown ? <div className="mt-4">{thai}{reading}{hear}</div> : <Ask>Say it in Thai, out loud</Ask>}
        </Stage>
        <Foot>
          {shown
            ? <><Side onClick={() => { haptic("bad"); next(false); }} data-words-miss>Missed it</Side><Main onClick={() => { haptic("ok"); next(true); }} data-words-ok>Said it</Main></>
            : <Main onClick={() => { setShown(true); speak?.(word.th); }} data-words-show>Check</Main>}
        </Foot>
      </>
    );
  }
  const hidden = soundOnly && !peek && !shown;
  const wrong = shown && !picked?.ok;
  return (
    <>
      <Stage>
        {hidden
          ? <div className="text-center"><button type="button" onClick={() => speak?.(word.th)} aria-label="Hear it again" className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-amber-500 text-black"><Volume2 size={36} /></button><button type="button" onClick={() => setPeek(true)} className="mt-3 min-h-11 text-sm text-slate-300 underline underline-offset-4" data-words-peek>Show the word</button></div>
          : <>{thai}{(!canRead(word.th) || shown) && reading}{hear}</>}
        {!shown && <Ask>What does it mean?</Ask>}
        {wrong && <Verdict ok={false} title={word.meaning} data-words-answer>{picked.th ? <p>You picked {by.get(picked.th).meaning}, which is <span className="text-lg" lang="th" style={THAI}>{picked.th}</span> ({roman(by.get(picked.th).roman)}).</p> : <p>You typed "{typed.trim()}". <button type="button" className="min-h-11 underline underline-offset-4" onClick={() => next(true)} data-words-mine>Count it as right</button></p>}</Verdict>}
      </Stage>
      {drill === "tap" && (
        <div className="grid grid-cols-2 gap-2 pt-2" data-words-options={options ? "ready" : "wait"}>
          {(options || [0, 1, 2, 3]).map((o, i) => (options
            ? <button key={o.th} type="button" disabled={!!picked} onClick={() => mark(o.th === word.th, o.th)} data-words-opt={o.th === word.th ? "right" : "wrong"} className={`min-h-16 rounded-2xl border-2 px-3 py-2 text-base font-semibold leading-snug text-white ${!picked ? "border-white/10 bg-white/[0.06] active:bg-white/[0.12]" : o.th === word.th ? "border-emerald-400 bg-emerald-500/20" : o.th === picked.th ? "border-rose-400 bg-rose-500/20" : "border-white/10 bg-white/[0.04] opacity-50"}`}>{o.meaning}</button>
            : <div key={i} aria-hidden="true" className="min-h-16 rounded-2xl border-2 border-white/5" />))}
        </div>
      )}
      {drill === "type" && !shown && (
        <form id="words-type" className="pt-2" onSubmit={(e) => { e.preventDefault(); if (typed.trim()) mark(meaningRight(typed, word)); }}>
          <input value={typed} onChange={(e) => setTyped(e.target.value)} aria-label="Meaning in English" placeholder="Meaning in English" autoComplete="off" autoCapitalize="off" spellCheck={false} enterKeyHint="go" autoFocus className="min-h-14 w-full min-w-0 rounded-2xl border border-white/20 bg-white/[0.04] px-4 text-lg text-white placeholder:text-slate-500" data-words-input />
        </form>
      )}
      <Foot>
        {wrong ? <Main onClick={() => next(false)} data-words-next>Next</Main>
          : picked?.ok ? <Main disabled>Right</Main>
          : drill === "type" ? <Main type="submit" form="words-type" disabled={!typed.trim()}>{typed.trim() ? "Check" : "Type the meaning"}</Main>
          : <Main disabled>Pick the meaning</Main>}
      </Foot>
    </>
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
      <div className="flex items-center gap-1">
        <label className="flex min-w-0 flex-1 items-center gap-2 rounded-2xl border border-white/15 bg-white/[0.04] px-3"><Search size={18} className="text-slate-400" /><input value={q} onChange={(e) => { setQ(e.target.value); setMore(PAGE); }} placeholder="Thai, reading or English" aria-label="Search the words" className="min-h-12 w-full min-w-0 bg-transparent text-base text-white placeholder:text-slate-500 focus:outline-none" data-words-search /></label>
        <button type="button" onClick={onBack} className="min-h-11 shrink-0 pl-3 text-base font-semibold text-amber-300" data-words-list-done>Done</button>
      </div>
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
