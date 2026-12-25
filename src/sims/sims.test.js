import { describe, expect, test } from 'vitest';
import ref from './python-reference.json';
import { plan } from './bug2';
import { simulate } from './quad';
import { ballToTwist, wheelSpeeds } from './ball';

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
