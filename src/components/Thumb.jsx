import React from 'react';
import { BONES } from './hand';
import dexa from '../assets/dexa.webp';
import multiverse from '../assets/multiverse.webp';
import lowlight from '../assets/lowlight.webp';

const images = import.meta.glob('../assets/parts/*.webp', { eager: true, import: 'default' });
const Part = ({ id, ...rest }) => <image href={images[`../assets/parts/${id}.webp`]} {...rest} />;

// Step response of a second-order system, for the control thumbnail
const step = (zeta, w) => Array.from({ length: 141 }, (_, i) => {
  const t = i / 10, wd = w * Math.sqrt(1 - zeta * zeta);
  const y = 1 - Math.exp(-zeta * w * t) * (Math.cos(wd * t) + (zeta * w / wd) * Math.sin(wd * t));
  return `${i ? 'L' : 'M'}${20 + i * 2} ${(150 - y * 75).toFixed(1)}`;
}).join('');
const GRAINS = Array.from({ length: 40 }, (_, i) => ({
  x: 20 + (i % 8) * 40 + ((i * 37) % 17) - 8, y: 20 + Math.floor(i / 8) * 35 + ((i * 53) % 13) - 6, a: (i * 67) % 180,
}));

const art = {
  linebot: ['#f6dcd2', <>
    <path d="M-10 150C70 170 70 60 150 60S230 150 340 110" fill="none" stroke="#1f2241" strokeWidth="15" />
    <Part id="chassis-metal" x="-48" y="-48" width="96" height="96" transform="translate(150 62) rotate(92)" />
  </>],
  rosbot: ['#1f2241', <>
    <path d="M160 0V180M0 90H320" stroke="#fff" opacity=".3" />
    <Part id="chassis-acrylic" x="25" y="52" width="110" height="110" />
    <Part id="ball" x="200" y="22" width="72" height="72" />
    <circle cx="236" cy="58" r="44" fill="none" stroke="#59e08a" strokeWidth="4" />
  </>],
  course: ['#bebe46', <>
    <Part id="uno" x="16" y="28" width="124" height="124" transform="rotate(-6 78 90)" />
    <Part id="hc-sr04" x="150" y="12" width="92" height="70" transform="rotate(5 196 47)" />
    <Part id="servo-sg90" x="238" y="58" width="72" height="92" transform="rotate(8 274 104)" />
    <Part id="l298n" x="150" y="86" width="82" height="82" transform="rotate(-5 191 127)" />
  </>],
  planner: ['#fff', <>
    <path d="M0 30H320M0 60H320M0 90H320M0 120H320M0 150H320M40 0V180M80 0V180M120 0V180M160 0V180M200 0V180M240 0V180M280 0V180" stroke="#d5d6d9" />
    <path d="M80 60h80v90H80zM200 30h40v90h-40z" fill="#1f2241" />
    <path d="M30 105H70V160H170V105H190V130H250V105H284" fill="none" stroke="#d5583c" strokeWidth="6" strokeLinejoin="round" />
    <circle cx="30" cy="105" r="11" fill="#d5583c" />
    <Part id="ball" x="268" y="88" width="34" height="34" />
  </>],
  quad: ['#d3d9f1', <>
    <path d="M0 160H320V180H0z" fill="#bebe46" />
    <path d="M30 160C36 20 70 10 90 62S130 74 215 72" fill="none" stroke="#1f2241" strokeWidth="3" strokeDasharray="3 7" strokeLinecap="round" />
    <g transform="translate(235 72) rotate(5)" stroke="#1f2241" strokeLinecap="round">
      <path d="M-50 -10L-14 0H14L50 -10M-14 10l-8 16M14 10l8 16" fill="none" strokeWidth="6" />
      <rect x="-18" y="-8" width="36" height="20" rx="8" fill="#1f2241" />
      <path d="M-72 -18h44M28 -18h44" stroke="#55587a" strokeWidth="5" /><path d="M-50 -16v8M50 -16v8" stroke="#bebe46" strokeWidth="8" />
    </g>
  </>],
  fingers: ['#f6dcd2', [[3, 6], [7, 106], [31, 206]].map(([set, x]) => (
    <g key={set} transform={`translate(${x} 32)`} fill="none" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round">
      <path d="M34 68L70 70L64 102L40 102Z" fill="#1f2241" stroke="#1f2241" />
      {BONES.map((d, i) => <path key={d} d={d} stroke={set & (1 << i) ? '#d5583c' : '#c9a99f'} />)}
    </g>
  ))],
  dexcanvas: ['#1f2241', <>
    {Array.from({ length: 84 }, (_, i) => (
      <rect key={i} x={17 + (i % 14) * 20.7} y={18 + Math.floor(i / 14) * 25} width="15" height="18" fill={i === 51 ? '#bebe46' : '#4054ab'} />
    ))}
    <rect x="196" y="87" width="27" height="30" fill="none" stroke="#bebe46" strokeWidth="3" />
  </>],
  multiverse: ['#b5d3e0', <image href={multiverse} width="320" height="180" preserveAspectRatio="xMidYMid slice" />],
  dexa: ['#12272c', <image href={dexa} width="320" height="180" />],
  pupil: ['#4054ab', <>
    <path d="M20 92Q160 -30 300 92Q160 206 20 92z" fill="#fff" />
    <circle cx="160" cy="90" r="54" fill="#ce7d45" /><circle cx="160" cy="90" r="27" fill="#1f2241" />
    <circle cx="160" cy="90" r="33" fill="none" stroke="#59e08a" strokeWidth="3" /><circle cx="172" cy="78" r="7" fill="#fff" />
    <path d="M160 90H214" stroke="#59e08a" strokeWidth="3" />
  </>],
  control: ['#fff', <>
    <path d="M20 14V150H304" fill="none" stroke="#1f2241" strokeWidth="4" /><path d="M20 75H304" stroke="#9a9ca1" strokeWidth="2" strokeDasharray="6 6" />
    <path d={step(0.09, 1.5)} fill="none" stroke="#d5583c" strokeWidth="4" /><path d={step(0.62, 1.2)} fill="none" stroke="#1f2241" strokeWidth="5" />
  </>],
  lowlight: ['#1f2241', <image href={lowlight} width="320" height="180" />],
  classical: ['#1f2241', GRAINS.map((g, i) => (
    <ellipse key={i} rx="13" ry="5" fill={['#f3efe4', '#f3efe4', '#bebe46', '#f3efe4', '#59e08a', '#f3efe4', '#d5583c'][i % 7]} transform={`translate(${g.x} ${g.y}) rotate(${g.a})`} />
  ))],
};

export default function Thumb({ id }) {
  const [bg, drawing] = art[id];
  return <svg className="thumb" viewBox="0 0 320 180" preserveAspectRatio={`xMidYMid ${id === 'fingers' ? 'meet' : 'slice'}`} style={{ background: bg }} aria-hidden="true">{drawing}</svg>;
}
