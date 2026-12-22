import React, { useRef, useState } from "react";
import { Volume2 } from "lucide-react";
import { LINES_DAILY, lineRead, nextLines, readableLines } from "./lines.js";

/**
 * Everyday lines (0.90): short phrases from the Words list, only those you know every letter of.
 * You read one aloud, then check its reading and meaning word by word.
 *
 *   list, read, setRead    the Words list, and each line's record by its word's number
 *   ready(text)            every letter in the text is known
 *   split(text, word)      its words: [{ text, roman, meaning }]
 *   ui                     the study frame, as in WordsTrack
 */
const THAI = { fontFamily: "'Noto Serif Thai', 'Noto Sans Thai', serif" };
const lineSize = (t) => ([...t].length > 22 ? "text-3xl" : [...t].length > 14 ? "text-4xl" : "text-5xl");

export default function LinesRead({ list, read = {}, setRead, ready, state = {}, srs = {}, aim = [], split, speak, roman = (x) => x, polite = (x) => x, autoStart = false, onAnswer, onFinish, haptic = () => {}, announce = () => {}, ui, now = () => Date.now() }) {
  const { Run, Stage, Foot, Main, Side, Ask, RoundFoot } = ui;
  const pick = () => nextLines({ list, read, ready, state, srs, aim, now: now() });
  const [round, setRound] = useState(() => (autoStart ? pick() : []));
  const [idx, setIdx] = useState(0);
  const [marks, setMarks] = useState([]); // one per line read: right or missed
  const [shown, setShown] = useState(false);
  const at = useRef(now());
  const begin = () => { setRound(pick()); setIdx(0); setMarks([]); setShown(false); at.current = now(); };
  const line = round[idx];

  if (!round.length) {
    const open = readableLines(list, ready);
    const done = open.filter((w) => read[w.num]?.n > 0).length;
    return (
      <Stage data-lines-home>
        <div className="text-center">
          <div className="text-7xl font-black leading-none tabular-nums text-white">{open.length}</div>
          <div className="mt-2 text-lg text-slate-300">{open.length === 1 ? "everyday line you can read" : "everyday lines you can read"}</div>
          <p className="mx-auto mt-4 max-w-sm text-base leading-relaxed text-slate-300">{open.length ? `You know every letter in them. ${done ? `${done} read so far.` : "Read one aloud, then check it."}` : "They open as you learn more letters."} Each new letter adds more.</p>
        </div>
        {open.length > 0 && <Foot><Main onClick={begin} data-lines-start>Read {Math.min(LINES_DAILY, open.length)} lines</Main></Foot>}
      </Stage>
    );
  }

  const over = !line;
  const answer = (ok) => {
    haptic(ok ? "ok" : "bad");
    setRead((m) => ({ ...m, [line.num]: lineRead(m[line.num], ok, now()) }));
    onAnswer?.({ word: line, ok, ms: now() - at.current });
    setMarks((m) => [...m, ok]); setShown(false); setIdx(idx + 1); at.current = now();
    if (idx + 1 >= round.length) { onFinish?.(); announce("Lines done"); }
  };
  const text = over ? "" : line.th === "ครับ" ? line.ex : polite(line.ex);
  const right = marks.filter(Boolean).length;
  return (
    <Run title="Everyday lines" at={idx} of={round.length} count={over ? undefined : `${idx + 1} of ${round.length}`} turn={idx} onLeave={() => setRound([])}>
      {over ? (
        <>
          <Stage top>
            <div className="text-center">
              <div className="text-3xl font-bold text-white" data-lines-done>{right} of {round.length} read</div>
              <p className="mt-2 text-base text-slate-300">{right === round.length ? "They come back in a week or more." : "The ones you missed come back tomorrow."}</p>
            </div>
            <ul className="mt-5 divide-y divide-white/10">
              {round.map((w, i) => <li key={w.num}><button type="button" onClick={() => speak(polite(w.ex))} className="block min-h-14 w-full py-2 text-left"><span className="text-xl text-white" lang="th" translate="no" style={THAI}>{polite(w.ex)}</span><span className="block text-sm text-slate-300">{w.en}{marks[i] ? "" : " Back tomorrow."}</span></button></li>)}
            </ul>
          </Stage>
          <RoundFoot onAgain={begin} again={`${LINES_DAILY} more lines`} data-lines-again />
        </>
      ) : (
        <React.Fragment key={idx}>
          <Stage>
            {shown ? (
              <div data-lines-answer>
                <div className="flex flex-wrap items-start justify-center gap-x-4 gap-y-4">
                  {split(text, line).map((w, i) => (
                    <div key={i} className="max-w-[11rem] text-center">
                      <div className="text-3xl leading-[1.5] text-white" lang="th" translate="no" style={THAI}>{w.text}</div>
                      <div className="text-base text-slate-200">{roman(w.roman)}</div>
                      <div className="text-balance text-sm leading-snug text-slate-400">{w.meaning}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 text-balance text-center text-2xl font-bold text-white">{line.en}</div>
                <button type="button" onClick={() => speak(text)} aria-label="Hear it again" className="mx-auto mt-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white"><Volume2 size={20} /></button>
              </div>
            ) : (
              <>
                <div className={`${lineSize(text)} text-balance text-center leading-[1.6] text-white`} lang="th" translate="no" style={THAI} data-lines-text>{text}</div>
                <Ask>Read it out loud</Ask>
              </>
            )}
          </Stage>
          <Foot>
            {shown
              ? <><Side onClick={() => answer(false)} data-lines-miss>Missed it</Side><Main onClick={() => answer(true)} data-lines-ok>Read it right</Main></>
              : <Main onClick={() => { setShown(true); speak(text); }} data-lines-check>Check</Main>}
          </Foot>
        </React.Fragment>
      )}
    </Run>
  );
}
