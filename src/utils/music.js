import { eventConfig } from '../config/eventConfig';

let audio = null;
let started = false;

function fadeIn(target) {
  if (!audio) return;
  audio.volume = 0;
  const step = target / 20;
  const timer = window.setInterval(() => {
    if (!audio) return window.clearInterval(timer);
    const next = Math.min(target, audio.volume + step);
    audio.volume = next;
    if (next >= target) window.clearInterval(timer);
  }, 80);
}

function onVisibility() {
  if (!audio || !started) return;
  if (document.hidden) audio.pause();
  else audio.play().catch(() => {});
}

export function startMusic() {
  const { music } = eventConfig;
  if (!music?.enabled || !music.src || started) return;
  started = true;
  audio = new Audio(music.src);
  audio.loop = true;
  audio.preload = 'auto';
  audio.setAttribute('playsinline', '');
  audio.play().then(() => fadeIn(music.volume ?? 0.7)).catch(() => {
    started = false;
  });
  document.addEventListener('visibilitychange', onVisibility);
}
