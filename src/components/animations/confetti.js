import { eventConfig } from '../../config/eventConfig';
import { prefersReducedMotion } from '../../utils/device';

const COLORS = ['#D4AF37', '#F4E2A6', '#E66665', '#008D50', '#FFF5E5', '#8B2635', '#E8D2A1'];
const SHAPES = ['rect', 'rect', 'circle', 'star', 'star'];
let layer = null;

function getLayer() {
  if (!layer || !layer.isConnected) {
    layer = document.createElement('div');
    layer.className = 'confetti-layer';
    layer.setAttribute('aria-hidden', 'true');
    document.body.appendChild(layer);
  }
  return layer;
}

export function burstConfetti(x, y, options = {}) {
  if (typeof document === 'undefined') return;
  const reduced = prefersReducedMotion();
  const base = options.count ?? eventConfig.animations.confettiPieces;
  const count = reduced ? Math.min(8, base) : base;
  const power = options.power ?? 1;
  const target = getLayer();
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('span');
    const shape = SHAPES[i % SHAPES.length];
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
    const distance = (60 + Math.random() * 110) * power;
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance - 70 * power;
    const size = shape === 'star' ? 12 + Math.random() * 8 : 7 + Math.random() * 6;
    piece.className = `confetti-piece confetti-piece--${shape}`;
    piece.style.cssText = `left:${x}px;top:${y}px;width:${size}px;height:${shape === 'rect' ? size * 0.55 : size}px;--dx:${dx.toFixed(1)}px;--dy:${dy.toFixed(1)}px;--rot:${Math.round(Math.random() * 720 - 360)}deg;--c:${COLORS[i % COLORS.length]};--dur:${reduced ? 400 : Math.round(1100 + Math.random() * 700)}ms`;
    piece.addEventListener('animationend', () => piece.remove(), { once: true });
    fragment.appendChild(piece);
  }
  target.appendChild(fragment);
}

export function burstFromElement(element, options) {
  if (!element) return;
  const rect = element.getBoundingClientRect();
  burstConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, options);
}
