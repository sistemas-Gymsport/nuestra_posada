import { useEffect, useRef } from 'react';
import { eventConfig } from '../../config/eventConfig';
import { isLowPowerDevice, prefersReducedMotion } from '../../utils/device';

function makeSprite(size, inner, outer) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, inner);
  grad.addColorStop(0.35, outer);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return c;
}

export default function AmbientCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion()) return undefined;
    const ctx = canvas.getContext('2d', { alpha: true });
    const cfg = eventConfig.animations.ambient;
    const snowSprite = makeSprite(32, 'rgba(255,255,255,0.95)', 'rgba(255,250,240,0.45)');
    const goldSprite = makeSprite(32, 'rgba(255,240,190,1)', 'rgba(212,175,55,0.55)');

    let width = 0;
    let height = 0;
    let particles = [];
    let raf = 0;
    let last = 0;
    let running = false;

    const build = () => {
      const small = window.innerWidth < 640;
      const factor = (isLowPowerDevice() ? cfg.lowPowerFactor : 1) * (small ? 0.7 : 1);
      const snowCount = Math.round(cfg.snowflakes * factor);
      const goldCount = Math.round(cfg.goldParticles * factor);
      particles = [];
      for (let i = 0; i < snowCount; i++) {
        particles.push({
          kind: 0,
          x: Math.random() * width,
          y: Math.random() * height,
          r: 3 + Math.random() * 5,
          vy: 14 + Math.random() * 26,
          sway: 10 + Math.random() * 22,
          phase: Math.random() * Math.PI * 2,
          speed: 0.4 + Math.random() * 0.8,
          alpha: 0.35 + Math.random() * 0.45,
        });
      }
      for (let i = 0; i < goldCount; i++) {
        particles.push({
          kind: 1,
          x: Math.random() * width,
          y: Math.random() * height,
          r: 3 + Math.random() * 6,
          vy: -(6 + Math.random() * 14),
          sway: 8 + Math.random() * 16,
          phase: Math.random() * Math.PI * 2,
          speed: 0.3 + Math.random() * 0.6,
          alpha: 0.4 + Math.random() * 0.5,
        });
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, cfg.maxPixelRatio);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
    };

    const frame = (time) => {
      raf = window.requestAnimationFrame(frame);
      const dt = Math.min(0.05, (time - (last || time)) / 1000);
      last = time;
      ctx.clearRect(0, 0, width, height);
      const t = time / 1000;
      for (const p of particles) {
        p.y += p.vy * dt;
        if (p.kind === 0 && p.y > height + 10) {
          p.y = -10;
          p.x = Math.random() * width;
        } else if (p.kind === 1 && p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        const x = p.x + Math.sin(t * p.speed + p.phase) * p.sway;
        const twinkle = p.kind === 1 ? 0.55 + 0.45 * Math.sin(t * 2.2 * p.speed + p.phase) : 1;
        ctx.globalAlpha = p.alpha * twinkle;
        ctx.drawImage(p.kind === 0 ? snowSprite : goldSprite, x - p.r, p.y - p.r, p.r * 2, p.r * 2);
      }
      ctx.globalAlpha = 1;
    };

    const start = () => {
      if (running) return;
      running = true;
      last = 0;
      raf = window.requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      window.cancelAnimationFrame(raf);
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 180);
    };

    resize();
    start();
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('resize', onResize);
    return () => {
      stop();
      window.clearTimeout(resizeTimer);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="ambient-canvas" aria-hidden="true" />;
}
