import React, { useCallback, useEffect, useRef, useState } from 'react';

// Shortened from run_stroop() in cognitive_task.py: same words, colours and keys.
const INKS = { red: '#d0392b', green: '#1c8a4b', blue: '#2276b5' };
const NAMES = Object.keys(INKS);
const pick = (list) => list[Math.floor(Math.random() * list.length)];

function makeTrials() {
  const trials = Array.from({ length: 12 }, (_, i) => {
    const word = pick(NAMES);
    return { word, match: i % 2 === 0, ink: i % 2 === 0 ? word : pick(NAMES.filter((n) => n !== word)) };
  });
  return trials.map((t) => [Math.random(), t]).sort((a, b) => a[0] - b[0]).map(([, t]) => t);
}
const mean = (list) => (list.length ? Math.round(list.reduce((a, b) => a + b, 0) / list.length) : null);

export default function Stroop() {
  const [trials, setTrials] = useState(null);
  const [log, setLog] = useState([]);
  const [gap, setGap] = useState(false);
  const shownAt = useRef(0);
  const trial = trials?.[log.length];
  const done = trials && !trial && !gap;

  useEffect(() => { if (trial && !gap) shownAt.current = performance.now(); }, [trial, gap]);
  useEffect(() => {
    if (!gap) return undefined;
    const id = setTimeout(() => setGap(false), 400);
    return () => clearTimeout(id);
  }, [gap]);

  const answer = useCallback((ink) => {
    if (!trial || gap) return;
    setLog((l) => [...l, { match: trial.match, right: ink === trial.ink, ms: performance.now() - shownAt.current }]);
    setGap(true);
  }, [trial, gap]);

  useEffect(() => {
    if (!trials || done) return undefined;
    const onKey = (e) => {
      const ink = NAMES.find((n) => n[0] === e.key.toLowerCase());
      if (ink && !e.ctrlKey && !e.metaKey && !e.altKey) answer(ink);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [trials, done, answer]);

  const start = () => { setLog([]); setGap(false); setTrials(makeTrials()); };
  const times = (match) => mean(log.filter((t) => t.right && t.match === match).map((t) => t.ms));
  const [same, clash] = [times(true), times(false)];
  const slowest = Math.max(same || 0, clash || 0, 1);
  const wrong = log.filter((t) => !t.right).length;

  return (
    <div className="stroop">
      {!trials && (
        <>
          <p className="word" style={{ color: INKS.blue }}>red</p>
          <p>Name the <b>ink</b>, not the word. This one is blue.</p>
          <button type="button" onClick={start}>Try 12 words</button>
        </>
      )}
      {trials && !done && (
        <>
          <p className="word" aria-live="assertive" style={{ color: gap ? '#141414' : INKS[trial.ink] }}>
            {gap ? (log[log.length - 1].right ? 'right' : 'wrong') : trial.word}
          </p>
          <div className="row">
            {NAMES.map((n) => <button type="button" key={n} onClick={() => answer(n)}>{n[0].toUpperCase() + n.slice(1)}</button>)}
          </div>
          <p>Word {Math.min(12, log.length + (gap ? 0 : 1))} of 12. Keys R, G and B work too.</p>
        </>
      )}
      {done && (
        <>
          <p className="verdict">
            {same && clash
              ? clash - same > 20 ? `The clashing words slowed you by ${clash - same} ms.` : 'The clashing words didn’t slow you down this time.'
              : 'Too many misses to compare. Have another go.'}
          </p>
          {same && clash && [['Word and ink match', same], ['Word and ink clash', clash]].map(([name, ms]) => (
            <div className="bar" key={name}><span>{name}</span><i style={{ width: `${(ms / slowest) * 100}%` }} /><b>{ms} ms</b></div>
          ))}
          <p>{wrong ? `${wrong} wrong, left out of the times.` : 'None wrong.'} Nothing is saved.</p>
          <button type="button" onClick={start}>Go again</button>
        </>
      )}
    </div>
  );
}
