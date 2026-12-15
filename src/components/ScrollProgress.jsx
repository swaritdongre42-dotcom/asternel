import { useEffect, useRef, useState } from 'react';

const THREAD_PATH = 'M 3 8 C 16 2, 20 19, 34 15 S 48 2, 57 13 S 69 28, 81 17 S 94 12, 98 24 C 103 38, 85 42, 75 35 S 59 29, 51 42 S 37 57, 23 48 S 7 43, 2 57 C -2 70, 13 79, 27 70 S 44 60, 54 72 S 71 91, 84 80 S 96 74, 100 91';

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const pathRef = useRef(null);
  const markerRef = useRef(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const root = document.documentElement;
        const max = root.scrollHeight - window.innerHeight;
        const next = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
        setProgress(next);
        const path = pathRef.current;
        const marker = markerRef.current;
        if (path && marker) {
          const length = path.getTotalLength();
          const point = path.getPointAtLength(length * next);
          marker.setAttribute('cx', point.x);
          marker.setAttribute('cy', point.y);
        }
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <svg className="scroll-thread" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <filter id="thread-soft-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="0.65" />
        </filter>
      </defs>
      <path className="scroll-thread__shadow" d={THREAD_PATH} pathLength="1" />
      <path className="scroll-thread__base" d={THREAD_PATH} pathLength="1" />
      <path
        ref={pathRef}
        className="scroll-thread__progress"
        d={THREAD_PATH}
        pathLength="1"
        style={{ strokeDasharray: 1, strokeDashoffset: 1 - progress }}
      />
      <path className="scroll-thread__glint" d={THREAD_PATH} pathLength="1" style={{ strokeDasharray: 1, strokeDashoffset: 1 - progress }} />
      <circle ref={markerRef} className="scroll-thread__marker" cx="3" cy="8" r="1.05" />
    </svg>
  );
}
