/**
 * Interactive Experiences Module
 * Powers:
 *  - Global click petal/sparkle bursts
 *  - Gift-wrapped opening curtain ("Unwrap your gift")
 *  - 3D Flip Cards ("Flip All" / "Reset")
 *  - Wax-Sealed Hidden Letters + Letter Reader Modal
 *  - Spin the Wheel Birthday Date Game
 *  - Illustrated Birthday Cake with clickable flickering candles & smoke
 */

import { SITE_CONTENT } from '../data/content.js';

const BURST_COLORS = ['#B46A68', '#D9A7A4', '#C69B5B', '#E8CFA1', '#FFF0DC'];

export function spawnBurst(x, y, count = 14) {
  const layer = document.getElementById('fx-layer');
  if (!layer) return;

  for (let i = 0; i < count; i += 1) {
    const el = document.createElement('span');
    el.className = 'fx-particle';
    if (i % 3 === 0) el.classList.add('is-petal');
    else if (i % 3 === 1) el.classList.add('is-star');

    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
    const distance = 45 + Math.random() * 110;
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance - 18;
    const size = 6 + Math.random() * 6;

    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.width = `${size}px`;
    el.style.height = el.classList.contains('is-petal') ? `${size * 0.65}px` : `${size}px`;
    el.style.backgroundColor = BURST_COLORS[i % BURST_COLORS.length];
    el.style.setProperty('--dx', `${dx}px`);
    el.style.setProperty('--dy', `${dy}px`);
    el.style.setProperty('--dur', `${560 + Math.random() * 380}ms`);
    el.style.setProperty('--rot', `${(Math.random() > 0.5 ? 1 : -1) * (120 + Math.random() * 200)}deg`);

    layer.appendChild(el);
    window.setTimeout(() => el.remove(), 1000);
  }
}

export function initClickFX() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  document.addEventListener('pointerdown', (e) => {
    spawnBurst(e.clientX, e.clientY, 8);
  });
}

export function initGiftWrap(onUnwrap) {
  const curtain = document.getElementById('gift-curtain');
  const unwrapBtn = document.getElementById('unwrap-btn');
  const rewrapBtn = document.getElementById('rewrap-btn');
  if (!curtain || !unwrapBtn) return;

  document.body.classList.add('is-wrapped');

  unwrapBtn.addEventListener('click', (e) => {
    const rect = unwrapBtn.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    curtain.classList.add('is-untying');
    spawnBurst(cx, cy, 26);

    window.setTimeout(() => {
      curtain.classList.add('is-unwrapped');
      document.body.classList.remove('is-wrapped');
      spawnBurst(window.innerWidth * 0.3, window.innerHeight * 0.4, 18);
      spawnBurst(window.innerWidth * 0.7, window.innerHeight * 0.35, 18);
      if (typeof onUnwrap === 'function') onUnwrap();
    }, 520);
  });

  if (rewrapBtn) {
    rewrapBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      curtain.classList.remove('is-unwrapped', 'is-untying');
      document.body.classList.add('is-wrapped');
    });
  }
}

export function initFlipCards() {
  const grid = document.getElementById('flip-grid');
  const flipAllBtn = document.getElementById('flip-all-btn');
  const resetBtn = document.getElementById('flip-reset-btn');
  if (!grid) return;

  grid.innerHTML = SITE_CONTENT.flipCards
    .map(
      (card) => `
      <div class="flip-card" role="button" tabindex="0" aria-pressed="false" aria-label="${card.frontTitle} — tap to flip">
        <div class="flip-card-inner">
          <div class="flip-face flip-front">
            <span class="micro-label flip-number tabular">${card.number}</span>
            <h3 class="headline-md">${card.frontTitle}</h3>
            <div class="flip-hint-row">
              <span class="micro-label">${card.frontHint}</span>
              <span aria-hidden="true">↻</span>
            </div>
          </div>
          <div class="flip-face flip-back">
            <span class="micro-label text-rose">${card.tag}</span>
            <p class="flip-note">${card.backNote}</p>
            <span class="micro-label text-muted">Tap to turn back</span>
          </div>
        </div>
      </div>`
    )
    .join('');

  const cards = Array.from(grid.querySelectorAll('.flip-card'));
  const toggleCard = (card) => {
    const flipped = card.classList.toggle('is-flipped');
    card.setAttribute('aria-pressed', String(flipped));
  };

  cards.forEach((card) => {
    card.addEventListener('click', () => toggleCard(card));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleCard(card);
      }
    });
  });

  if (flipAllBtn) {
    flipAllBtn.addEventListener('click', () => {
      cards.forEach((c) => {
        c.classList.add('is-flipped');
        c.setAttribute('aria-pressed', 'true');
      });
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      cards.forEach((c) => {
        c.classList.remove('is-flipped');
        c.setAttribute('aria-pressed', 'false');
      });
    });
  }
}

export function initHiddenLetters() {
  const grid = document.getElementById('envelopes-grid');
  const backdrop = document.getElementById('letter-modal-backdrop');
  const closeBtn = document.getElementById('letter-modal-close');
  const modalLabel = document.getElementById('modal-letter-label');
  const modalSalutation = document.getElementById('modal-letter-salutation');
  const modalBody = document.getElementById('modal-letter-body');
  const modalSignoff = document.getElementById('modal-letter-signoff');
  if (!grid || !backdrop) return;

  grid.innerHTML = SITE_CONTENT.hiddenLetters
    .map(
      (letter) => `
      <button type="button" class="envelope-card" data-letter-id="${letter.id}">
        <span class="wax-seal">${letter.stamp}</span>
        <span class="micro-label text-rose">${letter.label}</span>
        <h3 class="title-md" style="margin-top: 0.45rem;">${letter.title}</h3>
        <span class="micro-label envelope-status">Tap to break seal</span>
      </button>`
    )
    .join('');

  const openLetter = (letter, btn) => {
    btn.classList.add('is-opened');
    const status = btn.querySelector('.envelope-status');
    if (status) status.textContent = 'Opened ✓';

    modalLabel.textContent = letter.label;
    modalSalutation.textContent = letter.salutation;
    modalBody.textContent = letter.body;
    modalSignoff.textContent = letter.signoff;
    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
  };

  const closeModal = () => {
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
  };

  grid.querySelectorAll('.envelope-card').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const id = btn.getAttribute('data-letter-id');
      const letter = SITE_CONTENT.hiddenLetters.find((item) => item.id === id);
      if (letter) {
        spawnBurst(e.clientX, e.clientY, 16);
        openLetter(letter, btn);
      }
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop.classList.contains('is-open')) {
      closeModal();
    }
  });
}

export function initSpinWheel() {
  const svg = document.getElementById('wheel-svg');
  const centerBtn = document.getElementById('wheel-spin-btn');
  const altBtn = document.getElementById('wheel-spin-alt-btn');
  const resultTitle = document.getElementById('wheel-result-title');
  const resultDetail = document.getElementById('wheel-result-detail');
  const historyWrap = document.getElementById('wheel-history');
  if (!svg || !centerBtn) return;

  const options = SITE_CONTENT.wheelOptions;
  const count = options.length;
  const sliceAngle = 360 / count;
  const cx = 180;
  const cy = 180;
  const r = 172;

  const toRad = (deg) => ((deg - 90) * Math.PI) / 180;

  const paths = options
    .map((opt, i) => {
      const startAngle = i * sliceAngle;
      const endAngle = startAngle + sliceAngle;
      const x1 = cx + r * Math.cos(toRad(startAngle));
      const y1 = cy + r * Math.sin(toRad(startAngle));
      const x2 = cx + r * Math.cos(toRad(endAngle));
      const y2 = cy + r * Math.sin(toRad(endAngle));
      const midAngle = startAngle + sliceAngle / 2;
      const tx = cx + r * 0.62 * Math.cos(toRad(midAngle));
      const ty = cy + r * 0.62 * Math.sin(toRad(midAngle));

      return `
        <path d="M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z"
          fill="${opt.color}" stroke="rgba(36,28,25,0.12)" stroke-width="1.2" />
        <text x="${tx}" y="${ty}"
          fill="#241C19"
          font-family="Inter, sans-serif"
          font-size="11"
          font-weight="500"
          text-anchor="middle"
          dominant-baseline="middle"
          transform="rotate(${midAngle - 90}, ${tx}, ${ty})">
          ${opt.label}
        </text>`;
    })
    .join('');

  svg.innerHTML = paths;

  let currentRotation = 0;
  let spinning = false;

  const spin = () => {
    if (spinning) return;
    spinning = true;
    centerBtn.disabled = true;
    if (altBtn) altBtn.disabled = true;

    const winningIndex = Math.floor(Math.random() * count);
    // Align center of winning slice cleanly under top pointer (0deg)
    const sliceCenter = winningIndex * sliceAngle + sliceAngle / 2;
    const extraSpins = 5 * 360;
    const normalizedCurrent = currentRotation % 360;
    const targetMod = (360 - sliceCenter) % 360;
    const delta = extraSpins + ((targetMod - normalizedCurrent + 360) % 360);

    currentRotation += delta;
    svg.style.transform = `rotate(${currentRotation}deg)`;

    window.setTimeout(() => {
      const winner = options[winningIndex];
      resultTitle.textContent = winner.label;
      resultDetail.textContent = winner.detail;

      if (historyWrap) {
        const pill = document.createElement('span');
        pill.className = 'history-pill';
        pill.textContent = winner.label;
        historyWrap.prepend(pill);
      }

      const rect = svg.getBoundingClientRect();
      spawnBurst(rect.left + rect.width / 2, rect.top + 36, 22);

      spinning = false;
      centerBtn.disabled = false;
      if (altBtn) altBtn.disabled = false;
    }, 4650);
  };

  centerBtn.addEventListener('click', spin);
  if (altBtn) altBtn.addEventListener('click', spin);
}

export function initCakeCandles() {
  const candles = Array.from(document.querySelectorAll('.candle'));
  const blowAllBtn = document.getElementById('blow-all-btn');
  const relightBtn = document.getElementById('relight-btn');
  const statusEl = document.getElementById('cake-status');
  if (!candles.length || !statusEl) return;

  const checkAllOut = () => {
    const allOut = candles.every((c) => c.classList.contains('is-out'));
    if (allOut) {
      statusEl.textContent = SITE_CONTENT.cake.blessingAfter;
      const cake = document.getElementById('cake-illustration');
      if (cake) {
        const rect = cake.getBoundingClientRect();
        spawnBurst(rect.left + rect.width / 2, rect.top + 24, 30);
        spawnBurst(rect.left + rect.width * 0.25, rect.top + 48, 18);
        spawnBurst(rect.left + rect.width * 0.75, rect.top + 48, 18);
      }
    } else {
      const remaining = candles.filter((c) => !c.classList.contains('is-out')).length;
      statusEl.textContent = `${remaining} candle${remaining === 1 ? '' : 's'} left — keep tapping!`;
    }
  };

  candles.forEach((candle) => {
    candle.addEventListener('click', () => {
      if (candle.classList.contains('is-out')) return;
      candle.classList.add('is-out');
      candle.setAttribute('aria-pressed', 'true');
      checkAllOut();
    });
  });

  if (blowAllBtn) {
    blowAllBtn.addEventListener('click', () => {
      candles.forEach((c, idx) => {
        window.setTimeout(() => {
          c.classList.add('is-out');
          c.setAttribute('aria-pressed', 'true');
          if (idx === candles.length - 1) checkAllOut();
        }, idx * 140);
      });
    });
  }

  if (relightBtn) {
    relightBtn.addEventListener('click', () => {
      candles.forEach((c) => {
        c.classList.remove('is-out');
        c.setAttribute('aria-pressed', 'false');
      });
      statusEl.textContent = SITE_CONTENT.cake.blessingBefore;
    });
  }
}
