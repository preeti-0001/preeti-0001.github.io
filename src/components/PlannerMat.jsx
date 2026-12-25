import React, { useMemo, useRef, useState } from 'react';
import { plan } from '../sims/bug2';
import { reducedMotion, svgPoint, useFrameLoop } from '../hooks';
import { Ball, Robot } from './Parts';

const LAYOUTS = [
  { goal: [5, 18], rects: [[3, 4, 6, 3], [4, 13, 5, 2], [7, 15, 2, 2]] },
  { goal: [10, 18], rects: [[2, 5, 7, 2], [6, 10, 6, 3], [3, 15, 5, 2]] },
  { goal: [3, 17], rects: [[4, 4, 4, 4], [1, 11, 5, 2], [8, 12, 3, 5]] },
];
const ROWS = 14, COLS = 20, C = 40, START = [6, 1], SPEED = 5.5; // cells per second
const centre = ([r, c]) => [c * C + C / 2, r * C + C / 2];

function build({ rects }) {
  const grid = Array.from({ length: ROWS }, () => Array(COLS).fill(0));
  rects.forEach(([r, c, h, w]) => {
    for (let i = 0; i < h; i++) for (let j = 0; j < w; j++) grid[r + i][c + j] = 1;
  });
  return grid;
}

export default function PlannerMat() {
  const [layout, setLayout] = useState(0);
  const [grid, setGrid] = useState(() => build(LAYOUTS[0]));
  const [goal, setGoal] = useState(LAYOUTS[0].goal);
  const [arrived, setArrived] = useState(false);
  const svg = useRef(null);
  const robot = useRef(null);
  const trail = useRef(null);
  const run = useRef({ s: 0, angle: 0, plan: null });
  const drag = useRef(false);

  const result = useMemo(() => plan(grid, START, goal), [grid, goal]);

  function place(s) {
    const pts = result.cells.map(centre);
    const i = Math.min(Math.floor(s), pts.length - 1);
    const a = pts[i];
    const b = pts[Math.min(i + 1, pts.length - 1)];
    const f = Math.min(1, s - i);
    const x = a[0] + (b[0] - a[0]) * f;
    const y = a[1] + (b[1] - a[1]) * f;
    if (a !== b) {
      const want = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
      const diff = ((want - run.current.angle + 540) % 360) - 180;
      run.current.angle += diff * 0.22;
    }
    robot.current.setAttribute('transform', `translate(${x} ${y}) rotate(${run.current.angle})`);
    trail.current.setAttribute('points', [...pts.slice(0, i + 1), [x, y]].map((p) => p.join()).join(' '));
  }

  useFrameLoop(svg, (dt) => {
    const now = run.current;
    // Park just short of the ball so it stays visible
    const end = Math.max(0, result.cells.length - 1 - (result.reached ? 0.95 : 0));
    if (now.plan !== result) {
      Object.assign(now, { plan: result, s: reducedMotion() ? end : 0, angle: 0, done: false });
      setArrived(false);
    }
    if (now.done) return;
    now.s = Math.min(end, now.s + dt * SPEED);
    place(now.s);
    if (now.s >= end) { now.done = true; setArrived(true); }
  });

  const cellAt = (e) => {
    const [x, y] = svgPoint(svg.current, e);
    const cell = [Math.floor(y / C), Math.floor(x / C)];
    return cell[0] >= 0 && cell[1] >= 0 && cell[0] < ROWS && cell[1] < COLS ? cell : null;
  };
  const isAt = (a, b) => a[0] === b[0] && a[1] === b[1];

  function toggle(e) {
    const cell = cellAt(e);
    if (!cell || isAt(cell, START) || isAt(cell, goal)) return;
    setGrid((g) => g.map((row, r) => row.map((v, c) => (isAt([r, c], cell) ? 1 - v : v))));
  }
  function moveBall(e) {
    if (!drag.current) return;
    const cell = cellAt(e);
    if (cell && !grid[cell[0]][cell[1]] && !isAt(cell, START) && !isAt(cell, goal)) setGoal(cell);
  }
  function load(i) {
    setLayout(i);
    setGrid(build(LAYOUTS[i]));
    setGoal(LAYOUTS[i].goal);
  }

  const steps = result.cells.length - 1;
  const status = !arrived
    ? 'Driving to the ball'
    : result.reached
      ? `Reached the ball in ${steps} steps`
      : 'Stuck. Bug2 only sees what it touches, so some layouts trap it';
  const [gx, gy] = centre(goal);
  const line = result.mline.map(centre);

  return (
    <figure className="mat">
      <svg
        ref={svg}
        viewBox={`-14 -14 ${COLS * C + 28} ${ROWS * C + 28}`}
        role="img"
        aria-label="A robot on a grid finding its way around blocks to an orange ball"
        onClick={toggle}
      >
        <defs>
          <pattern id="cells" width={C} height={C} patternUnits="userSpaceOnUse">
            <path d={`M${C} 0H0V${C}`} fill="none" stroke="#6f93ec" strokeWidth="1" opacity=".55" />
          </pattern>
        </defs>
        <rect x="-10" y="-10" width={COLS * C + 20} height={ROWS * C + 20} rx="12" fill="#2456d3" stroke="#a9c0f7" strokeWidth="2" />
        <rect width={COLS * C} height={ROWS * C} fill="url(#cells)" />
        <polyline points={line.map((p) => p.join()).join(' ')} fill="none" stroke="#cfdcff" strokeWidth="2.5" strokeDasharray="3 9" strokeLinecap="round" />
        <polyline ref={trail} fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        {grid.flatMap((row, r) => row.map((v, c) => v ? <rect key={`s${r}-${c}`} x={c * C + 7} y={r * C + 9} width={C} height={C} fill="#0b2263" opacity=".45" /> : null))}
        {grid.flatMap((row, r) => row.map((v, c) => v ? (
          <g key={`b${r}-${c}`}>
            <rect x={c * C} y={r * C} width={C} height={C} fill="#e9eef9" stroke="#c3cfe8" />
            {!(grid[r + 1] && grid[r + 1][c]) && <rect x={c * C} y={r * C + C - 7} width={C} height="7" fill="#b3c1e0" />}
          </g>
        ) : null))}
        <Ball
          x={gx} y={gy} r={17} className="ball"
          onPointerDown={(e) => { drag.current = true; e.currentTarget.setPointerCapture(e.pointerId); }}
          onPointerMove={moveBall}
          onPointerUp={() => { drag.current = false; }}
          onPointerCancel={() => { drag.current = false; }}
        />
        <Robot ref={robot} scale={1.2} pointerEvents="none" transform={`translate(${centre(START).join(' ')})`} />
      </svg>
      <figcaption>
        <p role="status">{status}</p>
        <div className="buttons">
          <button type="button" onClick={() => { run.current.plan = null; }}>Run again</button>
          <button type="button" onClick={() => load((layout + 1) % LAYOUTS.length)}>Next layout</button>
        </div>
      </figcaption>
    </figure>
  );
}
