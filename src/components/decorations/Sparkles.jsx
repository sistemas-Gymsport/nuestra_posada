import { memo, useMemo } from 'react';
import { seededRandom } from '../../utils/device';

const Sparkles = memo(function Sparkles({ count = 14, seed = 1, className = '', tone = 'gold' }) {
  const items = useMemo(() => {
    const r = seededRandom(seed * 97 + 13);
    return Array.from({ length: count }, () => ({
      left: `${(r() * 96 + 2).toFixed(1)}%`,
      top: `${(r() * 92 + 4).toFixed(1)}%`,
      size: `${Math.round(8 + r() * 16)}px`,
      delay: `${(r() * 4).toFixed(2)}s`,
      duration: `${(2.6 + r() * 2.8).toFixed(2)}s`,
    }));
  }, [count, seed]);
  return (
    <div className={`sparkles sparkles--${tone} ${className}`} aria-hidden="true">
      {items.map((s, i) => (
        <span
          key={i}
          className="sparkle"
          style={{ left: s.left, top: s.top, width: s.size, height: s.size, animationDelay: s.delay, animationDuration: s.duration }}
        />
      ))}
    </div>
  );
});

export default Sparkles;
