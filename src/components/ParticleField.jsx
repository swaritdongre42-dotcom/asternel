import { useEffect, useRef } from 'react';

export default function ParticleField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d', { alpha: true });
    if (!canvas || !context) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const points = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let pointer = { x: -1000, y: -1000 };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      points.length = 0;
      const count = Math.min(88, Math.max(36, Math.round((width * height) / 14500)));
      for (let i = 0; i < count; i += 1) {
        points.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 1.25 + 0.35,
          speed: Math.random() * 0.12 + 0.025,
          phase: Math.random() * Math.PI * 2,
          drift: (Math.random() - 0.5) * 0.12
        });
      }
    };

    const draw = (time) => {
      context.clearRect(0, 0, width, height);
      for (const p of points) {
        const twinkle = 0.25 + (Math.sin(time * 0.0007 + p.phase) + 1) * 0.3;
        context.beginPath();
        context.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        context.fillStyle = 'rgba(255,255,255,' + twinkle.toFixed(3) + ')';
        context.fill();
        if (!reduced) {
          p.y -= p.speed;
          p.x += p.drift;
          if (p.y < -4) p.y = height + 4;
          if (p.x < -4) p.x = width + 4;
          if (p.x > width + 4) p.x = -4;
        }
      }

      if (!coarse && !reduced) {
        for (let i = 0; i < points.length; i += 1) {
          const p = points[i];
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < 135) {
            context.beginPath();
            context.moveTo(p.x, p.y);
            context.lineTo(pointer.x, pointer.y);
            context.strokeStyle = 'rgba(255,255,255,' + ((1 - distance / 135) * 0.13).toFixed(3) + ')';
            context.lineWidth = 0.6;
            context.stroke();
          }
        }
      }
      if (!reduced) frame = window.requestAnimationFrame(draw);
    };

    const move = (event) => { pointer = { x: event.clientX, y: event.clientY }; };
    const leave = () => { pointer = { x: -1000, y: -1000 }; };
    resize();
    if (!reduced) frame = window.requestAnimationFrame(draw);
    else draw(0);
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('blur', leave);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('blur', leave);
    };
  }, []);

  return <canvas ref={canvasRef} className="particle-field" aria-hidden="true" />;
}
