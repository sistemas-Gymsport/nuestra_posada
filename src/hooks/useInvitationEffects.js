import { useEffect } from 'react';
import { prefersReducedMotion } from '../utils/device';

export default function useInvitationEffects(rootRef, progressRef, enabled) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !enabled) return undefined;

    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            revealObserver.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.12 },
    );
    root.querySelectorAll('[data-reveal]').forEach((el) => revealObserver.observe(el));

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) entry.target.classList.toggle('is-active', entry.isIntersecting);
      },
      { rootMargin: '12% 0px 12% 0px' },
    );
    const sections = root.querySelectorAll('[data-section]');
    sections.forEach((el) => sectionObserver.observe(el));

    const timeline = root.querySelector('[data-timeline]');
    const parallaxItems = Array.from(root.querySelectorAll('[data-depth]')).map((el) => ({
      el,
      depth: parseFloat(el.dataset.depth) || 0,
      section: el.closest('[data-section]'),
    }));

    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const doc = document.documentElement;
      const max = doc.scrollHeight - vh;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
      }
      if (timeline) {
        const rect = timeline.getBoundingClientRect();
        if (rect.bottom > -vh && rect.top < vh * 2) {
          const p = Math.min(1, Math.max(0, (vh * 0.62 - rect.top) / rect.height));
          timeline.style.setProperty('--progress', p.toFixed(4));
        }
      }
      if (!prefersReducedMotion()) {
        for (const item of parallaxItems) {
          if (!item.section) continue;
          const rect = item.section.getBoundingClientRect();
          if (rect.bottom < -100 || rect.top > vh + 100) continue;
          const offset = rect.top + rect.height / 2 - vh / 2;
          item.el.style.transform = `translate3d(0, ${(offset * item.depth).toFixed(1)}px, 0)`;
        }
      }
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      revealObserver.disconnect();
      sectionObserver.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [rootRef, progressRef, enabled]);
}
