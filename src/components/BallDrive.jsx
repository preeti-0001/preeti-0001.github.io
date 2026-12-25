import React, { useRef, useState } from 'react';
import { ballToTwist, wheelSpeeds } from '../sims/ball';
import { svgPoint, useFrameLoop } from '../hooks';
import { Ball, Robot } from './Parts';

const W = 400, H = 300, PX_PER_M = 240;
const HOME = { x: 90, y: 215, a: -0.5 };
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const signed = (v) => `${v < 0 ? '−' : '+'}${Math.abs(v).toFixed(2)}`;

export default function BallDrive() {
  const [ball, setBall] = useState({ x: 0, y: 0 });
  const cam = useRef(null);
  const floor = useRef(null);
  const robot = useRef(null);
  const pose = useRef({ ...HOME });
  const drag = useRef(false);

  const cmd = ballToTwist(ball.x, ball.y);
  const wheels = wheelSpeeds(cmd);

  useFrameLoop(floor, (dt) => {
    const p = pose.current;
    p.a -= cmd.w * dt; // screen y points down
    p.x = clamp(p.x + Math.cos(p.a) * cmd.v * PX_PER_M * dt, 32, W - 32);
    p.y = clamp(p.y + Math.sin(p.a) * cmd.v * PX_PER_M * dt, 32, H - 32);
    robot.current.setAttribute('transform', `translate(${p.x} ${p.y}) rotate(${(p.a * 180) / Math.PI})`);
  });

  function move(e) {
    if (!drag.current) return;
    const [x, y] = svgPoint(cam.current, e);
    setBall({ x: clamp((x - W / 2) / (W / 2), -0.9, 0.9), y: clamp((H / 2 - y) / (H / 2), -0.85, 0.85) });
  }
  const release = () => { drag.current = false; setBall({ x: 0, y: 0 }); };
  function key(e) {
    const step = { ArrowUp: [0, 0.15], ArrowDown: [0, -0.15], ArrowLeft: [-0.15, 0], ArrowRight: [0.15, 0] }[e.key];
    if (step) {
      e.preventDefault();
      setBall((b) => ({ x: clamp(b.x + step[0], -0.9, 0.9), y: clamp(b.y + step[1], -0.85, 0.85) }));
    } else if (e.key === ' ' || e.key === 'Escape') {
      e.preventDefault();
      setBall({ x: 0, y: 0 });
    }
  }

  const bx = W / 2 + (ball.x * W) / 2;
  const by = H / 2 - (ball.y * H) / 2;

  return (
    <div className="drive">
      <figure>
        <svg
          ref={cam} viewBox={`0 0 ${W} ${H}`} tabIndex={0} role="application" className="camera"
          aria-label="Camera view. Use the arrow keys to move the ball and space to centre it."
          onKeyDown={key}
          onPointerDown={(e) => { drag.current = true; e.currentTarget.setPointerCapture(e.pointerId); move(e); }}
          onPointerMove={move} onPointerUp={release} onPointerCancel={release}
        >
          <rect width={W} height={H} fill="#141b2e" />
          <path d={`M${W / 2} 0V${H}M0 ${H / 2}H${W}`} stroke="#5d74ab" />
          <rect x={W / 2 - 30} y={H / 2 - 22.5} width="60" height="45" fill="none" stroke="#93a7d8" strokeDasharray="4 4" />
          <text x="14" y="28">Forward</text>
          <text x="14" y={H - 16}>Back</text>
          <Ball x={bx} y={by} r={26} />
          <circle cx={bx} cy={by} r="33" fill="none" stroke="#6fe39a" strokeWidth="2.5" />
        </svg>
        <figcaption>Camera: drag the ball. Let go to stop.</figcaption>
      </figure>
      <figure>
        <svg ref={floor} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="The robot moving on the floor">
          <defs>
            <pattern id="floor" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M24 0H0V24" fill="none" stroke="#6f93ec" opacity=".55" />
            </pattern>
          </defs>
          <rect width={W} height={H} fill="#2456d3" />
          <rect width={W} height={H} fill="url(#floor)" />
          <Robot ref={robot} scale={1.3} transform={`translate(${HOME.x} ${HOME.y}) rotate(-29)`} />
        </svg>
        <figcaption>Robot: 10 cm squares</figcaption>
      </figure>
      <dl className="readout">
        <div><dt>linear.x</dt><dd>{signed(cmd.v)} <small>m/s</small></dd></div>
        <div><dt>angular.z</dt><dd>{signed(cmd.w)} <small>rad/s</small></dd></div>
        <div><dt>Left wheel</dt><dd>{signed(wheels.left)} <small>m/s</small></dd></div>
        <div><dt>Right wheel</dt><dd>{signed(wheels.right)} <small>m/s</small></dd></div>
      </dl>
    </div>
  );
}
