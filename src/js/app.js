/**
 * Main Application Bootstrap
 * Wires:
 * - Gift-wrap opening curtain ("Unwrap the website")
 * - Clickable petal/sparkle burst FX
 * - Sound toggle (optional ambient audio ready)
 * - Live chapter tracker & gentle scroll reveals
 * - 3D Flip Cards, Hidden Sealed Letters, Spin the Wheel, Birthday Cake Candles
 * - Story-in-Motion beat switcher & future canvas frame-sequence hooks
 */

import { SITE_CONTENT } from '../data/content.js';
import { initChapterTracker, initScrollReveals, registerSmoothScroll } from './scroll.js';
import { initFrameSequence } from './sequences.js';
import {
  initClickFX,
  initGiftWrap,
  initFlipCards,
  initHiddenLetters,
  initSpinWheel,
  initCakeCandles,
} from './interactions.js';

const VOLUME_OFF_SVG = `<path d="M11 5L6 9H2v6h4l5 4V5z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" fill="none"/><line x1="22" y1="9" x2="16" y2="15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><line x1="16" y1="9" x2="22" y2="15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>`;
const VOLUME_ON_SVG = `<path d="M11 5L6 9H2v6h4l5 4V5z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" fill="none"/><path d="M15.5 8.5a5 5 0 010 7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" fill="none"/><path d="M19 5a9.5 9.5 0 010 14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" fill="none"/>`;

function initSoundController() {
  const btn = document.getElementById('sound-toggle');
  const icon = document.getElementById('sound-icon');
  const label = document.getElementById('sound-label');
  if (!btn || !icon || !label) return { setSound: () => {} };

  let isOn = false;
  let audio = null;

  if (SITE_CONTENT.audio.enabled && SITE_CONTENT.audio.src) {
    audio = new Audio(SITE_CONTENT.audio.src);
    audio.loop = true;
    audio.volume = SITE_CONTENT.audio.volume ?? 0.35;
  }

  const setSound = (nextOn) => {
    isOn = nextOn;
    btn.setAttribute('aria-pressed', String(isOn));
    icon.innerHTML = isOn ? VOLUME_ON_SVG : VOLUME_OFF_SVG;
    label.textContent = isOn ? 'Sound On' : 'Sound Off';

    if (audio) {
      if (isOn) audio.play().catch(() => {});
      else audio.pause();
    }
  };

  btn.addEventListener('click', () => setSound(!isOn));
  return { setSound };
}

function initStoryBeats() {
  const buttons = document.querySelectorAll('.beat-dot');
  const wrap = document.getElementById('beat-copy-wrap');
  const indexEl = document.getElementById('beat-index');
  const titleEl = document.getElementById('beat-title');
  const copyEl = document.getElementById('beat-copy');
  if (!buttons.length || !wrap || !indexEl || !titleEl || !copyEl) return;

  const beats = SITE_CONTENT.storyBeats;
  let swapTimer = null;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-beat'));
      const beat = beats[idx];
      if (!beat) return;

      buttons.forEach((b, i) => {
        b.setAttribute('aria-selected', i === idx ? 'true' : 'false');
      });

      wrap.classList.add('is-swapping');
      window.clearTimeout(swapTimer);
      swapTimer = window.setTimeout(() => {
        indexEl.textContent = beat.index;
        titleEl.innerHTML = `${beat.titleLineOne}<br><em class="italic-light">${beat.titleEmphasis}</em>`;
        copyEl.textContent = beat.copy;
        wrap.classList.remove('is-swapping');
      }, 180);
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const { setSound } = initSoundController();

  registerSmoothScroll();
  initClickFX();
  initGiftWrap(() => setSound(true));
  initChapterTracker(document.getElementById('chapter-indicator'));
  initScrollReveals();
  initFlipCards();
  initHiddenLetters();
  initSpinWheel();
  initCakeCandles();
  initStoryBeats();

  initFrameSequence({
    canvas: document.getElementById('hero-canvas'),
    config: SITE_CONTENT.sequences.hero,
  });
  initFrameSequence({
    canvas: document.getElementById('motion-canvas'),
    config: SITE_CONTENT.sequences.storyMotion,
  });
});
