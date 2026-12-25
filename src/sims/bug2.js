// Port of algorithms/bug2.py from github.com/preeti-0001/path-planning-algorithms.
// Cells are [row, col]. Kept step-for-step identical to the Python (see sims.test.js).
const same = (a, b) => a[0] === b[0] && a[1] === b[1];

export class Bug2 {
  constructor(grid, start, goal) {
    this.grid = grid;
    this.rows = grid.length;
    this.cols = grid[0].length;
    this.goal = goal;
    this.pos = start;
    this.mode = 'GOAL';
    this.hitPoint = null;
    this.mline = Bug2.makeMline(start, goal);
    this.path = [start];
    this.memorySize = 4;
  }

  // Straight start-to-goal line (Bresenham)
  static makeMline([x1, y1], [x2, y2]) {
    const line = [];
    const dx = Math.abs(x2 - x1);
    const dy = Math.abs(y2 - y1);
    const sx = x1 < x2 ? 1 : -1;
    const sy = y1 < y2 ? 1 : -1;
    let err = dx - dy;
    for (;;) {
      line.push([x1, y1]);
      if (x1 === x2 && y1 === y2) return line;
      const e2 = 2 * err;
      if (e2 > -dy) { err -= dy; x1 += sx; }
      if (e2 < dx) { err += dx; y1 += sy; }
    }
  }

  mlineIndex(p) {
    return this.mline.findIndex((q) => same(p, q));
  }

  inside([r, c]) {
    return r >= 0 && c >= 0 && r < this.rows && c < this.cols;
  }

  isFree(p) {
    return this.inside(p) && this.grid[p[0]][p[1]] === 0;
  }

  hasObstacleNeighbor([r, c]) {
    for (let i = -1; i <= 1; i++) {
      for (let j = -1; j <= 1; j++) {
        const n = [r + i, c + j];
        if ((i || j) && this.inside(n) && !this.isFree(n)) return true;
      }
    }
    return false;
  }

  followMline() {
    const next = this.mline[this.mlineIndex(this.pos) + 1];
    if (!next) return this.pos;
    if (this.isFree(next)) return next;
    this.mode = 'BOUNDARY';
    this.hitPoint = this.pos;
    return this.moveAroundObstacle();
  }

  moveAroundObstacle() {
    const [r, c] = this.pos;
    for (const p of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
      if (this.isFree(p) && this.hasObstacleNeighbor(p) && !this.path.some((q) => same(p, q))) {
        this.path.push(this.pos);
        if (this.path.length > this.memorySize) this.path.shift();
        return p;
      }
    }
    return this.pos;
  }

  step() {
    if (same(this.pos, this.goal)) return true;
    if (this.mode === 'GOAL') {
      this.pos = this.followMline();
    } else {
      this.pos = this.moveAroundObstacle();
      const i = this.mlineIndex(this.pos);
      if (i >= 0 && i > this.mlineIndex(this.hitPoint)) this.mode = 'GOAL';
    }
    this.path.push(this.pos);
    return false;
  }
}

// Run to the end. `reached` is false if the planner boxes itself in or loops.
export function plan(grid, start, goal, maxSteps = 600) {
  const bot = new Bug2(grid, start, goal);
  const cells = [start];
  for (let i = 0; i < maxSteps; i++) {
    const before = bot.pos;
    if (bot.step()) return { cells, mline: bot.mline, reached: true };
    if (same(before, bot.pos)) break;
    cells.push(bot.pos);
  }
  return { cells, mline: bot.mline, reached: false };
}
