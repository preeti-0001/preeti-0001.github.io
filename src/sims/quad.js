// Port of quad_simulation.py from github.com/preeti-0001/PID-controller.
// Same constants, gains, limits and Euler step as the Python (see sims.test.js).
const clip = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

class PID {
  constructor(kp, ki, kd, integralLimit, outputLimit) {
    Object.assign(this, { kp, ki, kd, integralLimit, outputLimit, integral: 0, prev: 0 });
  }

  update(error, dt) {
    this.integral = clip(this.integral + error * dt, -this.integralLimit, this.integralLimit);
    const derivative = (error - this.prev) / dt;
    this.prev = error;
    const out = this.kp * error + this.ki * this.integral + this.kd * derivative;
    return clip(out, -this.outputLimit, this.outputLimit);
  }
}

export const DT = 0.01;
export const DEFAULT_GAINS = { kdAlt: 2.0, kpPos: 0.08 };

export function simulate({ z: zRef, x: xRef, y: yRef = 0, yaw = 0, kdAlt = 2.0, kpPos = 0.08, T = 120 }) {
  const m = 1.62, g = 9.81, I = 3.3e-3, kdPos = 0.6, drag = 0.8;
  const pidZ = new PID(3.0, 0.5, kdAlt, 20, 10);
  const pidRoll = new PID(0.05, 0, 0.02, 1, 0.02);
  const pidPitch = new PID(0.05, 0, 0.02, 1, 0.02);
  const pidYaw = new PID(0.02, 0, 0.01, 1, 0.01);
  const psiRef = clip(yaw, -Math.PI, Math.PI);
  let z = 0, vz = 0, x = 0, vx = 0, y = 0, vy = 0;
  let phi = 0, theta = 0, psi = 0, wPhi = 0, wTheta = 0, wPsi = 0;
  const log = { z: [], x: [], y: [], phi: [], theta: [], psi: [] };

  const steps = Math.round(T / DT);
  for (let i = 0; i < steps; i++) {
    const ax = clip(kpPos * (xRef - x) - kdPos * vx, -1, 1);
    const ay = clip(kpPos * (yRef - y) - kdPos * vy, -1, 1);
    const thetaRef = clip(ax / g, -0.2, 0.2);
    const phiRef = clip(-ay / g, -0.2, 0.2);

    const thrust = clip(m * g + pidZ.update(zRef - z, DT), 0, 2 * m * g);
    const u2 = pidRoll.update(phiRef - phi, DT);
    const u3 = pidPitch.update(thetaRef - theta, DT);
    const u4 = pidYaw.update(psiRef - psi, DT);
    const az = (Math.cos(phi) * Math.cos(theta) * thrust) / m - g;

    vz += az * DT; z += vz * DT;
    wPhi += (u2 / I) * DT; phi = clip(phi + wPhi * DT, -Math.PI, Math.PI);
    wTheta += (u3 / I) * DT; theta = clip(theta + wTheta * DT, -Math.PI / 2, Math.PI / 2);
    wPsi += (u4 / I) * DT; psi = clip(psi + wPsi * DT, -Math.PI, Math.PI);

    const aX = g * theta - drag * vx;
    const aY = -g * phi - drag * vy;
    vx += aX * DT; vy += aY * DT;
    x += vx * DT; y += vy * DT;

    log.z.push(z); log.x.push(x); log.y.push(y);
    log.phi.push(phi); log.theta.push(theta); log.psi.push(psi);
  }
  return log;
}

// Overshoot (%) and time (s) after which the signal stays within 5% of the target.
export function metrics(signal, ref) {
  const overshoot = Math.max(0, ((Math.max(...signal) - ref) / ref) * 100);
  let last = -1;
  signal.forEach((v, i) => { if (Math.abs(v - ref) > 0.05 * ref) last = i; });
  return { overshoot, settle: last === signal.length - 1 ? null : (last + 1) * DT };
}
