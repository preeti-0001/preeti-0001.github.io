import React, { useMemo, useRef, useState } from 'react';
import { DEFAULT_GAINS, DT, metrics, simulate } from '../sims/quad';
import { useWidth } from '../hooks';

const T = 120, H = 330, M = { t: 16, r: 14, b: 40, l: 40 };
const SERIES = [
  { key: 'z', name: 'Altitude', color: '#1f4fd1' },
  { key: 'x', name: 'Sideways position', color: '#d9580d' },
];

function Slider({ id, label, value, set, unit = '', digits = 0, ...range }) {
  return (
    <label htmlFor={id}>
      <span>{label}</span>
      <output htmlFor={id}>{value.toFixed(digits)}{unit}</output>
      <input id={id} type="range" value={value} onChange={(e) => set(Number(e.target.value))} {...range} />
    </label>
  );
}

const describe = ({ overshoot, settle }) =>
  `${overshoot < 0.5 ? 'No overshoot' : `${overshoot.toFixed(0)}% overshoot`}, ${settle === null ? `not settled in ${T} s` : `settles in ${settle.toFixed(1)} s`}`;

export default function QuadTuner() {
  const [z, setZ] = useState(5);
  const [x, setX] = useState(10);
  const [kdAlt, setKd] = useState(DEFAULT_GAINS.kdAlt);
  const [kpPos, setKp] = useState(DEFAULT_GAINS.kpPos);
  const [hover, setHover] = useState(null);
  const box = useRef(null);
  const width = useWidth(box, 640);

  const log = useMemo(() => simulate({ z, x, kdAlt, kpPos, T }), [z, x, kdAlt, kpPos]);
  const refs = { z, x };
  const top = Math.ceil((Math.max(...log.z, ...log.x, z, x) * 1.08) / 5) * 5;
  const px = (t) => M.l + (t / T) * (width - M.l - M.r);
  const py = (v) => H - M.b - (Math.max(0, v) / top) * (H - M.t - M.b);
  const path = (data) => {
    let d = '';
    for (let i = 0; i < data.length; i += 20) d += `${i ? 'L' : 'M'}${px(i * DT).toFixed(1)} ${py(data[i]).toFixed(1)}`;
    return d;
  };
  const tick = top > 20 ? 10 : 5;
  const ticks = Array.from({ length: Math.floor(top / tick) + 1 }, (_, i) => i * tick);
  const at = hover === null ? null : Math.min(log.z.length - 1, Math.round(hover / DT));

  function track(e) {
    const left = box.current.getBoundingClientRect().left;
    const t = ((e.clientX - left - M.l) / (width - M.l - M.r)) * T;
    setHover(t < 0 || t > T ? null : t);
  }
  function key(e) {
    const step = { ArrowLeft: -2, ArrowRight: 2 }[e.key];
    if (!step) return;
    e.preventDefault();
    setHover((h) => Math.min(T, Math.max(0, (h ?? 0) + step)));
  }

  return (
    <div className="tuner">
      <div className="chart" ref={box}>
        <svg
          width={width} height={H} tabIndex={0} role="img"
          aria-label={SERIES.map((s) => `${s.name}: ${describe(metrics(log[s.key], refs[s.key]))}`).join('. ')}
          onPointerMove={track} onPointerDown={track} onPointerLeave={() => setHover(null)}
          onKeyDown={key} onBlur={() => setHover(null)}
        >
          {ticks.map((v) => (
            <g key={v}>
              <path d={`M${M.l} ${py(v)}H${width - M.r}`} stroke="#dfe4ee" />
              <text x={M.l - 8} y={py(v) + 5} textAnchor="end">{v}</text>
            </g>
          ))}
          {[0, 30, 60, 90, 120].map((t) => (
            <text key={t} x={px(t)} y={H - 16} textAnchor={t === T ? 'end' : 'middle'}>{t ? `${t} s` : '0'}</text>
          ))}
          {SERIES.map((s) => (
            <g key={s.key} fill="none" stroke={s.color}>
              <path d={`M${M.l} ${py(refs[s.key])}H${width - M.r}`} strokeDasharray="2 6" strokeWidth="1.5" />
              <path d={path(log[s.key])} strokeWidth="2.5" strokeLinejoin="round" />
            </g>
          ))}
          {at !== null && (
            <g>
              <path d={`M${px(hover)} ${M.t}V${H - M.b}`} stroke="#69738a" />
              {SERIES.map((s) => <circle key={s.key} cx={px(hover)} cy={py(log[s.key][at])} r="5" fill={s.color} stroke="#fff" strokeWidth="2" />)}
            </g>
          )}
        </svg>
        <p className="tip">
          {at === null ? 'Metres over time. Dotted lines are the targets.' : `At ${hover.toFixed(1)} s: altitude ${log.z[at].toFixed(2)} m, sideways ${log.x[at].toFixed(2)} m`}
        </p>
        <ul className="legend">
          {SERIES.map((s) => (
            <li key={s.key}><i style={{ background: s.color }} /><b>{s.name}</b> {describe(metrics(log[s.key], refs[s.key]))}</li>
          ))}
        </ul>
      </div>
      <div className="sliders">
        <Slider id="z" label="Target altitude" unit=" m" value={z} set={setZ} min={2} max={20} step={1} />
        <Slider id="x" label="Target sideways position" unit=" m" value={x} set={setX} min={2} max={20} step={1} />
        <Slider id="kd" label="Altitude damping (Kd)" digits={1} value={kdAlt} set={setKd} min={0.5} max={8} step={0.1} />
        <Slider id="kp" label="Position gain (Kp)" digits={2} value={kpPos} set={setKp} min={0.02} max={0.6} step={0.01} />
        <button type="button" onClick={() => { setZ(5); setX(10); setKd(DEFAULT_GAINS.kdAlt); setKp(DEFAULT_GAINS.kpPos); }}>
          Reset to my gains
        </button>
      </div>
    </div>
  );
}
