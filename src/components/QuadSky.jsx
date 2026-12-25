import React, { useMemo, useRef, useState } from 'react';
import { DEFAULT_GAINS, DT, metrics, simulate } from '../sims/quad';
import { reducedMotion, svgPoint, useFrameLoop } from '../hooks';

const W = 900, H = 520, GROUND = 480, M = 38, X0 = 70, T = 120, SPEED = 5; // M = px per metre
const sx = (x) => X0 + x * M;
const sy = (z) => GROUND - z * M;

function Gain({ id, label, hint, value, set, digits, ...range }) {
  return (
    <label htmlFor={id}>
      <span>{label}</span><output htmlFor={id}>{value.toFixed(digits)}</output>
      <input id={id} type="range" value={value} onChange={(e) => set(Number(e.target.value))} {...range} />
      <small>{hint}</small>
    </label>
  );
}

export default function QuadSky() {
  const [target, setTarget] = useState({ x: 15, z: 7 });
  const [kdAlt, setKd] = useState(DEFAULT_GAINS.kdAlt);
  const [kpPos, setKp] = useState(DEFAULT_GAINS.kpPos);
  const svg = useRef(null);
  const drone = useRef(null);
  const clock = useRef(null);
  const play = useRef({ t: 0, log: null });

  const log = useMemo(() => simulate({ ...target, kdAlt, kpPos, T }), [target, kdAlt, kpPos]);
  const trace = useMemo(() => {
    let d = '';
    for (let i = 0; i < log.x.length; i += 10) d += `${i ? 'L' : 'M'}${sx(log.x[i]).toFixed(1)} ${sy(log.z[i]).toFixed(1)}`;
    return d;
  }, [log]);
  const alt = metrics(log.z, target.z);
  const pos = metrics(log.x, target.x);

  useFrameLoop(svg, (dt) => {
    const p = play.current;
    if (p.log !== log) Object.assign(p, { log, t: !p.shown && reducedMotion() ? T : 0, shown: true });
    p.t = Math.min(T - DT, p.t + dt * SPEED);
    const i = Math.floor(p.t / DT);
    const spin = Math.cos(p.t * 9) * 20;
    drone.current.setAttribute('transform', `translate(${sx(log.x[i])} ${sy(log.z[i])}) rotate(${(log.theta[i] * 3 * 180) / Math.PI})`);
    drone.current.querySelectorAll('.prop').forEach((el) => el.setAttribute('rx', 7 + Math.abs(spin)));
    clock.current.textContent = `${Math.round(p.t)} s`;
  });

  const aim = (x, z) => setTarget({ x: Math.min(21, Math.max(1, x)), z: Math.min(9, Math.max(1, z)) });
  function click(e) {
    const [x, y] = svgPoint(svg.current, e);
    aim((x - X0) / M, (GROUND - y) / M);
  }
  function key(e) {
    const step = { ArrowUp: [0, 1], ArrowDown: [0, -1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[e.key];
    if (step) { e.preventDefault(); aim(target.x + step[0], target.z + step[1]); }
  }

  const over = alt.overshoot < 0.5 ? 'no overshoot' : `${alt.overshoot.toFixed(0)}% overshoot`;
  const settle = (s) => (s === null ? `never settles within ${T} s` : `settles in ${s.toFixed(0)} s`);

  return (
    <div className="sky">
      <svg
        ref={svg} viewBox={`0 0 ${W} ${H}`} tabIndex={0} role="application" onClick={click} onKeyDown={key}
        aria-label={`Sky. Click, or use arrow keys, to move the target. Now ${target.x.toFixed(0)} m across, ${target.z.toFixed(0)} m up.`}
      >
        <rect width={W} height={H} fill="#cfe0ea" />
        <rect y={GROUND} width={W} height={H - GROUND} fill="#8b8d85" />
        {[2, 4, 6, 8, 10, 12].map((z) => (
          <g key={z}><path d={`M0 ${sy(z)}h14`} stroke="#45606e" /><text x="20" y={sy(z) + 5}>{z} m</text></g>
        ))}
        <path d={trace} fill="none" stroke="#45606e" strokeWidth="2" strokeDasharray="2 6" strokeLinecap="round" />
        <g transform={`translate(${sx(target.x)} ${sy(target.z)})`} fill="none" stroke="#c9252b" strokeWidth="3">
          <circle r="17" /><path d="M-26 0h18M8 0h18M0 -26v18M0 8v18" />
        </g>
        <g ref={drone} transform={`translate(${sx(0)} ${sy(0)})`}>
          <path d="M-38 -14L-8 -8H8L38 -14" fill="none" stroke="#141414" strokeWidth="5" />
          <path d="M-12 -12h24l5 10h-34zM-14 -2l-6 12M14 -2l6 12M-26 10h12M14 10h12" fill="#141414" stroke="#141414" strokeWidth="3" />
          <path d="M-38 -14v-9M38 -14v-9" stroke="#f7b916" strokeWidth="8" />
          <ellipse className="prop" cx="-38" cy="-26" rx="26" ry="2.5" fill="#141414" opacity=".55" />
          <ellipse className="prop" cx="38" cy="-26" rx="26" ry="2.5" fill="#141414" opacity=".55" />
        </g>
        <text x={W - 20} y="32" textAnchor="end" ref={clock}>0 s</text>
      </svg>
      <div className="gains">
        <Gain id="kd" label="Altitude Kd" hint="Low: it bounces past the height" digits={1} value={kdAlt} set={setKd} min={0.5} max={8} step={0.1} />
        <Gain id="kp" label="Position Kp" hint="High: it swings past the mark" digits={2} value={kpPos} set={setKp} min={0.02} max={0.6} step={0.01} />
        <p role="status"><b>Height</b> {over}, {settle(alt.settle)}.<br /><b>Across</b> {pos.overshoot < 0.5 ? 'no overshoot' : `${pos.overshoot.toFixed(0)}% overshoot`}, {settle(pos.settle)}.</p>
        <button type="button" onClick={() => { setKd(DEFAULT_GAINS.kdAlt); setKp(DEFAULT_GAINS.kpPos); play.current.log = null; }}>My gains</button>
      </div>
    </div>
  );
}
