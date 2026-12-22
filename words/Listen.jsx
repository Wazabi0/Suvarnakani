import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Lock, Pause, Play } from "lucide-react";
import { listenList, spokenMeaning } from "./track.js";

/**
 * Walking mode (0.91): the words you've met, by ear only. Nothing to tap: it plays a word, waits
 * while you think, then says the answer. It changes no word's place, as nobody checks you.
 *
 *   speak(list)   plays [{ th }] or [{ en }] in turn; resolves true once heard
 *   stop()        cuts the sound off
 */
const THAI = { fontFamily: "'Noto Serif Thai', 'Noto Sans Thai', serif" };
const THINK = 3000; // to think of a meaning, or to say the word out loud
const HOLD = 800;
const rest = (ms) => new Promise((r) => { setTimeout(r, ms); });

export default function Listen({ list, state, srs = {}, speak, stop, roman = (x) => x, polite = (x) => x, muted = false, onHeard, onLeave, ui, now = () => Date.now() }) {
  const { Run, Stage, Foot, Main, Side, RoundFoot } = ui;
  const [items, setItems] = useState(() => listenList({ list, state, srs, now: now() }));
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(!muted);
  const [open, setOpen] = useState(false); // the answer has been said
  const [locked, setLocked] = useState(false);
  const run = useRef(0);
  const item = items[idx];

  useEffect(() => {
    if (!playing || !item) return undefined;
    const me = (run.current += 1);
    const live = () => run.current === me;
    const { word, say } = item;
    // A phone without the voice gives up at once: the wait keeps the words readable then.
    const play = async (parts) => { if (!live()) return; const from = now(); if (!(await speak(parts)) && live()) await rest(Math.max(0, 1200 - (now() - from))); };
    const thai = { th: word.th }, english = { en: spokenMeaning(word.meaning) };
    setOpen(false);
    (async () => {
      await play([say ? english : thai]);
      if (live()) await rest(THINK);
      if (!live()) return;
      setOpen(true);
      await play(say ? [thai, thai] : [english, thai, { th: polite(word.ex) }]);
      if (live()) await rest(900);
      if (live()) { onHeard?.(word); setIdx((i) => i + 1); }
    })();
    return () => { run.current += 1; stop?.(); };
  }, [idx, playing, items]); // eslint-disable-line react-hooks/exhaustive-deps

  const again = () => { setItems(listenList({ list, state, srs, now: now() })); setIdx(0); setPlaying(true); };
  const heard = new Set(items.map((x) => x.word.th)).size;
  if (!item) {
    return (
      <Run title="Listen" at={items.length} of={items.length} turn="done" onLeave={onLeave}>
        <Stage><div className="text-center"><div className="text-3xl font-bold text-white" data-listen-done>{heard} words heard</div><p className="mt-2 text-base text-slate-300">Each came once in Thai and once in English.</p></div></Stage>
        <RoundFoot onAgain={again} again="Listen again" data-listen-again />
      </Run>
    );
  }
  const { word, say } = item;
  const showThai = !say || open, showEnglish = say || open;
  return (
    <Run title="Listen" at={idx} of={items.length} count={`${idx + 1} of ${items.length}`} turn={idx} onLeave={onLeave}>
      <Stage key={idx} data-listen={say ? "say" : "hear"}>
        <div className="text-center">
          <div className="text-base font-semibold text-amber-300">{muted ? "The sound is off. Turn it on to listen." : say ? "Say it in Thai" : "What does it mean?"}</div>
          <div className={`mt-3 text-6xl leading-[1.5] text-white ${showThai ? "" : "invisible"}`} lang="th" translate="no" style={THAI}>{word.th}</div>
          <div className={`text-lg text-slate-300 ${showThai ? "" : "invisible"}`}>{roman(word.roman)}</div>
          <div className={`mt-3 text-balance text-2xl font-bold text-white ${showEnglish ? "" : "invisible"}`}>{word.meaning}</div>
        </div>
      </Stage>
      <Foot>
        <Side onClick={() => setLocked(true)} data-listen-lock><span className="flex items-center gap-2"><Lock size={18} />Pocket</span></Side>
        <Main onClick={() => setPlaying(!playing)} disabled={muted} data-listen-play={playing ? "on" : "off"}>{playing ? <><Pause size={20} />Pause</> : <><Play size={20} />Play</>}</Main>
      </Foot>
      {locked && <Pocket onOpen={() => setLocked(false)} />}
    </Run>
  );
}

/** A black screen that ignores everything but a held finger, for a phone in a pocket. */
function Pocket({ onOpen }) {
  const timer = useRef(null);
  const [held, setHeld] = useState(false);
  const up = () => { clearTimeout(timer.current); setHeld(false); };
  const down = () => { setHeld(true); clearTimeout(timer.current); timer.current = setTimeout(onOpen, HOLD); };
  useEffect(() => () => clearTimeout(timer.current), []);
  return createPortal(
    <button type="button" aria-label="Hold to unlock" autoFocus onPointerDown={down} onPointerUp={up} onPointerCancel={up} onPointerLeave={up} onContextMenu={(e) => e.preventDefault()}
      onClick={(e) => { if (e.detail === 0) onOpen(); /* a key or a screen reader, not a touch */ }}
      className="fixed inset-0 z-[200] flex select-none items-end justify-center bg-black pb-24 text-base" style={{ touchAction: "none", color: held ? "#fbbf24" : "#64748b" }} data-listen-pocket>
      {held ? "Keep holding" : "Hold to unlock"}
    </button>,
    document.body,
  );
}
