import React, { useState } from 'react';
import { BONES } from './hand';

const FINGERS = ['Thumb', 'Index', 'Middle', 'Ring', 'Little'];
const COUNT = ['no', 'one', 'two', 'three', 'four', 'five'];
const size = (set) => FINGERS.filter((_, i) => set & (1 << i)).length;
const SETS = Array.from({ length: 31 }, (_, i) => i + 1).sort((a, b) => size(a) - size(b) || a - b);
const TOTAL = [0, 5, 10, 10, 5, 1];
const nameOf = (set) => FINGERS.filter((_, i) => set & (1 << i)).join(', ').toLowerCase();

function Hand({ set }) {
  return (
    <svg viewBox="0 0 100 120" aria-hidden="true">
      <path className="palm" d="M34 68L70 70L64 102L40 102Z" />
      {BONES.map((d, i) => <path key={d} className={set & (1 << i) ? 'on' : 'off'} d={d} />)}
    </svg>
  );
}

function verdict(set) {
  const n = size(set);
  if (!(set & 1)) return 'No thumb. That rarely works: the thumb was needed in 94% of held pick-ups.';
  if (n === 1) return 'One finger has nothing to press against. The average smallest set was 2.27 fingers.';
  if (n === 2) return 'Two can be plenty. Some pair of fingers was enough in 69% of held pick-ups.';
  if (n === 3) return 'With three fingers, the trained policies were as robust as the full hand.';
  if (n === 4) return 'Probably more than it needs. The average smallest set was 2.27 fingers.';
  return 'The full hand, which is what the other 30 sets are compared with.';
}

export default function FingerSets() {
  const [set, setSet] = useState(3);
  const n = size(set);
  return (
    <div className="fingers">
      <div className="hand">
        <Hand set={set} />
        <div className="row" role="group" aria-label="Fingers in use">
          {FINGERS.map((f, i) => {
            const bit = 1 << i;
            return <button type="button" key={f} aria-pressed={!!(set & bit)} disabled={set === bit} onClick={() => setSet(set ^ bit)}>{f}</button>;
          })}
        </div>
      </div>
      <div>
        <ul className="sets">
          {SETS.map((s) => (
            <li key={s}><button type="button" aria-label={nameOf(s)} aria-pressed={s === set} onClick={() => setSet(s)}><Hand set={s} /></button></li>
          ))}
        </ul>
        <p className="verdict" role="status">{verdict(set)}</p>
        <p className="small">{n === 5 ? 'The only five-finger set.' : `One of ${TOTAL[n]} ${COUNT[n]}-finger sets.`} All 31 sets were tried on 420 recorded grasps of 90 objects: 13,020 simulated runs.</p>
      </div>
    </div>
  );
}
