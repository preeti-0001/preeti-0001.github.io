import React, { useEffect, useRef, useState } from 'react';
import { ballToTwist, wheelSpeeds } from '../sims/ball';
import { findBall } from '../sims/vision';
import { svgPoint, useFrameLoop } from '../hooks';
import ballImg from '../assets/parts/ball.webp';
import rosbot from '../assets/parts/chassis-acrylic.webp';

const W = 400, H = 300, PX_PER_M = 240, FW = 560, FH = 300, CW = 160, CH = 120;
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const signed = (v) => `${v < -0.004 ? '−' : ''}${Math.abs(v).toFixed(2)}`;
const REST = { x: 0, y: 0, r: 30 };

export default function BallDrive() {
  const [ball, setBall] = useState(REST); // null: no ball in view
  const [camera, setCamera] = useState('off'); // off, asking, on, failed
  const frame = useRef(null);
  const floor = useRef(null);
  const robot = useRef(null);
  const video = useRef(null);
  const view = useRef(null);
  const stream = useRef(null);
  const drag = useRef(false);
  const seenAt = useRef(0);
  const pose = useRef({ x: 130, y: 190, a: -0.4 });

  const cmd = ball ? ballToTwist(ball.x, ball.y) : { v: 0, w: 0 };
  const wheels = wheelSpeeds(cmd);

  function stopCamera(next = 'off') {
    stream.current?.getTracks().forEach((t) => t.stop());
    stream.current = null;
    setCamera(next);
    setBall(REST);
  }
  useEffect(() => () => stream.current?.getTracks().forEach((t) => t.stop()), []);

  async function startCamera() {
    setCamera('asking');
    try {
      stream.current = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480, facingMode: 'user' } });
      video.current.srcObject = stream.current;
      await video.current.play();
      setCamera('on');
    } catch {
      stopCamera('failed');
    }
  }

  function look() {
    const ctx = view.current?.getContext('2d', { willReadFrequently: true });
    if (!ctx || video.current.readyState < 2) return;
    ctx.setTransform(-1, 0, 0, 1, CW, 0); // mirrored, so it feels natural
    ctx.drawImage(video.current, 0, 0, CW, CH);
    const hit = findBall(ctx.getImageData(0, 0, CW, CH));
    setBall(hit && { x: (hit.x - CW / 2) / (CW / 2), y: (CH / 2 - hit.y) / (CH / 2), r: (hit.r * W) / CW });
  }

  useFrameLoop(floor, (dt) => {
    if (camera === 'on' && performance.now() - seenAt.current > 50) { // 20 Hz, like the node
      seenAt.current = performance.now();
      look();
    }
    const p = pose.current;
    p.a -= cmd.w * dt;
    p.x = clamp(p.x + Math.cos(p.a) * cmd.v * PX_PER_M * dt, 45, FW - 45);
    p.y = clamp(p.y + Math.sin(p.a) * cmd.v * PX_PER_M * dt, 45, FH - 45);
    robot.current.setAttribute('transform', `translate(${p.x} ${p.y}) rotate(${(p.a * 180) / Math.PI + 90})`);
  });

  const set = (x, y) => setBall({ ...REST, x: clamp(x, -0.9, 0.9), y: clamp(y, -0.85, 0.85) });
  function move(e) {
    if (!drag.current || camera === 'on') return;
    const [x, y] = svgPoint(frame.current, e);
    set((x - W / 2) / (W / 2), (H / 2 - y) / (H / 2));
  }
  const release = () => { if (drag.current && camera !== 'on') setBall(REST); drag.current = false; };
  function key(e) {
    if (camera === 'on') return;
    const step = { ArrowUp: [0, 0.15], ArrowDown: [0, -0.15], ArrowLeft: [-0.15, 0], ArrowRight: [0.15, 0] }[e.key];
    if (step) { e.preventDefault(); set(ball.x + step[0], ball.y + step[1]); }
    if (e.key === ' ' || e.key === 'Escape') { e.preventDefault(); setBall(REST); }
  }

  const bx = ball && W / 2 + (ball.x * W) / 2;
  const by = ball && H / 2 - (ball.y * H) / 2;

  return (
    <div className="drive">
      <div className="camera">
        <video ref={video} muted playsInline hidden />
        <canvas ref={view} width={CW} height={CH} hidden={camera !== 'on'} aria-hidden="true" />
        <svg
          ref={frame} viewBox={`0 0 ${W} ${H}`} tabIndex={0} role="application"
          aria-label="Camera view. Arrow keys move the ball, space centres it."
          onKeyDown={key} onPointerMove={move} onPointerUp={release} onPointerCancel={release}
          onPointerDown={(e) => { drag.current = true; e.currentTarget.setPointerCapture(e.pointerId); move(e); }}
        >
          <path d={`M${W / 2} 0V${H}M0 ${H / 2}H${W}`} />
          <text x="14" y="28">forward</text>
          <text x="14" y={H - 16}>back</text>
          {ball && camera !== 'on' && <image href={ballImg} x={bx - 30} y={by - 30} width="60" height="60" />}
          {ball && <circle cx={bx} cy={by} r={ball.r + 5} />}
          {!ball && <text x={W / 2} y={H / 2 - 14} textAnchor="middle">no orange ball in view</text>}
        </svg>
        <div className="row">
          {camera === 'on'
            ? <button type="button" onClick={() => stopCamera()}>Turn camera off</button>
            : <button type="button" onClick={startCamera} disabled={camera === 'asking'}>Use my webcam</button>}
          <p className="small" role="status">
            {camera === 'failed' ? 'Couldn’t open a camera. Dragging the ball still works.'
              : camera === 'on' ? 'Hold up something orange.'
                : 'Or drag the ball. Video never leaves your browser.'}
          </p>
        </div>
      </div>
      <div className="arena">
        <svg ref={floor} viewBox={`0 0 ${FW} ${FH}`} role="img" aria-label="ROSBot driving on the floor">
          <g ref={robot}>
            <rect x="-24" y="-28" width="56" height="62" rx="8" fill="#141414" opacity=".16" />
            <image href={rosbot} x="-42" y="-36" width="84" height="69" preserveAspectRatio="none" />
          </g>
        </svg>
        <dl className="readout">
          <div><dt>linear.x</dt><dd>{signed(cmd.v)}</dd></div>
          <div><dt>angular.z</dt><dd>{signed(cmd.w)}</dd></div>
          <div><dt>left wheel</dt><dd>{signed(wheels.left)}</dd></div>
          <div><dt>right wheel</dt><dd>{signed(wheels.right)}</dd></div>
        </dl>
      </div>
    </div>
  );
}
