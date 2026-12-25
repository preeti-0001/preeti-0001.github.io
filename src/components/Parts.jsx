import React from 'react';

// ROSBot from above, facing right: clear chassis, yellow gearmotors, black wheels.
export const Robot = React.forwardRef(function Robot({ scale = 1, ...rest }, ref) {
  return (
    <g ref={ref} {...rest}>
      <g transform={`scale(${scale})`}>
        <rect x="-19" y="-16" width="42" height="38" rx="9" fill="#0b2263" opacity=".35" />
        {[-1, 1].map((s) => (
          <g key={s} transform={`scale(1 ${s})`}>
            <rect x="-17" y="13" width="22" height="9" rx="3" fill="#15181f" />
            <path d="M-13 13v9M-8 13v9M-3 13v9M2 13v9" stroke="#3a4050" strokeWidth="1.2" />
            <rect x="-11" y="6" width="20" height="8" rx="2" fill="#f9c51c" />
            <rect x="9" y="7" width="6" height="6" rx="1" fill="#c9ced8" />
          </g>
        ))}
        <rect x="-19" y="-12" width="40" height="24" rx="7" fill="#eef4ff" fillOpacity=".5" stroke="#fff" strokeWidth="1.4" />
        <rect x="-13" y="-6" width="17" height="12" rx="1.5" fill="#1a1e28" />
        <rect x="-11" y="-4" width="8" height="8" rx="1" fill="#b9c0cc" />
        <rect x="13" y="-9" width="7" height="18" rx="2" fill="#2b63e0" />
        <circle cx="17" cy="-4.6" r="3" fill="#dfe5ee" />
        <circle cx="17" cy="4.6" r="3" fill="#dfe5ee" />
      </g>
    </g>
  );
});

export function Ball({ x, y, r, ...rest }) {
  return (
    <g transform={`translate(${x} ${y})`} {...rest}>
      <ellipse cx={r * 0.25} cy={r * 0.35} rx={r} ry={r * 0.95} fill="#0b2263" opacity=".35" />
      <circle r={r} fill="#ff7a1f" />
      <path d={`M${-r * 0.8} ${r * 0.6}A${r} ${r} 0 0 0 ${r * 0.95} ${-r * 0.3}A${r * 1.3} ${r * 1.3} 0 0 1 ${-r * 0.8} ${r * 0.6}Z`} fill="#e05a06" />
      <circle cx={-r * 0.35} cy={-r * 0.38} r={r * 0.24} fill="#ffc497" />
    </g>
  );
}
