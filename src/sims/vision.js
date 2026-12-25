// find_ball() idea from ball_tracker.py: HSV threshold, then the largest blob.
// Same thresholds as the node: H 5..25 (OpenCV half-degrees), S and V 100..255.
export function isOrange(r, g, b) {
  const max = Math.max(r, g, b), d = max - Math.min(r, g, b);
  if (max < 100 || (d / max) * 255 < 100 || max !== r) return false;
  const h = (30 * (g - b)) / d;
  return h >= 5 && h <= 25;
}

export function findBall({ data, width, height }) {
  const mask = new Uint8Array(width * height);
  for (let i = 0; i < mask.length; i++) mask[i] = isOrange(data[i * 4], data[i * 4 + 1], data[i * 4 + 2]) ? 1 : 0;
  let best = null;
  const stack = [];
  for (let s = 0; s < mask.length; s++) {
    if (!mask[s]) continue;
    let n = 0, sx = 0, sy = 0;
    stack.push(s); mask[s] = 0;
    while (stack.length) {
      const i = stack.pop(), x = i % width, y = (i - x) / width;
      n++; sx += x; sy += y;
      if (x > 0 && mask[i - 1]) { mask[i - 1] = 0; stack.push(i - 1); }
      if (x < width - 1 && mask[i + 1]) { mask[i + 1] = 0; stack.push(i + 1); }
      if (y > 0 && mask[i - width]) { mask[i - width] = 0; stack.push(i - width); }
      if (y < height - 1 && mask[i + width]) { mask[i + width] = 0; stack.push(i + width); }
    }
    if (!best || n > best.n) best = { n, x: sx / n, y: sy / n };
  }
  if (!best) return null;
  const r = Math.sqrt(best.n / Math.PI);
  return r > width / 64 ? { x: best.x, y: best.y, r } : null; // node: r > 10 px in a 640 px frame
}
