import { describe, expect, test } from 'vitest';
import ref from './python-reference.json';
import { plan } from './bug2';
import { simulate } from './quad';
import { ballToTwist, wheelSpeeds } from './ball';
import { createBot, distanceToLine, followLine, placeOnLine, smooth, tick } from './linebot';
import { findBall, isOrange } from './vision';

describe('browser ports match the original Python', () => {
  test('Bug2 visits the same cells', () => {
    const grid = ref.map.map((row) => [...row].map((c) => (c === '#' ? 1 : 0)));
    const out = plan(grid, ref.start, ref.goal);
    expect(out.reached).toBe(ref.reached);
    expect(out.cells).toEqual(ref.path);
  });

  test('quadcopter states agree', () => {
    const log = simulate({ z: 5, x: 2, y: 3, yaw: 0.5 });
    for (const key of ['z', 'x', 'y', 'phi', 'theta', 'psi']) {
      ref.samples.forEach((s, i) => expect(log[key][s]).toBeCloseTo(ref[key][i], 9));
    }
  });
});

test('Bug2 reports failure when boxed in', () => {
  const grid = Array.from({ length: 5 }, () => Array(5).fill(0));
  [[1, 0], [1, 1], [2, 1], [3, 1], [3, 0]].forEach(([r, c]) => { grid[r][c] = 1; });
  expect(plan(grid, [2, 0], [2, 4]).reached).toBe(false);
});

test('ball position maps to the right motion', () => {
  expect(ballToTwist(0.1, -0.1)).toEqual({ v: 0, w: -0 });
  expect(ballToTwist(0, 1).v).toBeCloseTo(0.25);
  const right = wheelSpeeds(ballToTwist(1, 0));
  expect(right.left).toBeGreaterThan(right.right);
});

describe('LineBot', () => {
  // [L, C, R], last error -> left, right PWM worked out by hand from the .ino
  test.each([
    [[0, 1, 0], 0, 110, 110],
    [[1, 1, 0], -1, 70, 150],
    [[0, 0, 1], 2, 190, 30],
    [[0, 0, 0], -3, -10, 200],
    [[0, 1, 1], 0, 180, 40],
  ])('sensors %j', (s, last, left, right) => {
    expect(followLine(s, last)).toMatchObject({ left, right, stop: false });
  });

  test('stops when all three sensors see black', () => {
    expect(followLine([1, 1, 1], 0).stop).toBe(true);
  });

  test('stays on a curved track for a minute', () => {
    const line = smooth([[100, 200], [300, 80], [560, 220], [760, 100], [880, 330], [600, 480], [300, 400]], true);
    const bot = createBot(90);
    placeOnLine(bot, line);
    let worst = 0;
    for (let i = 0; i < 200 * 60; i++) {
      tick(bot, line);
      worst = Math.max(worst, distanceToLine(line, bot.x, bot.y));
    }
    expect(bot.stopped).toBe(false);
    expect(worst).toBeLessThan(45);
  });
});

test('finds the largest orange blob and ignores skin, red and grey', () => {
  expect(isOrange(255, 110, 20)).toBe(true);
  [[220, 180, 160], [200, 20, 30], [120, 120, 120], [40, 20, 5]].forEach((c) => expect(isOrange(...c)).toBe(false));
  const width = 160, height = 120, data = new Uint8ClampedArray(width * height * 4).fill(120);
  const dot = (cx, cy, r) => {
    for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
      if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r) data.set([255, 110, 20, 255], (y * width + x) * 4);
    }
  };
  dot(20, 20, 4); dot(110, 70, 12);
  const ball = findBall({ data, width, height });
  expect(ball.x).toBeCloseTo(110, 1);
  expect(ball.y).toBeCloseTo(70, 1);
  expect(ball.r).toBeCloseTo(12, 0);
});
