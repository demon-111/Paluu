/**
 * Self-contained classic script (works both via double-click file:// AND via HTTP / Vite).
 * Uses all 16 real WhatsApp photos + controls the 50% opacity hero background video audio.
 */
(function () {
  'use strict';

  const MEDIA_BASE = './src/img/WhatsApp%20Unknown%202026-12-25%20at%209.26.55%20AM/';

  const ALL_PHOTOS = [
    { file: 'WhatsApp Image 2026-12-25 at 9.05.28 AM (1).jpeg', label: 'FESTIVE NIGHT' },
    { file: 'WhatsApp Image 2026-12-25 at 9.05.28 AM (2).jpeg', label: 'SMILE' },
    { file: 'WhatsApp Image 2026-12-25 at 9.05.28 AM.jpeg', label: 'US' },
    { file: 'WhatsApp Image 2026-12-25 at 9.05.30 AM (1).jpeg', label: 'THAT LOOK' },
    { file: 'WhatsApp Image 2026-12-25 at 9.05.30 AM.jpeg', label: 'GOOFY' },
    { file: 'WhatsApp Image 2026-12-25 at 9.05.31 AM (1).jpeg', label: 'STARRY NIGHT' },
    { file: 'WhatsApp Image 2026-12-25 at 9.05.31 AM (2).jpeg', label: 'TOGETHER' },
    { file: 'WhatsApp Image 2026-12-25 at 9.05.31 AM (3).jpeg', label: 'CANDID' },
    { file: 'WhatsApp Image 2026-12-25 at 9.05.31 AM (4).jpeg', label: 'MEMORY' },
    { file: 'WhatsApp Image 2026-12-25 at 9.05.31 AM (5).jpeg', label: 'MOMENT' },
    { file: 'WhatsApp Image 2026-12-25 at 9.05.31 AM (6).jpeg', label: 'LAUGHTER' },
    { file: 'WhatsApp Image 2026-12-25 at 9.05.31 AM (7).jpeg', label: 'GLOW' },
    { file: 'WhatsApp Image 2026-12-25 at 9.05.31 AM (8).jpeg', label: 'FOREVER' },
    { file: 'WhatsApp Image 2026-12-25 at 9.05.31 AM (9).jpeg', label: 'GOLDEN' },
    { file: 'WhatsApp Image 2026-12-25 at 9.05.31 AM (10).jpeg', label: 'ALWAYS' },
    { file: 'WhatsApp Image 2026-12-25 at 9.05.31 AM.jpeg', label: 'FAVORITE' },
  ];

  function photoUrl(file) {
    return MEDIA_BASE + encodeURIComponent(file).replace(/%20/g, '%20');
  }

  const SITE_CONTENT = {
    storyBeats: [
      {
        index: '01 — THE FIRST LAUGH',
        titleLineOne: 'Every loud room gets quieter',
        titleEmphasis: 'when I’m next to you',
        copy: 'You turn ordinary nights into the exact memories I replay whenever I need a reason to smile.',
      },
      {
        index: '02 — EVERY LONG DRIVE',
        titleLineOne: 'Good music, silly faces,',
        titleEmphasis: 'and nowhere else to be',
        copy: 'Even sitting in traffic feels like a favorite trip when you are sitting right beside me.',
      },
      {
        index: '03 — THE YEAR AHEAD',
        titleLineOne: 'More laughs, more adventures,',
        titleEmphasis: 'always with you, Paluu',
        copy: 'Here is to celebrating every birthday, festival, and quiet Sunday together from here on.',
      },
    ],

    flipCards: [
      {
        number: '01',
        frontTitle: 'Your Laugh',
        frontHint: 'Tap to flip',
        backNote: 'The second you start smiling, the entire room feels lighter and happier.',
        tag: 'FAVORITE SOUND',
      },
      {
        number: '02',
        frontTitle: 'Goofy Selfies',
        frontHint: 'Tap to flip',
        backNote: 'Never caring about perfect poses—just pure joy, funny faces, and being completely us.',
        tag: 'BEST PHOTOS',
      },
      {
        number: '03',
        frontTitle: 'Your Kindness',
        frontHint: 'Tap to flip',
        backNote: 'How effortlessly you care about everyone around you and notice the smallest details.',
        tag: 'SUPERPOWER',
      },
      {
        number: '04',
        frontTitle: 'Car Drives',
        frontHint: 'Tap to flip',
        backNote: 'Your playlist on, late-night breeze, and singing along badly together.',
        tag: 'BEST MEMORIES',
      },
      {
        number: '05',
        frontTitle: 'Festive Nights',
        frontHint: 'Tap to flip',
        backNote: 'Dancing under fairy lights and still only ever looking for you in the crowd.',
        tag: 'MAGIC',
      },
      {
        number: '06',
        frontTitle: 'Next Year',
        frontHint: 'Tap to flip',
        backNote: 'Every new trip, dessert run, and ordinary afternoon I still get to share with you.',
        tag: 'PROMISE',
      },
    ],

    hiddenLetters: [
      {
        id: 'letter-smile',
        stamp: 'I',
        label: 'SECRET NOTE 01',
        title: 'Open when you want to smile',
        salutation: 'My favorite person,',
        body: 'If today ever gets too loud or too busy, remember that you are the calmest, brightest part of my life. Thank you for being exactly who you are—warm, funny, kind, and endlessly easy to love.',
        signoff: 'Always rooting for you',
      },
      {
        id: 'letter-miss',
        stamp: 'II',
        label: 'SECRET NOTE 02',
        title: 'Open when you miss me',
        salutation: 'Hey Paluu,',
        body: 'Close your eyes for three seconds and picture us grabbing snacks, going for a drive, and laughing over something completely random. I am only one call away.',
        signoff: 'Sending you the biggest hug',
      },
      {
        id: 'letter-future',
        stamp: 'III',
        label: 'SECRET NOTE 03',
        title: 'Open on our next adventure',
        salutation: 'Dearest Paluu,',
        body: 'Here is to unplanned turns, late-night desserts, terrible road-trip singing, and collecting a hundred more photos together. Happy Birthday—the best chapters are still ahead of us.',
        signoff: 'Let’s make this year unforgettable',
      },
    ],

    wheelOptions: [
      { label: 'Bear Hug', detail: 'Come here, Paluu. You get the biggest hug, and you decide when to let go.', color: '#F0DFDC' },
      { label: 'Forehead Kiss', detail: 'One gentle kiss on your forehead, just because you’re you.', color: '#F6EBD8' },
      { label: 'Hold Hands', detail: 'Give me your hand. Three little squeezes mean “I love you.”', color: '#E8DDD5' },
      { label: 'Cheek Kisses', detail: 'One for each cheek, plus one more if you smile.', color: '#F3E5E3' },
      { label: 'Slow Dance', detail: 'Put your arms around me. I’ll hum while we sway.', color: '#F5E6CB' },
      { label: 'Cuddle Time', detail: 'Five minutes, just us. My shoulder is all yours.', color: '#E5DCD6' },
      { label: 'Sweet Words', detail: 'I’ll whisper three little things I love about you.', color: '#EFE1DE' },
      { label: 'Nose Boop', detail: 'One tiny boop on the nose. Try to keep a straight face.', color: '#F2E7D3' },
    ],

    cake: {
      blessingBefore: 'Click each candle to blow it out—or use the button below and make a wish.',
      blessingAfter: 'All candles out! May every dream you wished for today come true. Happy Birthday, Paluu!',
    },
  };

  const BURST_COLORS = ['#B46A68', '#D9A7A4', '#C69B5B', '#E8CFA1', '#FFF0DC'];
  const VOLUME_OFF_SVG = '<path d="M11 5L6 9H2v6h4l5 4V5z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" fill="none"/><line x1="22" y1="9" x2="16" y2="15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><line x1="16" y1="9" x2="22" y2="15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>';
  const VOLUME_ON_SVG = '<path d="M11 5L6 9H2v6h4l5 4V5z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" fill="none"/><path d="M15.5 8.5a5 5 0 010 7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" fill="none"/><path d="M19 5a9.5 9.5 0 010 14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" fill="none"/>';

  function spawnBurst(x, y, count) {
    const layer = document.getElementById('fx-layer');
    if (!layer || reduced.matches) return;
    const total = count || 14;

    for (let i = 0; i < total; i += 1) {
      const el = document.createElement('span');
      el.className = 'fx-particle';
      if (i % 3 === 0) el.classList.add('is-petal');
      else if (i % 3 === 1) el.classList.add('is-star');

      const angle = (Math.PI * 2 * i) / total + (Math.random() - 0.5) * 0.45;
      const distance = 45 + Math.random() * 110;
      const dx = Math.cos(angle) * distance;
      const dy = Math.sin(angle) * distance - 18;
      const size = 6 + Math.random() * 6;

      el.style.left = x + 'px';
      el.style.top = y + 'px';
      el.style.width = size + 'px';
      el.style.height = (el.classList.contains('is-petal') ? size * 0.65 : size) + 'px';
      el.style.backgroundColor = BURST_COLORS[i % BURST_COLORS.length];
      el.style.setProperty('--dx', dx + 'px');
      el.style.setProperty('--dy', dy + 'px');
      el.style.setProperty('--dur', (560 + Math.random() * 380) + 'ms');
      el.style.setProperty('--rot', ((Math.random() > 0.5 ? 1 : -1) * (120 + Math.random() * 200)) + 'deg');

      layer.appendChild(el);
      window.setTimeout(function () { el.remove(); }, 1000);
    }
  }

  function initClickFX() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.addEventListener('click', function (e) {
      spawnBurst(e.clientX, e.clientY, 8);
    });
  }

  /* Populate 35mm filmstrip with ALL 16 photos (duplicated for seamless loop) */
  function initFilmstrip() {
    const track = document.getElementById('filmstrip-track');
    if (!track) return;

    const doubled = ALL_PHOTOS.concat(ALL_PHOTOS);
    track.innerHTML = doubled.map(function (p, idx) {
      return (
        '<div class="film-frame" data-caption="' + p.label + '">' +
          '<img src="' + photoUrl(p.file) + '" alt="Memory ' + ((idx % ALL_PHOTOS.length) + 1) + '" loading="lazy" decoding="async">' +
        '</div>'
      );
    }).join('');
  }

  /* Populate Selected Memories gallery with 8 varied photos */
  function initMemoriesGallery() {
    const grid = document.getElementById('memories-grid');
    if (!grid) return;

    const galleryPhotos = ALL_PHOTOS.slice(5, 13);
    grid.innerHTML = galleryPhotos.map(function (p, i) {
      const num = String(i + 1).padStart(2, '0');
      return (
        '<figure class="memory-card reveal">' +
          '<img src="' + photoUrl(p.file) + '" alt="' + p.label + '" loading="lazy" decoding="async">' +
          '<figcaption class="memory-caption">' +
            '<span class="micro-label text-rose tabular">' + num + '</span>' +
            '<span class="micro-label text-muted">' + p.label + '</span>' +
          '</figcaption>' +
        '</figure>'
      );
    }).join('');
  }

  /* Connect Sound Toggle directly to the real Hero Background Video audio */
  function initSoundController() {
    const btn = document.getElementById('sound-toggle');
    const icon = document.getElementById('sound-icon');
    const label = document.getElementById('sound-label');
    const video = document.getElementById('hero-video');
    if (!btn || !icon || !label) return { setSound: function () {} };

    let isOn = false;

    function setSound(nextOn) {
      isOn = nextOn;
      btn.setAttribute('aria-pressed', String(isOn));
      icon.innerHTML = isOn ? VOLUME_ON_SVG : VOLUME_OFF_SVG;
      label.textContent = isOn ? 'Sound On' : 'Sound Off';

      if (video) {
        video.muted = !isOn;
        if (isOn) {
          video.play().catch(function () {});
        }
      }
    }

    btn.addEventListener('click', function () { setSound(!isOn); });
    return { setSound: setSound };
  }

  function initGiftWrap(onUnwrap) {
    const curtain = document.getElementById('gift-curtain');
    const unwrapBtn = document.getElementById('unwrap-btn');
    const rewrapBtn = document.getElementById('rewrap-btn');
    if (!curtain || !unwrapBtn) return;

    document.body.classList.add('is-wrapped');

    unwrapBtn.addEventListener('click', function () {
      const rect = unwrapBtn.getBoundingClientRect();
      curtain.classList.add('is-untying');
      spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 26);

      window.setTimeout(function () {
        curtain.classList.add('is-unwrapped');
        document.body.classList.remove('is-wrapped');
        spawnBurst(window.innerWidth * 0.3, window.innerHeight * 0.4, 18);
        spawnBurst(window.innerWidth * 0.7, window.innerHeight * 0.35, 18);
        if (typeof onUnwrap === 'function') onUnwrap();
      }, 520);
    });

    if (rewrapBtn) {
      rewrapBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'instant' });
        curtain.classList.remove('is-unwrapped', 'is-untying');
        document.body.classList.add('is-wrapped');
      });
    }
  }

  function initScrollReveals() {
    const targets = document.querySelectorAll('.reveal');
    if (!targets.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      targets.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    const observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    targets.forEach(function (el) { observer.observe(el); });
  }

  function initFlipCards() {
    const grid = document.getElementById('flip-grid');
    const flipAllBtn = document.getElementById('flip-all-btn');
    const resetBtn = document.getElementById('flip-reset-btn');
    if (!grid) return;

    grid.innerHTML = SITE_CONTENT.flipCards.map(function (card) {
      return (
        '<div class="flip-card" role="button" tabindex="0" aria-pressed="false" aria-label="' + card.frontTitle + ' — tap to flip">' +
          '<div class="flip-card-inner">' +
            '<div class="flip-face flip-front">' +
              '<span class="micro-label flip-number tabular">' + card.number + '</span>' +
              '<h3 class="headline-md">' + card.frontTitle + '</h3>' +
              '<div class="flip-hint-row">' +
                '<span class="micro-label">' + card.frontHint + '</span>' +
                '<span aria-hidden="true">↻</span>' +
              '</div>' +
            '</div>' +
            '<div class="flip-face flip-back">' +
              '<span class="micro-label text-rose">' + card.tag + '</span>' +
              '<p class="flip-note">' + card.backNote + '</p>' +
              '<span class="micro-label text-muted">Tap to turn back</span>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    const cards = Array.from(grid.querySelectorAll('.flip-card'));
    function toggleCard(card) {
      const flipped = card.classList.toggle('is-flipped');
      card.setAttribute('aria-pressed', String(flipped));
    }

    cards.forEach(function (card) {
      card.addEventListener('click', function () { toggleCard(card); });
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleCard(card);
        }
      });
    });

    if (flipAllBtn) {
      flipAllBtn.addEventListener('click', function () {
        cards.forEach(function (c) {
          c.classList.add('is-flipped');
          c.setAttribute('aria-pressed', 'true');
        });
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        cards.forEach(function (c) {
          c.classList.remove('is-flipped');
          c.setAttribute('aria-pressed', 'false');
        });
      });
    }
  }

  function initHiddenLetters() {
    const grid = document.getElementById('envelopes-grid');
    const backdrop = document.getElementById('letter-modal-backdrop');
    const closeBtn = document.getElementById('letter-modal-close');
    const modalLabel = document.getElementById('modal-letter-label');
    const modalSalutation = document.getElementById('modal-letter-salutation');
    const modalBody = document.getElementById('modal-letter-body');
    const modalSignoff = document.getElementById('modal-letter-signoff');
    if (!grid || !backdrop) return;

    grid.innerHTML = SITE_CONTENT.hiddenLetters.map(function (letter) {
      return (
        '<button type="button" class="envelope-card" data-letter-id="' + letter.id + '">' +
          '<span class="wax-seal">' + letter.stamp + '</span>' +
          '<span class="micro-label text-rose">' + letter.label + '</span>' +
          '<h3 class="title-md" style="margin-top: 0.45rem;">' + letter.title + '</h3>' +
          '<span class="micro-label envelope-status">Tap to break seal</span>' +
        '</button>'
      );
    }).join('');

    function openLetter(letter, btn) {
      btn.classList.add('is-opened');
      const status = btn.querySelector('.envelope-status');
      if (status) status.textContent = 'Opened ✓';
      modalLabel.textContent = letter.label;
      modalSalutation.textContent = letter.salutation;
      modalBody.textContent = letter.body;
      modalSignoff.textContent = letter.signoff;
      backdrop.classList.add('is-open');
      backdrop.setAttribute('aria-hidden', 'false');
    }

    function closeModal() {
      backdrop.classList.remove('is-open');
      backdrop.setAttribute('aria-hidden', 'true');
    }

    grid.querySelectorAll('.envelope-card').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        const id = btn.getAttribute('data-letter-id');
        const letter = SITE_CONTENT.hiddenLetters.find(function (item) { return item.id === id; });
        if (letter) {
          spawnBurst(e.clientX, e.clientY, 16);
          openLetter(letter, btn);
        }
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) closeModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && backdrop.classList.contains('is-open')) closeModal();
    });
  }

  function initSpinWheel() {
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
    const toRad = function (deg) { return ((deg - 90) * Math.PI) / 180; };

    svg.innerHTML = options.map(function (opt, i) {
      const startAngle = i * sliceAngle;
      const endAngle = startAngle + sliceAngle;
      const x1 = cx + r * Math.cos(toRad(startAngle));
      const y1 = cy + r * Math.sin(toRad(startAngle));
      const x2 = cx + r * Math.cos(toRad(endAngle));
      const y2 = cy + r * Math.sin(toRad(endAngle));
      const midAngle = startAngle + sliceAngle / 2;
      const tx = cx + r * 0.62 * Math.cos(toRad(midAngle));
      const ty = cy + r * 0.62 * Math.sin(toRad(midAngle));

      return (
        '<path d="M ' + cx + ' ' + cy + ' L ' + x1 + ' ' + y1 + ' A ' + r + ' ' + r + ' 0 0 1 ' + x2 + ' ' + y2 + ' Z" ' +
          'fill="' + opt.color + '" stroke="rgba(36,28,25,0.12)" stroke-width="1.2" />' +
        '<text x="' + tx + '" y="' + ty + '" fill="#241C19" font-family="Inter, sans-serif" font-size="11" font-weight="500" ' +
          'text-anchor="middle" dominant-baseline="middle" transform="rotate(' + (midAngle - 90) + ', ' + tx + ', ' + ty + ')">' +
          opt.label +
        '</text>'
      );
    }).join('');

    let currentRotation = 0;
    let spinning = false;

    function spin() {
      if (spinning) return;
      spinning = true;
      centerBtn.disabled = true;
      if (altBtn) altBtn.disabled = true;

      const winningIndex = Math.floor(Math.random() * count);
      const sliceCenter = winningIndex * sliceAngle + sliceAngle / 2;
      const extraSpins = 5 * 360;
      const normalizedCurrent = currentRotation % 360;
      const targetMod = (360 - sliceCenter) % 360;
      const delta = extraSpins + ((targetMod - normalizedCurrent + 360) % 360);

      currentRotation += delta;
      svg.style.transform = 'rotate(' + currentRotation + 'deg)';

      window.setTimeout(function () {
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
    }

    centerBtn.addEventListener('click', spin);
    if (altBtn) altBtn.addEventListener('click', spin);
  }

  function initCamera() {
    const camera = document.querySelector('.instant-camera');
    const shutter = camera.querySelector('#shutter');
    const image = camera.querySelector('img');
    const note = camera.querySelector('figcaption');
    const counter = camera.querySelector('#film-count');
    const memories = [
      'All those lights, and I only saw you.',
      'That smile. There goes my heart again.',
      'My favorite place is next to you.',
      'I still get butterflies.',
      'We almost managed a serious photo.',
      'One more night I’d live twice.',
      'Just us. Just right.',
      'The little moments I keep replaying.',
      'I wish I could step back into this one.',
      'A tiny piece of forever.',
      'My favorite laugh in the world.',
      'You make the ordinary glow.',
      'Let’s grow old taking silly pictures.',
      'My golden hour, any time of day.',
      'Same team, always.',
      'More of this, every birthday. ♡',
    ];
    let index = 0;
    shutter.addEventListener('click', async () => {
      if (shutter.disabled) return;
      shutter.disabled = true;
      const photo = ALL_PHOTOS[index];
      image.src = photoUrl(photo.file);
      image.alt = photo.label;
      try {
        await image.decode();
      } catch {
        if (!image.naturalWidth) {
          counter.textContent = 'Try again';
          shutter.disabled = false;
          return;
        }
      }
      note.textContent = memories[index];
      counter.textContent = String(index + 1).padStart(2, '0') + ' / ' + ALL_PHOTOS.length;
      index = (index + 1) % ALL_PHOTOS.length;
      camera.classList.add('has-print', 'printing');
      if (!reduced.matches) camera.scrollIntoView({ block: 'start', behavior: 'smooth' });
      await Promise.all(camera.getAnimations({ subtree: true }).map(a => a.finished.catch(() => {})));
      camera.classList.remove('printing');
      shutter.disabled = false;
      shutter.setAttribute('aria-label', 'Print another memory');
    });
  }

  function createFinale(flight) {
    const sky = document.querySelector('.finale');
    const canvas = sky.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    const message = sky.querySelector('.heart-note');
    const skip = sky.querySelector('button');
    const main = document.querySelector('main');
    const garden = document.querySelector('.garden');
    let frame, start, from, width, height;
    const sparks = Array.from({ length: 270 }, (_, i) => {
      const angle = i * Math.PI * 2 / 270;
      return {
        // Parametric heart, sampled once so the points stay stable between frames.
        x: 16 * Math.sin(angle) ** 3,
        y: -13 * Math.cos(angle) + 5 * Math.cos(2 * angle) + 2 * Math.cos(3 * angle) + Math.cos(4 * angle),
        dx: Math.random() - .5, dy: Math.random() - .5, size: .7 + Math.random() * 1.6,
      };
    });
    const bursts = [
      [.65,.23,.32,'#ffabb8'], [1.05,.74,.28,'#ffe09b'], [1.55,.49,.19,'#94e5ef'],
      [2.05,.14,.55,'#ffde8d'], [2.4,.88,.49,'#e5b9ff'], [3.3,.76,.18,'#ffb18e'],
      [4.1,.19,.21,'#ffc5ae'], [4.6,.83,.65,'#99dbe6'],
    ];
    function paint(t) {
      if (width !== innerWidth || height !== innerHeight) {
        width = innerWidth;
        height = innerHeight;
        const ratio = Math.min(devicePixelRatio, 2);
        canvas.width = width * ratio;
        canvas.height = height * ratio;
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      }
      ctx.clearRect(0, 0, width, height);
      const unit = Math.min(width, height);
      ctx.globalCompositeOperation = 'lighter';
      for (const [when, x, y, color] of bursts) {
        const age = t - when;
        if (age < -.42 || age > 1.48) continue;
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.lineCap = "round";
        ctx.beginPath();
        if (age < 0) {
          ctx.globalAlpha = .9;
          const top = height * (y + (1 - y) * (age / .42) ** 2);
          ctx.moveTo(x * width, top);
          ctx.lineTo(x * width, top + 22);
        } else {
          const glow = ctx.createRadialGradient(width * x, height * y, 0, width * x, height * y, unit * .32);
          glow.addColorStop(0, color);
          glow.addColorStop(1, 'transparent');
          ctx.globalAlpha = .28 * Math.exp(-age * 3);
          ctx.fillStyle = glow;
          ctx.fillRect(0, 0, width, height);
          ctx.globalAlpha = 1 - age / 1.5;
          for (let i = 0; i < 84; i++) {
            const angle = i * 2.4;
            const speed = unit * (.08 + .16 * Math.abs(Math.sin(i * 17)));
            for (const a of [age, Math.max(0, age - .12)]) {
              const r = speed * (1 - Math.exp(-2.6 * a));
              const px = x * width + Math.cos(angle) * r;
              const py = y * height + Math.sin(angle) * r + unit * .09 * a * a;
              if (a === age) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
          }
        }
        ctx.stroke();
      }
      if (t < 1.45) return;
      const scale = unit * .022 * (1 + .025 * Math.sin(5 * t));
      for (const s of sparks) {
        const progress = clamp((t - 1.45 - s.size * .2) / 1.55);
        const drift = (1 - progress) ** 3;
        const x = width * .5 + s.x * scale + s.dx * width * drift;
        const y = height * .46 + s.y * scale + s.dy * height * drift;
        ctx.globalAlpha = clamp(progress * 5) * (.78 + .22 * Math.sin(6 * t + s.y));
        ctx.fillStyle = '#ffe08c';
        ctx.fillRect(x, y, s.size, s.size);
        ctx.globalAlpha *= .12;
        ctx.fillRect(x - 2, y - 2, s.size + 4, s.size + 4);
      }
    }
    const end = () => document.documentElement.scrollHeight - innerHeight;
    function finish() {
      cancelAnimationFrame(frame);
      sky.hidden = true;
      flight.wish(null);
      main.inert = false;
      document.body.classList.remove('celebrating');
      window.scrollTo({ top: end(), behavior: 'instant' });
      garden.focus({ preventScroll: true });
    }
    function animate(now) {
      const t = (now - start) / 1000;
      if (t >= 7 || reduced.matches) return finish();
      sky.style.opacity = Math.min(clamp(t / 1.15), clamp((7 - t) / 1.65));
      message.style.opacity = clamp((t - 3) / .75) * clamp((5.6 - t) / .5);
      paint(t);
      flight.wish(t);
      if (t >= 4.8) {
        const p = clamp((t - 4.8) / 2.1);
        window.scrollTo({ top: from + (end() - from) * p * p * (3 - 2 * p), behavior: 'instant' });
      }
      frame = requestAnimationFrame(animate);
    }
    skip.addEventListener('click', finish);
    sky.addEventListener('keydown', e => {
      if (e.key === 'Escape') finish();
      if (e.key === 'Tab') e.preventDefault();
    });
    return () => {
      if (reduced.matches || !ctx) return finish();
      from = scrollY;
      start = performance.now();
      main.inert = true;
      document.body.classList.add('celebrating');
      sky.style.opacity = 0;
      sky.hidden = false;
      skip.focus({ preventScroll: true });
      frame = requestAnimationFrame(animate);
    };
  }

  function initCakeCandles(flight) {
    const candles = Array.from(document.querySelectorAll('.candle'));
    const blowAllBtn = document.getElementById('blow-all-btn');
    const relightBtn = document.getElementById('relight-btn');
    const statusEl = document.getElementById('cake-status');
    if (!candles.length || !statusEl) return;

    const celebrate = createFinale(flight);
    let timers = [];
    function extinguish(candle) {
      if (candle.classList.contains('is-out')) return;
      candle.classList.add('is-out');
      candle.setAttribute('aria-pressed', 'true');
      const remaining = candles.filter(c => !c.classList.contains('is-out')).length;
      statusEl.textContent = remaining
        ? remaining + ' candle' + (remaining === 1 ? '' : 's') + ' left — keep tapping!'
        : SITE_CONTENT.cake.blessingAfter;
      if (!remaining) {
        blowAllBtn.disabled = true;
        celebrate();
      }
    }
    candles.forEach(candle => candle.addEventListener('click', () => extinguish(candle)));
    blowAllBtn.addEventListener('click', () => {
      blowAllBtn.disabled = true;
      timers = candles.map((c, i) => setTimeout(() => extinguish(c), i * 140));
    });
    function relight() {
      timers.forEach(clearTimeout);
      candles.forEach(c => {
        c.classList.remove('is-out');
        c.setAttribute('aria-pressed', 'false');
      });
      blowAllBtn.disabled = false;
      statusEl.textContent = SITE_CONTENT.cake.blessingBefore;
    }
    relightBtn.addEventListener('click', relight);
    document.getElementById('rewrap-btn').addEventListener('click', relight);
  }

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = n => Math.max(0, Math.min(1, n));

  function plantGarden() {
    const colors = ['#f6ad9c', '#d891a7', '#ffce79', '#b9a4de', '#fff0d3', '#ef786e'];
    const flowers = document.querySelector('.flowers');
    flowers.innerHTML = Array.from({ length: 21 }, (_, i) => {
      const petals = i % 3 === 0 ? 8 : 13;
      const lean = 17 * Math.sin(i * 4);
      const height = 64 + 33 * Math.sin(i * 1.3) ** 2;
      return `<svg class="flower" viewBox="-50 -40 100 180"
          style="left:${i * 5}%;height:${height}%;color:${colors[i % colors.length]}">
        <path d="M0 145 Q${-lean} 70 ${lean} 0" fill="none" stroke="#93a77d" stroke-width="2"/>
        <path fill="#728963" d="M0 104 Q-32 96 -35 57 Q-3 74 0 104 M0 83 Q3 50 34 42 Q30 71 0 83"/>
        <g transform="translate(${lean} 0) rotate(${i * 19})">
          <g class="blossom">
            ${Array.from({ length: petals }, (_, j) => `
              <g transform="rotate(${j * 360 / petals})">
                <ellipse cy="-19" rx="${petals === 8 ? 10 : 6}" ry="17" fill="currentColor" opacity=".94"/>
                <path d="M0 -8 L-1 -28 L2 -10" fill="#963f52" opacity=".27"/>
              </g>`).join('')}
            <circle r="10" fill="#a45b38"/><circle r="7" fill="#ffcf68"/>
            <circle r="5" fill="none" stroke="#a45b38" stroke-width="2" stroke-dasharray="1 3"/>
          </g>
        </g>
      </svg>`;
    }).join('');
  }

  function createFlight(chapters, garden) {
    const butterfly = document.querySelector('.traveller');
    const flowers = garden.querySelector('.flowers');
    const target = flowers.children[14];
    // Normalized resting points, alternating margins to leave the text readable.
    const stops = [
      [.79, .24], [.12, .27], [.87, .28], [.09, .37], [.91, .32],
      [.09, .27], [.89, .28], [.09, .22], [.86, .31],
    ];
    let route, landing;
    function layout(positions, end, travel) {
      const h = innerHeight, w = innerWidth;
      route = [];
      function add(y, x, v) {
        route.push({ y, x: Math.max(28, Math.min(w - 28, x * w)), v: v * h });
      }
      chapters.forEach((section, i) => {
        const y = positions.get(section);
        const [x, v] = stops[i];
        const next = positions.get(chapters[i + 1]) ?? end;
        // Short chapters need an earlier stop when both sections fit on screen.
        const start = i ? y - Math.min(.09 * h, (next - y) * .08) : 0;
        add(start, x, v);
        if (section.id === 'story-motion' && travel) {
          add(y + travel * .43, .91, .38);
          add(y + travel * .83, .12, .26);
        } else if (next - y > h * 1.55) {
          add(y + (next - y) * .47, x, .69);
        }
      });
      // SVG viewBox spans -40..140 vertically. Aim at the upper petals of the
      // actual flower, using its unscaled layout so early growth doesn't move the goal.
      const unit = target.clientHeight / 180;
      const lean = 17 * Math.sin(14 * 4);
      landing = {
        y: end,
        x: flowers.getBoundingClientRect().left + flowers.clientWidth * .7 + lean * unit,
        v: flowers.getBoundingClientRect().top + scrollY + flowers.clientHeight * 1.01 - target.clientHeight + 21 * unit - end - butterfly.offsetHeight * .24,
      };
      while (route.length && route.at(-1).y >= end - 10) route.pop();
      route.push(landing);
    }
    // During the wish the butterfly follows the fireworks clock, even if the
    // page was already at the bottom when the last candle went out.
    let wishStart = null;
    function wish(t) {
      if (t === null) {
        wishStart = null;
        move(landing.y);
        return;
      }
      if (!wishStart) {
        const rect = butterfly.getBoundingClientRect();
        wishStart = { x: rect.left + rect.width / 2, v: rect.top + rect.height / 2 };
      }
      const p = clamp(t / 2.3);
      const q = clamp((t - 4.6) / 2.35);
      const rise = p * p * (3 - 2 * p);
      const fall = q * q * (3 - 2 * q);
      const perchX = .86 * innerWidth;
      const perchY = .21 * innerHeight;
      const x = wishStart.x + (perchX - wishStart.x) * rise + (landing.x - perchX) * fall
        - .18 * innerWidth * Math.sin(Math.PI * fall);
      const v = wishStart.v + (perchY - wishStart.v) * rise + (landing.v - perchY) * fall
        - .07 * innerHeight * Math.sin(2 * Math.PI * rise);
      place(x, v, -18 + 43 * Math.sin(Math.PI * rise) - 32 * Math.sin(2 * Math.PI * fall),
        (p < 1 || q > 0) && q < 1, q === 1);
    }
    function move(y) {
      if (wishStart) return;
      const i = Math.max(0, route.findLastIndex(point => point.y <= y));
      const a = route[i], b = route[i + 1] || a;
      const t = clamp((y - a.y) / Math.max(1, b.y - a.y));
      // Hold through the opening of a chapter, then ease into a looping arc.
      const u = clamp((t - .22) / (b === landing ? .78 : .67));
      const p = u * u * (3 - 2 * u);
      const arc = Math.sin(Math.PI * p);
      const sameSide = Math.abs(a.x - b.x) < innerWidth * .25;
      const bend = sameSide ? (a.x < innerWidth / 2 ? .23 : -.23) : .06 * Math.cos(2 * Math.PI * p);
      const x = a.x + (b.x - a.x) * p + innerWidth * bend * arc;
      const v = a.v + (b.v - a.v) * p + innerHeight * arc * (.23 + .1 * Math.sin(2 * Math.PI * p));
      const angle = a === landing ? -18 : (b.x > a.x ? 1 : -1) * 44 * arc - 18;
      place(x, v, angle, arc > .025, a === landing || (b === landing && p > .995));
    }
    function place(x, v, angle, flying, landed) {
      butterfly.style.transform = `translate3d(${x}px,${v}px,0) translate(-50%,-50%) rotate(${angle}deg)`;
      butterfly.classList.toggle('flying', flying);
      butterfly.classList.toggle('landed', landed);
    }
    return { layout, move, wish };
  }

  function decorateGift() {
    // Each piece of twine extends half a grid gap beyond its print.
    const knot = `<svg aria-hidden="true" class="knot" viewBox="-40 -22 80 48" fill="none"
      stroke="#a74c55" stroke-width="3.5" stroke-linecap="round">
      <path d="M0 1C-40 -42 -44 12 0 1C40 -42 44 12 0 1M0 0Q-4 17 -17 21M0 0Q11 6 14 22"/>
      <path stroke="#eea598" stroke-width="1" d="M0 0C-40 -43 -44 11 0 0C40 -43 44 11 0 0"/>
      <rect x="-5" y="-5" width="10" height="10" rx="4" fill="#dc827c"/>
    </svg>`;
    const viewer = document.querySelector('.print-viewer');
    const enlarged = viewer.querySelector('img');
    viewer.insertAdjacentHTML('afterbegin', knot);
    viewer.addEventListener('click', event => {
      if (event.target === viewer || event.target.closest('button')) viewer.close();
    });
    document.querySelectorAll('.film-frame, .memory-card, .taped-photo').forEach(print => {
      print.insertAdjacentHTML('afterbegin', knot);
      const photo = print.querySelector('img');
      const open = document.createElement('button');
      open.type = 'button';
      open.className = 'open-print';
      open.setAttribute('aria-label', 'Enlarge ' + photo.alt);
      open.setAttribute('aria-haspopup', 'dialog');
      // The reel repeats for its continuous loop. Keep duplicate controls out of the tab order.
      if (print.matches('.film-frame:nth-child(n+17)')) open.tabIndex = -1;
      open.addEventListener('click', () => {
        enlarged.src = photo.src;
        enlarged.alt = photo.alt;
        viewer.querySelector('p').textContent = print.dataset.caption ||
          print.querySelector('.memory-caption span:last-child')?.textContent ||
          print.closest('article').querySelector('h3').textContent;
        viewer.showModal();
      });
      print.append(open);
    });
    const track = document.querySelector('.filmstrip-track');
    track.addEventListener('pointerdown', () => track.classList.add('held'));
    const release = () => track.classList.remove('held');
    window.addEventListener('pointerup', release);
    window.addEventListener('pointercancel', release);

    const motifs = [
      'M8 23Q24 48 40 23M15 15v3M33 15v3M24 5v5M5 10l4 4M43 10l-4 4',
      'M4 15h10l4-6h12l4 6h10v24H4zM33 26a9 9 0 1 1-18 0 9 9 0 1 1 18 0M37 20h2',
      'M24 41C-14 14 12 -2 24 15C36 -2 62 14 24 41Z',
      'M5 32v-8l6-12h26l6 12v8H5M8 23h32M11 28h3M34 28h3M11 33v5M37 33v5',
      'M29 5C3 9 8 47 35 41L42 36C21 38 16 17 29 5ZM37 9v12M31 15h12',
      'M24 4l5 14 15 1-12 10 4 14-12-8-12 8 4-14L4 19l15-1Z',
    ];
    document.querySelectorAll('.flip-front').forEach((face, i) => {
      face.insertAdjacentHTML('afterbegin', `<svg class="charm" viewBox="0 0 48 48" aria-hidden="true">
        <path d="${motifs[i]}" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
      </svg>`);
    });
    document.querySelector('.bunting').innerHTML = Array.from({length: 15}, (_, i) =>
      `<i style="--drop:${Math.sin(i / 14 * Math.PI)}"></i>`).join('');
  }

  function initJourney() {
    plantGarden();
    const find = selector => document.querySelector(selector);
    const story = find('.story-runway');
    const scene = find('.chapter-story');
    const first = find('.story-bg-img');
    const photos = [first, ...[4, 0].map(i => {
      const photo = first.cloneNode();
      photo.src = photoUrl(ALL_PHOTOS[i].file);
      photo.alt = '';
      scene.insertBefore(photo, find('.story-scrim'));
      return photo;
    })];
    const tabs = [...document.querySelectorAll('.beat-dot')];
    const wrap = find('#beat-copy-wrap');
    let active = -1;
    function showBeat(index) {
      if (index === active) return;
      active = index;
      const beat = SITE_CONTENT.storyBeats[index];
      tabs.forEach((tab, i) => {
        tab.setAttribute('aria-selected', String(i === index));
        photos[i].classList.toggle('current', i === index);
      });
      find('#beat-index').textContent = beat.index;
      find('#beat-title').innerHTML = beat.titleLineOne + '<br><em class="italic-light">' + beat.titleEmphasis + '</em>';
      find('#beat-copy').textContent = beat.copy;
      if (!reduced.matches) wrap.animate([{ opacity: 0, translate: '0 12px' }, { opacity: 1, translate: '0 0' }], 380);
    }
    showBeat(0);
    tabs.forEach((tab, i) => tab.addEventListener('click', () => {
      const travel = story.offsetHeight - scene.offsetHeight;
      if (!travel) return showBeat(i);
      const top = story.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + travel * (i + 0.5) / tabs.length, behavior: 'smooth' });
    }));

    const chapters = [...document.querySelectorAll('[data-chapter]')];
    const indicator = find('#chapter-indicator');
    const line = find('.journey-line');
    const hero = find('#hero');
    const reel = find('#filmstrip');
    const garden = find('.garden');
    decorateGift();
    const flight = createFlight(chapters, garden);
    const items = [...document.querySelectorAll(
      '.scrapbook-page, .flip-card, .envelope-card, .wheel-wrap, .memory-card, .cake-illustration, .flower'
    )].map((el, i) => ({
      el, anchor: el.matches('.flower') ? garden : el,
      delay: el.matches('.flower') ? (i * 7 % 11) / 50 : (i % 3) * .035,
    }));

    // Measure only on layout changes. Animated children never determine scroll distance.
    let travel, maxScroll, positions, pending = false;
    let easedY = window.scrollY, previousTime = 0;
    function measure() {
      travel = story.offsetHeight - scene.offsetHeight;
      maxScroll = document.documentElement.scrollHeight - innerHeight;
      positions = new Map([...chapters, garden].map(el => [el, el.getBoundingClientRect().top + scrollY]));
      flight.layout(positions, maxScroll, travel);
      for (const item of items) {
        let top = 0;
        for (let node = item.anchor; node; node = node.offsetParent) top += node.offsetTop;
        item.top = top;
      }
      schedule();
    }
    function update(time) {
      pending = false;
      const y = window.scrollY, h = window.innerHeight;
      const chapter = chapters.filter(el => positions.get(el) <= y + h * .48).pop() || hero;
      if (indicator.textContent.trim() !== chapter.dataset.chapter) indicator.textContent = chapter.dataset.chapter;
      line.style.transform = 'scaleX(' + clamp(y / Math.max(1, maxScroll)) + ')';
      if (reduced.matches) return;
      // Ease wheel steps without intercepting touch, keyboard or anchor scrolling.
      const dt = Math.min(32, time - previousTime);
      previousTime = time;
      if (Math.abs(y - easedY) > h || Math.abs(y - easedY) < .5) easedY = y;
      else {
        easedY += (y - easedY) * (1 - Math.exp(-dt / 65));
        schedule();
      }
      flight.move(easedY);
      const progress = travel ? clamp((y - positions.get(story)) / travel) : 0;
      if (travel) showBeat(Math.min(2, Math.floor(progress * 3)));
      scene.style.setProperty('--story', progress);
      hero.style.setProperty('--exit', clamp(easedY / positions.get(reel)));
      reel.style.setProperty('--reel', clamp((easedY + h - positions.get(reel)) / (h + positions.get(chapters[2]) - positions.get(reel))));
      for (const item of items) {
        const distance = easedY + h - item.top;
        const p = item.anchor === garden
          ? clamp((distance / Math.min(h, maxScroll + h - item.top) - .32 - item.delay) / .44)
          : clamp((distance / h - item.delay) / .36);
        if (item.last === p) continue;
        item.last = p;
        item.el.style.setProperty('--enter', (1 - p) ** 2);
      }
    }
    function schedule() {
      if (!pending) {
        pending = true;
        requestAnimationFrame(update);
      }
    }
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', measure);
    reduced.addEventListener('change', measure);
    const observer = new ResizeObserver(measure);
    [...chapters, garden].forEach(el => observer.observe(el));
    observer.observe(document.body);
    measure();
    return flight;
  }

  function boot() {
    const sound = initSoundController();
    initFilmstrip();
    initMemoriesGallery();
    initClickFX();
    initGiftWrap(function () { sound.setSound(true); });
    initScrollReveals();
    initFlipCards();
    initHiddenLetters();
    initSpinWheel();
    initCamera();
    const flight = initJourney();
    initCakeCandles(flight);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();

