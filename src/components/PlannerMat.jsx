import React, { useMemo, useRef, useState } from 'react';
import { plan } from '../sims/bug2';
import { reducedMotion, svgPoint, useFrameLoop } from '../hooks';
import ball from '../assets/parts/ball.webp';
import rosbot from '../assets/parts/chassis-acrylic.webp';

const LAYOUTS = [
  { goal: [5, 18], rects: [[3, 4, 6, 3], [4, 13, 5, 2], [7, 15, 2, 2]] },
  { goal: [10, 18], rects: [[2, 5, 7, 2], [6, 10, 6, 3], [3, 15, 5, 2]] },
  { goal: [3, 17], rects: [[4, 4, 4, 4], [1, 11, 5, 2], [8, 12, 3, 5]] },
];
const ROWS = 14, COLS = 20, C = 40, START = [6, 1], SPEED = 5.5; // cells per second
const dots = Array.from({ length: (ROWS - 1) * (COLS - 1) }, (_, i) => `M${((i % (COLS - 1)) + 1) * C} ${(Math.floor(i / (COLS - 1)) + 1) * C}h0`).join('');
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
    robot.current.setAttribute('transform', `translate(${x} ${y}) rotate(${run.current.angle + 90})`);
    trail.current.setAttribute('points', [...pts.slice(0, i + 1), [x, y]].map((p) => p.join()).join(' '));
  }

  useFrameLoop(svg, (dt) => {
    const now = run.current;
    // Park just short of the ball so it stays visible
    const end = Math.max(0, result.cells.length - 1 - (result.reached ? 0.95 : 0));
    if (now.plan !== result) {
      Object.assign(now, { plan: result, s: !now.shown && reducedMotion() ? end : 0, angle: 0, shown: true, done: false });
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
    <div className="mat">
      <svg
        ref={svg}
        viewBox={`0 0 ${COLS * C} ${ROWS * C}`}
        role="img"
        aria-label="A robot on a grid finding its way around blocks to an orange ball"
        onClick={toggle}
      >
        <rect width={COLS * C} height={ROWS * C} fill="#f6dcd2" />
        <path d={dots} stroke="#a5a7ab" strokeWidth="3" strokeLinecap="round" />
        <polyline points={line.map((p) => p.join()).join(' ')} fill="none" stroke="#8d8f94" strokeWidth="2" strokeDasharray="8 7" />
        <polyline ref={trail} fill="none" stroke="#d5583c" strokeWidth="5" strokeLinejoin="round" />
        {grid.flatMap((row, r) => row.map((v, c) => v ? <rect key={`${r}-${c}`} x={c * C + 1} y={r * C + 1} width={C - 2} height={C - 2} fill="#1f2241" /> : null))}
        <image
          href={ball} x={gx - 18} y={gy - 18} width="36" height="36" className="ball"
          onPointerDown={(e) => { e.preventDefault(); drag.current = true; e.currentTarget.setPointerCapture(e.pointerId); }}
          onPointerMove={moveBall}
          onPointerUp={() => { drag.current = false; }}
          onPointerCancel={() => { drag.current = false; }}
        />
        <g ref={robot} pointerEvents="none" transform={`translate(${centre(START).join(' ')}) rotate(90)`}>
          <image href={rosbot} x="-29" y="-25" width="58" height="48" preserveAspectRatio="none" />
        </g>
      </svg>
      <div className="row">
        <button type="button" onClick={() => { run.current.plan = null; }}>Run again</button>
        <button type="button" onClick={() => load((layout + 1) % LAYOUTS.length)}>Next layout</button>
        <p role="status">{status}</p>
      </div>
    </div>
  );
}
