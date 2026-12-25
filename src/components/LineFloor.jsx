import React, { useEffect, useRef, useState } from 'react';
import { createBot, placeOnLine, smooth, tapeWidth, tick, TICK } from '../sims/linebot';
import { reducedMotion, useFrameLoop } from '../hooks';
import linebot from '../assets/parts/chassis-metal.webp';

// Default track, as fractions of the floor
const WIDE = [[.74, .15], [.92, .17], [.94, .42], [.85, .6], [.94, .82], [.76, .9], [.62, .74], [.48, .88], [.4, .7], [.5, .5], [.65, .52], [.7, .34]];
const TALL = [[.17, .53], [.38, .46], [.62, .52], [.84, .47], [.87, .62], [.68, .7], [.42, .64], [.18, .68]];

export default function LineFloor({ children }) {
  const wrap = useRef(null);
  const canvas = useRef(null);
  const readout = useRef(null);
  const sim = useRef({ bot: createBot(100), line: [], draft: null, own: false, img: null, w: 0, h: 0 });
  // Visitors who ask for less motion start paused, but can always press Go
  const [running, setRunning] = useState(() => !reducedMotion());
  const [drawing, setDrawing] = useState(false);
  const [note, setNote] = useState('');

  function lay(line, own) {
    const s = sim.current;
    Object.assign(s, { line, own, spare: 0 });
    placeOnLine(s.bot, line);
    setNote('');
  }
  const layDefault = () => {
    const { w, h } = sim.current;
    lay(smooth((w > 820 ? WIDE : TALL).map(([x, y]) => [x * w, y * h]), true), false);
  };

  useEffect(() => {
    const s = sim.current;
    s.img = new Image();
    s.img.onload = paint;
    s.img.src = linebot;
    const ro = new ResizeObserver(([e]) => {
      const { width, height } = e.contentRect;
      if (Math.abs(width - s.w) < 2 && Math.abs(height - s.h) < 2) return;
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      Object.assign(canvas.current, { width: width * ratio, height: height * ratio });
      Object.assign(s, { w: width, h: height, ratio });
      s.bot.size = width > 820 ? 104 : 60;
      layDefault();
      paint();
    });
    ro.observe(wrap.current);
    return () => ro.disconnect();
  }, []);

  function stroke(ctx, pts, width, color) {
    ctx.beginPath();
    pts.forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p)));
    Object.assign(ctx, { lineWidth: width, strokeStyle: color, lineJoin: 'round', lineCap: 'square' });
    ctx.stroke();
  }

  function paint() {
    const { bot, line, draft, img, w, h, ratio } = sim.current;
    const ctx = canvas.current?.getContext('2d');
    if (!ctx || !w) return;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const tape = tapeWidth(bot.size);
    const pts = draft || line;
    if (pts.length > 1) {
      stroke(ctx, pts, tape, '#141414');
      stroke(ctx, pts, tape * 0.72, '#1f1f1f');
    }
    if (draft || !img.complete || !img.naturalWidth) return;
    const bw = bot.size, bh = (bw * img.naturalHeight) / img.naturalWidth;
    const axle = bh * 0.73;
    for (const [dx, dy, shadow] of [[5, 7, true], [0, 0, false]]) {
      ctx.save();
      ctx.translate(bot.x + dx, bot.y + dy);
      ctx.rotate(bot.a + Math.PI / 2);
      if (shadow) {
        ctx.fillStyle = 'rgba(20,20,20,.2)';
        ctx.fillRect(-bw * 0.28, -axle, bw * 0.56, bh * 0.9);
        ctx.fillRect(-bw / 2, -axle + bh * 0.48, bw, bh * 0.5);
      } else {
        ctx.drawImage(img, -bw / 2, -axle, bw, bh);
      }
      ctx.restore();
    }
  }

  useFrameLoop(wrap, (dt) => {
    const s = sim.current;
    if (!s.draft && s.line.length > 1 && running) {
      s.spare += dt;
      const was = s.bot.stopped;
      while (s.spare >= TICK) { tick(s.bot, s.line); s.spare -= TICK; }
      if (s.bot.stopped && !was) setNote('All three sensors see black. It thinks this is the finish line.');
      if (s.bot.lost > 0.8 && s.bot.lost < 0.82) setNote('Lost the line. It keeps turning the way it last saw it.');
      if (s.bot.lost === 0 && !s.bot.stopped) setNote('');
      if (s.bot.lost > 5) placeOnLine(s.bot, s.line);
    }
    readout.current.childNodes.forEach((el, i) => { el.dataset.on = s.bot.sensors[i]; });
    paint();
  });

  const point = (e) => {
    const box = canvas.current.getBoundingClientRect();
    return [e.clientX - box.left, e.clientY - box.top];
  };
  function down(e) {
    if (e.button || (e.pointerType !== 'mouse' && !drawing)) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    sim.current.pending = [point(e)];
  }
  function move(e) {
    const s = sim.current;
    if (!s.pending) return;
    const p = point(e), q = s.pending[s.pending.length - 1];
    if (Math.hypot(p[0] - q[0], p[1] - q[1]) < 14) return;
    s.pending.push(p);
    if (s.pending.length > 3) s.draft = s.pending;
  }
  function up() {
    const s = sim.current;
    const pts = s.draft;
    s.pending = null;
    s.draft = null;
    if (!pts) return;
    setDrawing(false);
    setRunning(true);
    const [a, b] = [pts[0], pts[pts.length - 1]];
    const closed = pts.length > 12 && Math.hypot(a[0] - b[0], a[1] - b[1]) < s.bot.size * 1.2;
    lay(smooth(pts, closed), true);
  }
  function shove() {
    setRunning(true);
    const { bot } = sim.current;
    const side = Math.random() < 0.5 ? -1 : 1;
    bot.a += side * 0.7;
    bot.x += Math.cos(bot.a) * bot.size * 0.3;
    bot.y += Math.sin(bot.a) * bot.size * 0.3;
    Object.assign(bot, { stopped: false, lastError: -side });
    setNote('');
  }

  return (
    <div className="floor" ref={wrap}>
      <canvas
        ref={canvas} className={drawing ? 'drawing' : undefined} aria-label="LineBot following black tape on the floor" role="img"
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
      />
      {children}
      <div className="floor-tools">
        <p className="ir"><span ref={readout}><i>L</i><i>C</i><i>R</i></span> line sensors</p>
        <button type="button" onClick={() => setRunning(!running)}>{running ? 'Pause' : 'Go'}</button>
        <button type="button" aria-pressed={drawing} onClick={() => setDrawing(!drawing)}>{drawing ? 'Now draw on the floor' : 'Draw your own track'}</button>
        <button type="button" onClick={shove}>Shove it</button>
        <button type="button" onClick={layDefault}>Reset</button>
        <p role="status">{note}</p>
      </div>
    </div>
  );
}
