import React, { useState } from 'react';
import { parts } from '../data';

const images = import.meta.glob('../assets/parts/*.webp', { eager: true, import: 'default' });

export default function Bench() {
  const [bot, setBot] = useState('Both');
  const [id, setId] = useState('l298n');
  const part = parts.find((p) => p.id === id);
  const fits = (p) => bot === 'Both' || p.pins[bot];

  function filter(name) {
    setBot(name);
    if (name !== 'Both' && !part.pins[name]) setId(parts.find((p) => p.pins[name]).id);
  }

  return (
    <div className="bench">
      <div className="switch" role="group" aria-label="Show parts for">
        {['Both', 'LineBot', 'ROSBot'].map((name) => (
          <button type="button" key={name} aria-pressed={bot === name} onClick={() => filter(name)}>{name}</button>
        ))}
      </div>
      <ul className="table">
        {parts.map((p) => (
          <li key={p.id}>
            <button
              type="button" aria-pressed={p.id === id} aria-label={p.name} disabled={!fits(p)}
              onClick={() => setId(p.id)} style={{ '--h': `${p.h}px`, '--tilt': `${p.tilt}deg` }}
            >
              <img src={images[`../assets/parts/${p.id}.webp`]} alt="" />
            </button>
          </li>
        ))}
      </ul>
      <div className="tag" aria-live="polite">
        <h3>{part.name}</h3>
        <p>{part.job}</p>
        <dl>
          {Object.entries(part.pins).map(([robot, pins]) => (
            <div key={robot}><dt>{robot}</dt><dd>{pins}</dd></div>
          ))}
        </dl>
      </div>
    </div>
  );
}
