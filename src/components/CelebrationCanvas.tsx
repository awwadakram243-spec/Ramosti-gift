import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  life: number;
  maxLife: number;
  color: string;
  rotation: number;
  vRot: number;
  shape: 'dot' | 'petal';
}

interface CelebrationCanvasProps {
  burstTrigger: number;
}

const PALETTE = ['#E3B08E', '#F2D2B6', '#C96D7E', '#F6EFE6', '#D4A373'];

export function CelebrationCanvas({ burstTrigger }: CelebrationCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const next: Particle[] = [];

      for (const p of particlesRef.current) {
        p.life += 1;
        if (p.life >= p.maxLife) continue;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.045;
        p.vx *= 0.992;
        p.rotation += p.vRot;

        const fade = 1 - p.life / p.maxLife;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = Math.max(0, p.alpha * fade);
        ctx.fillStyle = p.color;

        if (p.shape === 'petal') {
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 1.4, p.size * 0.65, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
        next.push(p);
      }

      particlesRef.current = next;
      if (next.length > 0) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    if (burstTrigger > 0) {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!prefersReduced) {
        const origins = [
          { x: canvas.width * 0.5, y: canvas.height * 0.42 },
          { x: canvas.width * 0.25, y: canvas.height * 0.35 },
          { x: canvas.width * 0.75, y: canvas.height * 0.35 },
        ];
        origins.forEach((origin, originIdx) => {
          const count = originIdx === 0 ? 44 : 26;
          for (let i = 0; i < count; i += 1) {
            const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.9;
            const speed = 2.4 + Math.random() * 5.2;
            const isPetal = Math.random() > 0.55;
            particlesRef.current.push({
              x: origin.x + (Math.random() - 0.5) * 40,
              y: origin.y + (Math.random() - 0.5) * 20,
              vx: Math.cos(angle) * speed,
              vy: Math.sin(angle) * speed - 1.2,
              size: isPetal ? 3 + Math.random() * 3.5 : 1.5 + Math.random() * 2.5,
              alpha: isPetal ? 0.85 : 0.95,
              life: 0,
              maxLife: 85 + Math.random() * 65,
              color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
              rotation: Math.random() * Math.PI * 2,
              vRot: (Math.random() - 0.5) * 0.08,
              shape: isPetal ? 'petal' : 'dot',
            });
          }
        });
        if (rafRef.current === null) {
          rafRef.current = window.requestAnimationFrame(tick);
        }
      }
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [burstTrigger]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 h-full w-full"
    />
  );
}
