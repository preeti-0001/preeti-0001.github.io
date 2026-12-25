// followLine() from course/code/03_linebot/03_linebot.ino
// in github.com/preeti-0001/Robotics-Workshop, with the same gains and limits.
export const BASE_SPEED = 110, KP = 40, KD = 30, MAX_PWM = 200, TICK = 1 / 200;
const clamp = (v) => Math.min(MAX_PWM, Math.max(-MAX_PWM, v));

export function followLine([l, c, r], lastError) {
  let error;
  if (l && c && r) return { stop: true, left: 0, right: 0, error: lastError };
  if (l && !c && !r) error = -2;
  else if (l && c) error = -1;
  else if (c && !l && !r) error = 0;
  else if (c && r) error = 1;
  else if (r && !c && !l) error = 2;
  else if (l && r) error = 0;
  else error = lastError < 0 ? -3 : 3; // line lost: keep turning the last way
  const correction = KP * error + KD * (error - lastError);
  return { stop: false, error, left: clamp(BASE_SPEED + correction), right: clamp(BASE_SPEED - correction) };
}

export function distanceToLine(pts, x, y) {
  let best = Infinity;
  for (let i = 1; i < pts.length; i++) {
    const [ax, ay] = pts[i - 1];
    const dx = pts[i][0] - ax, dy = pts[i][1] - ay;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
    best = Math.min(best, (ax + t * dx - x) ** 2 + (ay + t * dy - y) ** 2);
  }
  return Math.sqrt(best);
}

// size = robot width in px. Everything else scales from it.
export function createBot(size) {
  return { x: 0, y: 0, a: 0, size, lastError: 0, sensors: [false, false, false], stopped: false, lost: 0 };
}
export const tapeWidth = (size) => size * 0.2;

export function placeOnLine(bot, pts) {
  const [a, b] = [pts[0], pts[Math.min(3, pts.length - 1)]];
  Object.assign(bot, { x: a[0], y: a[1], a: Math.atan2(b[1] - a[1], b[0] - a[0]), lastError: 0, stopped: false, lost: 0 });
}

export function tick(bot, pts) {
  if (bot.stopped) return;
  const { size } = bot;
  const cos = Math.cos(bot.a), sin = Math.sin(bot.a);
  bot.sensors = [-1, 0, 1].map((side) => {
    const f = size * 0.42, s = side * size * 0.13;
    return distanceToLine(pts, bot.x + cos * f - sin * s, bot.y + sin * f + cos * s) < tapeWidth(size) / 2;
  });
  bot.lost = bot.sensors.some(Boolean) ? 0 : bot.lost + TICK;
  const out = followLine(bot.sensors, bot.lastError);
  bot.lastError = out.error;
  if (out.stop) { bot.stopped = true; return; }
  const k = (size * 1.7) / BASE_SPEED; // PWM to px/s
  const v = ((out.left + out.right) / 2) * k;
  bot.a += ((out.left - out.right) * k / (size * 0.85)) * TICK; // screen y points down
  bot.x += Math.cos(bot.a) * v * TICK;
  bot.y += Math.sin(bot.a) * v * TICK;
}

// Catmull-Rom through the points, resampled about every `gap` px
export function smooth(points, closed, gap = 8) {
  const n = points.length;
  const at = (i) => (closed ? points[(i + n) % n] : points[Math.max(0, Math.min(n - 1, i))]);
  const out = [];
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    const steps = Math.max(1, Math.round(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / gap));
    for (let s = 0; s < steps; s++) {
      const t = s / steps;
      out.push([0, 1].map((d) => 0.5 * (2 * p1[d] + (p2[d] - p0[d]) * t
        + (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * t * t
        + (3 * p1[d] - p0[d] - 3 * p2[d] + p3[d]) * t ** 3)));
    }
  }
  out.push(closed ? out[0] : points[n - 1]);
  return out;
}
