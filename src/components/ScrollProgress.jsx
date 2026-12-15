import { useEffect, useRef, useState } from 'react';

// One continuous, loose filament travelling across the full viewport.
// The broad curves make it feel like a thread resting across a surface,
// rather than a conventional vertical scrollbar.
const THREAD_PATH = [
  'M -8 9',
  'C 5 2, 14 1, 18 10',
  'C 23 22, 5 26, 7 38',
  'C 9 49, 26 47, 31 37',
  'C 37 25, 20 21, 25 12',
  'C 30 2, 45 4, 49 14',
  'C 54 27, 39 34, 44 44',
  'C 50 57, 68 49, 66 38',
  'C 64 28, 53 27, 57 17',
  'C 62 5, 78 5, 82 16',
  'C 87 29, 72 35, 77 47',
  'C 82 59, 98 55, 106 47',
  'C 116 38, 101 28, 91 32',
  'C 81 36, 87 49, 96 57',
  'C 105 66, 91 76, 80 69',
  'C 68 62, 74 53, 64 55',
  'C 52 57, 48 70, 58 78',
  'C 68 87, 61 98, 48 96',
  'C 34 94, 37 81, 27 78',
  'C 16 75, 8 88, 15 98',
  'C 21 107, 34 106, 41 101'
].join(' ');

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
          const point = path.getPointAtLength(path.getTotalLength() * next);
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
      <path className="scroll-thread__shadow" d={THREAD_PATH} pathLength="1" />
      <path className="scroll-thread__base" d={THREAD_PATH} pathLength="1" />
      <path
        ref={pathRef}
        className="scroll-thread__progress"
        d={THREAD_PATH}
        pathLength="1"
        style={{ strokeDasharray: 1, strokeDashoffset: 1 - progress }}
      />
      <path
        className="scroll-thread__glint"
        d={THREAD_PATH}
        pathLength="1"
        style={{ strokeDasharray: 1, strokeDashoffset: 1 - progress }}
      />
      <circle ref={markerRef} className="scroll-thread__marker" cx="-8" cy="9" r="1.05" />
    </svg>
  );
}
