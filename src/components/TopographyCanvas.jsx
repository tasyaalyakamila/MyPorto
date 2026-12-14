import { useEffect, useRef } from 'react';

export default function TopographyCanvas({ variant = 'light' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const draw = () => {
      const w = (canvas.width = canvas.offsetWidth);
      const h = (canvas.height = canvas.offsetHeight);
      ctx.clearRect(0, 0, w, h);

      const strokeColor =
        variant === 'dark' ? 'rgba(244, 199, 208, 0.07)' : 'rgba(61, 40, 30, 0.045)';
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 1;

      const rings = 9;
      for (let i = 0; i < rings; i++) {
        ctx.beginPath();
        const cx = (w * ((i * 37) % 100)) / 100;
        const cy = (h * ((i * 53 + 15) % 100)) / 100;
        const baseR = 80 + i * 38;

        for (let a = 0; a <= Math.PI * 2 + 0.1; a += 0.12) {
          const wobble =
            Math.sin(a * 3 + i) * 18 + Math.cos(a * 2 - i * 1.3) * 14;
          const r = baseR + wobble;
          const x = cx + Math.cos(a) * r * 1.35;
          const y = cy + Math.sin(a) * r * 0.85;
          if (a === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();
      }
    };

    draw();
    window.addEventListener('resize', draw);
    return () => {
      window.removeEventListener('resize', draw);
      if (animId) cancelAnimationFrame(animId);
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
