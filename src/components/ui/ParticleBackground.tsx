import { useEffect, useRef } from 'react';

type ParticleShape = 'circle' | 'square' | 'ring';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  shape: ParticleShape;
  rotation: number;
  vRot: number;
  colorIndex: number;
  alpha: number;
}

const LIGHT_PALETTE = ['#1e1b1b', '#b2000a', '#2b6765', '#db1a1a'] as const;
const DARK_PALETTE = ['#fff8f7', '#db1a1a', '#afebe7', '#f5ecec'] as const;

export function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let isDark = document.documentElement.classList.contains('dark');
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles: Particle[] = [];
    let rafId = 0;

    const pointer = { x: -9999, y: -9999, active: false };

    const createParticles = (w: number, h: number): Particle[] => {
      const targetCount = Math.max(22, Math.min(54, Math.floor((w * h) / 23000)));
      const shapes: ParticleShape[] = ['circle', 'square', 'ring'];
      return Array.from({ length: targetCount }, (_, i) => {
        const speedScale = 0.35 + Math.random() * 0.35;
        const angle = Math.random() * Math.PI * 2;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: Math.cos(angle) * speedScale,
          vy: Math.sin(angle) * speedScale,
          size: 2.8 + Math.random() * 3.6,
          shape: shapes[i % shapes.length],
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.015,
          colorIndex: i % 4,
          alpha: 0.24 + Math.random() * 0.2,
        };
      });
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = createParticles(width, height);
    };

    const drawFrame = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height);
      const palette = isDark ? DARK_PALETTE : LIGHT_PALETTE;
      const linkColor = isDark ? '255, 248, 247' : '30, 27, 27';
      const maxLinkDist = width < 640 ? 95 : 125;

      if (animate) {
        for (const p of particles) {
          // Interaksi halus menjauh dari posisi kursor
          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            const repelRadius = 130;
            if (distSq > 0 && distSq < repelRadius * repelRadius) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / repelRadius) * 0.35;
              p.x += (dx / dist) * force;
              p.y += (dy / dist) * force;
            }
          }

          p.x += p.vx;
          p.y += p.vy;
          p.rotation += p.vRot;

          // Wrap halus di tepi layar
          if (p.x < -16) p.x = width + 16;
          else if (p.x > width + 16) p.x = -16;
          if (p.y < -16) p.y = height + 16;
          else if (p.y > height + 16) p.y = -16;
        }
      }

      // Garis penghubung tipis antar partikel berdekatan
      ctx.lineWidth = 1;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxLinkDist) {
            const lineAlpha = (1 - dist / maxLinkDist) * (isDark ? 0.14 : 0.1);
            ctx.strokeStyle = `rgba(${linkColor}, ${lineAlpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Gambar bentuk partikel Neo-Brutalist
      for (const p of particles) {
        const color = palette[p.colorIndex];
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        if (p.shape === 'circle') {
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.shape === 'square') {
          const s = p.size * 1.75;
          ctx.fillStyle = color;
          ctx.fillRect(-s / 2, -s / 2, s, s);
        } else {
          ctx.strokeStyle = color;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 1.15, 0, Math.PI * 2);
          ctx.stroke();
        }

        ctx.restore();
      }
    };

    const tick = () => {
      drawFrame(true);
      rafId = window.requestAnimationFrame(tick);
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains('dark');
      if (prefersReducedMotion) {
        drawFrame(false);
      }
    });

    resize();
    if (prefersReducedMotion) {
      drawFrame(false);
    } else {
      rafId = window.requestAnimationFrame(tick);
    }

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
      themeObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
