import React, { useEffect, useRef } from 'react';
import linebot from '../assets/parts/chassis-metal.webp';

// The tape down the left edge. LineBot rides it as you scroll and faces the way you're going.
export default function TapeGuide() {
  const img = useRef(null);
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const now = window.scrollY;
      if (Math.abs(now - last) < 6) return;
      img.current.style.rotate = now > last ? '180deg' : '0deg';
      last = now;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return <div className="tape" aria-hidden="true"><img ref={img} src={linebot} alt="" /></div>;
}
