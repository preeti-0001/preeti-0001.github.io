import { useEffect, useRef, useState } from 'react';

export const reducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Calls step(dt) each frame, only while the element is on screen.
export function useFrameLoop(ref, step) {
  const latest = useRef(step);
  latest.current = step;
  useEffect(() => {
    let id = 0;
    let prev = 0;
    const tick = (t) => {
      latest.current(prev ? Math.min(0.05, (t - prev) / 1000) : 0);
      prev = t;
      id = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(id);
      prev = 0;
      if (entry.isIntersecting) id = requestAnimationFrame(tick);
    });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(id); };
  }, [ref]);
}

export function useWidth(ref, initial) {
  const [width, setWidth] = useState(initial);
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setWidth(Math.round(e.contentRect.width)));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, [ref]);
  return width;
}

// Pointer position in an SVG's own viewBox units.
export function svgPoint(svg, e) {
  const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
  return [p.x, p.y];
}
