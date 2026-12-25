import React from 'react';

export default function PupilDiagram() {
  const lashes = Array.from({ length: 36 }, (_, i) => {
    const a = (i / 36) * Math.PI * 2;
    return `M${230 + Math.cos(a) * 50} ${150 + Math.sin(a) * 50}L${230 + Math.cos(a) * 78} ${150 + Math.sin(a) * 78}`;
  }).join('');
  return (
    <svg viewBox="0 0 460 300" role="img" aria-label="Diagram of an eye under red light. The iris, 11.7 mm across, sets the scale for measuring the pupil.">
      <defs>
        <clipPath id="lid"><path d="M30 158C110 40 340 30 430 150C350 258 120 262 30 158Z" /></clipPath>
        <radialGradient id="iris"><stop offset=".4" stopColor="#7a1020" /><stop offset="1" stopColor="#c62a35" /></radialGradient>
      </defs>
      <rect width="460" height="300" fill="#3a0a14" />
      <g clipPath="url(#lid)">
        <rect width="460" height="300" fill="#f0a3a0" />
        <circle cx="230" cy="150" r="84" fill="url(#iris)" />
        <path d={lashes} stroke="#e8737a" strokeWidth="2" opacity=".6" />
        <circle cx="230" cy="150" r="42" fill="#17040a" />
        <circle cx="252" cy="128" r="9" fill="#ffe3e0" />
        <path d="M20 150C110 20 340 10 440 150V90H20Z" fill="#3a0a14" opacity=".35" />
      </g>
      <path d="M30 158C110 40 340 30 430 150" fill="none" stroke="#1d0509" strokeWidth="9" strokeLinecap="round" />
      <circle cx="230" cy="150" r="42" fill="none" stroke="#6fe39a" strokeWidth="3" />
      <path d="M146 256H314M146 248V264M314 248V264" stroke="#fff" strokeWidth="2" />
      <text x="230" y="284" textAnchor="middle" fill="#fff">Iris, 11.7 mm: the ruler</text>
      <path d="M260 120L322 52" stroke="#6fe39a" strokeWidth="2" />
      <text x="328" y="46" fill="#fff">Pupil, measured</text>
    </svg>
  );
}
