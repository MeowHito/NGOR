(() => {
  'use strict';

  // ==================== GENERATED ASSETS (ZERO EMOJIS!) ====================
  const STICKERS = [
    './assets/heart-pink.png',
    './assets/heart-red.png',
    './assets/sparkle-star.png',
    './assets/mini-rose.png',
  ];

  // Cute Thai apology messages — starting with the exact requested phrases!
  const APOLOGY_MESSAGES = [
    { text: 'หายงอนเถอะน้าา!', icon: './assets/heart-pink.png' },
    { text: 'ดีกันเถอะน้าา', icon: './assets/mini-rose.png' },
    { text: 'เค้าขอโทษษษ', icon: './assets/heart-red.png' },
    { text: 'เดี๋ยวเค้าจะกดให้ตลอดเลยยย', icon: './assets/sparkle-star.png' },
    { text: 'นะน้าาา คนดีของเค้า', icon: './assets/heart-pink.png' },
    { text: 'ง้อแล้วน้าา รับดอกไม้หน่อยจิ', icon: './assets/mini-rose.png' },
    { text: 'ไม่โกรธเค้าแล้วนะคนเก่ง', icon: './assets/heart-red.png' },
    { text: 'เค้าสำนึกผิดแล้วจริงๆ น้าา', icon: './assets/sparkle-star.png' },
    { text: 'เดี๋ยวพาไปกินของอร่อยเลยยย', icon: './assets/heart-pink.png' },
    { text: 'โอ๋ๆ น้าาา อย่าน้อยใจเลยนะ', icon: './assets/heart-red.png' },
    { text: 'น้อนแมวถือดอกไม้มาง้อแล้วนะ', icon: './assets/mini-rose.png' },
    { text: 'ใจอ่อนให้เค้าหน่อยน้าาา', icon: './assets/heart-pink.png' },
    { text: 'ยิ้มให้เค้าหน่อยจิ นะๆๆ', icon: './assets/sparkle-star.png' },
    { text: 'สัญญาว่าจะไม่ดื้ออีกแล้ววว', icon: './assets/heart-red.png' },
    { text: 'เค้าคิดถึงรอยยิ้มเธอน้าา', icon: './assets/heart-pink.png' },
    { text: 'กดปุ่มสีชมพูเถอะน้าา พลีสสส', icon: './assets/sparkle-star.png' },
    { text: 'จับปุ่มไม่ทันหรอก ดีกันดีกว่าเนอะ', icon: './assets/mini-rose.png' },
    { text: 'จะตามง้อจนกว่าจะหายงอนเลยย', icon: './assets/heart-red.png' },
    { text: 'เดี๋ยวกอดแน่นๆ ไถ่โทษเลยน้าา', icon: './assets/heart-pink.png' },
    { text: 'รักเธอนะ หายงอนนะคนน่ารัก', icon: './assets/heart-red.png' },
    { text: 'น้อนแมวตาแดงแล้วน้าา ดีกันเถอะ', icon: './assets/mini-rose.png' },
    { text: 'โอเค หายงอนก็ได้ จิ้มเลยๆ น้าา', icon: './assets/sparkle-star.png' },
  ];

  // ==================== DOM REFERENCES ====================
  const ambientLayer = document.getElementById('ambientLayer');
  const popLayer = document.getElementById('popLayer');
  const particleLayer = document.getElementById('particleLayer');

  const apologyView = document.getElementById('apologyView');
  const happyView = document.getElementById('happyView');

  const speechBubble = document.getElementById('speechBubble');
  const speechIcon = document.getElementById('speechIcon');
  const speechText = document.getElementById('speechText');

  const catStage = document.getElementById('catStage');
  const catRoseImg = document.getElementById('catRoseImg');
  const catPleadImg = document.getElementById('catPleadImg');

  const btnForgive = document.getElementById('btnForgive');
  const btnMad = document.getElementById('btnMad');
  const buttonRow = document.getElementById('buttonRow');

  const happyFrames = Array.from(document.querySelectorAll('.happy-frame'));
  const happyCatStage = document.getElementById('happyCatStage');
  const btnMoreHearts = document.getElementById('btnMoreHearts');
  const btnReplay = document.getElementById('btnReplay');

  // ==================== STATE ====================
  let dodgeCount = 0;
  let messageIndex = 0;
  let lastDodgeTime = 0;
  let isRunaway = false;
  let isForgiven = false;

  let gifIntervalId = null;
  let floatHeartsIntervalId = null;
  let currentHappyFrame = 0;

  // ==================== PRELOAD ALL FRAMES ====================
  function preloadImages() {
    const urls = [
      './assets/cat-rose.png',
      './assets/cat-pleading.png',
      './assets/cat-happy-1.png',
      './assets/cat-happy-2.png',
      './assets/cat-happy-3.png',
      './assets/cat-happy-4.png',
      ...STICKERS,
    ];
    urls.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }

  // ==================== AMBIENT PASTEL BACKGROUND ====================
  function initAmbientStickers() {
    ambientLayer.innerHTML = '';
    const spots = [
      { left: '8%', top: '12%', size: 32, src: STICKERS[0], dur: '11s', delay: '0s', dx: '10px', dy: '-16px' },
      { left: '86%', top: '14%', size: 28, src: STICKERS[2], dur: '13s', delay: '-3s', dx: '-12px', dy: '-14px' },
      { left: '12%', top: '76%', size: 30, src: STICKERS[3], dur: '14s', delay: '-5s', dx: '14px', dy: '-18px' },
      { left: '84%', top: '74%', size: 34, src: STICKERS[1], dur: '12s', delay: '-2s', dx: '-10px', dy: '-20px' },
      { left: '5%', top: '44%', size: 22, src: STICKERS[2], dur: '10s', delay: '-4s', dx: '8px', dy: '-12px' },
      { left: '91%', top: '46%', size: 24, src: STICKERS[0], dur: '15s', delay: '-7s', dx: '-14px', dy: '-16px' },
    ];

    spots.forEach((s) => {
      const img = document.createElement('img');
      img.className = 'ambient-item';
      img.src = s.src;
      img.alt = '';
      img.style.left = s.left;
      img.style.top = s.top;
      img.style.width = `${s.size}px`;
      img.style.height = `${s.size}px`;
      img.style.setProperty('--dur', s.dur);
      img.style.setProperty('--delay', s.delay);
      img.style.setProperty('--dx', s.dx);
      img.style.setProperty('--dy', s.dy);
      ambientLayer.appendChild(img);
    });
  }

  // ==================== SAFE VIEWPORT HELPERS ====================
  function getViewportSize() {
    if (window.visualViewport) {
      return {
        width: window.visualViewport.width,
        height: window.visualViewport.height,
      };
    }
    return {
      width: window.innerWidth,
      height: window.innerHeight,
    };
  }

  function rectsOverlap(a, b, pad = 14) {
    return !(
      a.right + pad < b.left ||
      a.left - pad > b.right ||
      a.bottom + pad < b.top ||
      a.top - pad > b.bottom
    );
  }

  function computeRunawayPosition(btnWidth, btnHeight, prevX, prevY) {
    const { width: vw, height: vh } = getViewportSize();
    const margin = 18;
    const minX = margin;
    const maxX = Math.max(minX, vw - btnWidth - margin);
    const minY = margin + 10;
    const maxY = Math.max(minY, vh - btnHeight - margin - 10);

    const forgiveRect = btnForgive.getBoundingClientRect();
    const catRect = catStage.getBoundingClientRect();
    // Inner face zone of the cat we prefer not to cover
    const catCore = {
      left: catRect.left + catRect.width * 0.16,
      right: catRect.right - catRect.width * 0.16,
      top: catRect.top + catRect.height * 0.12,
      bottom: catRect.bottom - catRect.height * 0.12,
    };

    let bestCandidate = null;
    let bestScore = -Infinity;

    for (let i = 0; i < 48; i++) {
      const x = minX + Math.random() * (maxX - minX);
      const y = minY + Math.random() * (maxY - minY);
      const cand = { left: x, top: y, right: x + btnWidth, bottom: y + btnHeight };

      if (rectsOverlap(cand, forgiveRect, 18)) continue;

      const distFromPrev = Math.hypot(x - prevX, y - prevY);
      const overlapsCat = rectsOverlap(cand, catCore, 8);

      let score = Math.min(distFromPrev, 260);
      if (distFromPrev < 95) score -= 220;
      if (overlapsCat) score -= 180;

      if (score > bestScore) {
        bestScore = score;
        bestCandidate = { x, y };
      }

      if (distFromPrev >= 125 && !overlapsCat) {
        return { x, y };
      }
    }

    return (
      bestCandidate || {
        x: Math.min(maxX, Math.max(minX, vw * 0.12)),
        y: Math.min(maxY, Math.max(minY, vh * 0.12)),
      }
    );
  }

  // ==================== POPPING APOLOGY MESSAGES ====================
  function showNextApologyMessage(originX, originY) {
    const item = APOLOGY_MESSAGES[messageIndex % APOLOGY_MESSAGES.length];
    messageIndex += 1;

    // 1. Update prominent speech bubble above the cat
    speechIcon.src = item.icon;
    speechText.textContent = item.text;
    speechBubble.classList.remove('is-popping');
    void speechBubble.offsetWidth; // restart keyframe cleanly
    speechBubble.classList.add('is-popping');

    // 2. Also pop a cute floating mini-bubble right where the runaway button jumped from!
    const { width: vw, height: vh } = getViewportSize();

    const el = document.createElement('div');
    el.className = 'floating-plea';

    const icon = document.createElement('img');
    icon.src = item.icon;
    icon.alt = '';

    const span = document.createElement('span');
    span.textContent = item.text;

    el.appendChild(icon);
    el.appendChild(span);
    popLayer.appendChild(el);

    // Dynamically measure pill width so long Thai messages never clip viewport edges
    const halfW = Math.ceil(el.offsetWidth / 2);
    const padX = Math.min(vw / 2 - 4, halfW + 14);
    const clampedX = Math.max(padX, Math.min(vw - padX, originX));
    const clampedY = Math.max(76, Math.min(vh - 76, originY));
    el.style.left = `${Math.round(clampedX)}px`;
    el.style.top = `${Math.round(clampedY)}px`;

    setTimeout(() => {
      el.remove();
    }, 1900);
  }

  // ==================== CAT PLEADING REACTION ====================
  function triggerCatPlead() {
    // Switch to adorable droopy-eared sparkling puppy-eye rose cat!
    catRoseImg.classList.remove('is-visible');
    catPleadImg.classList.add('is-visible');

    catStage.classList.remove('is-wiggling');
    void catStage.offsetWidth;
    catStage.classList.add('is-wiggling');
  }

  // ==================== RUNAWAY BUTTON LOGIC ====================
  function dodgeMadButton(event) {
    if (isForgiven) return;

    const now = performance.now();
    // Prevent double-firing between touchstart/pointerdown/click on mobile
    if (now - lastDodgeTime < 140) {
      if (event) event.preventDefault();
      return;
    }
    lastDodgeTime = now;

    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }

    const rect = btnMad.getBoundingClientRect();
    const originX = rect.left + rect.width / 2;
    const originY = rect.top + rect.height / 2;

    if (!isRunaway) {
      // Lock current exact pixel position before animating to new position
      btnMad.style.left = `${rect.left}px`;
      btnMad.style.top = `${rect.top}px`;
      btnMad.classList.add('is-runaway');
      document.body.appendChild(btnMad);
      // Force layout so first jump animates smoothly!
      void btnMad.offsetWidth;
      isRunaway = true;
    }

    const { x, y } = computeRunawayPosition(rect.width, rect.height, rect.left, rect.top);
    const tilt = (Math.random() > 0.5 ? 1 : -1) * (4 + Math.random() * 6);
    btnMad.style.setProperty('--dodge-rot', `${tilt.toFixed(1)}deg`);
    btnMad.classList.add('is-dodging');
    btnMad.style.left = `${Math.round(x)}px`;
    btnMad.style.top = `${Math.round(y)}px`;

    setTimeout(() => {
      btnMad.classList.remove('is-dodging');
    }, 280);

    dodgeCount += 1;

    // Gently make "โอเค หายงอนก็ได้!" a tiny bit more inviting (capped cleanly for mobile)
    const maxScale = getViewportSize().width < 400 ? 1.18 : 1.28;
    const nextScale = Math.min(maxScale, 1 + dodgeCount * 0.03);
    btnForgive.style.setProperty('--forgive-scale', nextScale.toFixed(3));

    // Pop apology message & adorable pleading cat reaction!
    showNextApologyMessage(originX, originY);
    triggerCatPlead();
  }

  // Desktop: hover/pointerenter immediately moves the button away
  btnMad.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse' || e.pointerType === 'pen') {
      dodgeMadButton(e);
    }
  });

  // Mobile + Fallback: tapping/clicking moves the button away immediately
  btnMad.addEventListener('pointerdown', (e) => {
    dodgeMadButton(e);
  });

  btnMad.addEventListener('click', (e) => {
    dodgeMadButton(e);
  });

  // Keep runaway button safely inside screen if window resizes or phone rotates
  window.addEventListener('resize', () => {
    if (!isRunaway || isForgiven) return;
    const rect = btnMad.getBoundingClientRect();
    const { width: vw, height: vh } = getViewportSize();
    const clampedX = Math.max(16, Math.min(vw - rect.width - 16, rect.left));
    const clampedY = Math.max(16, Math.min(vh - rect.height - 16, rect.top));
    btnMad.style.left = `${Math.round(clampedX)}px`;
    btnMad.style.top = `${Math.round(clampedY)}px`;
  });

  // ==================== CELEBRATION PARTICLES (PNG STICKERS ONLY) ====================
  function spawnBurst(cx, cy, count = 22) {
    for (let i = 0; i < count; i++) {
      const img = document.createElement('img');
      img.className = 'particle-img particle-burst';
      img.src = STICKERS[i % STICKERS.length];
      img.alt = '';

      const size = 22 + Math.random() * 24;
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const distance = 75 + Math.random() * 175;
      const tx = Math.cos(angle) * distance;
      const ty = Math.sin(angle) * distance - 35;
      const rot = (Math.random() - 0.5) * 64;
      const dur = 0.95 + Math.random() * 0.65;
      const sc = 0.8 + Math.random() * 0.5;

      img.style.left = `${cx}px`;
      img.style.top = `${cy}px`;
      img.style.width = `${size}px`;
      img.style.height = `${size}px`;
      img.style.setProperty('--tx', `${tx.toFixed(1)}px`);
      img.style.setProperty('--ty', `${ty.toFixed(1)}px`);
      img.style.setProperty('--rot', `${rot.toFixed(1)}deg`);
      img.style.setProperty('--dur', `${dur.toFixed(2)}s`);
      img.style.setProperty('--sc', sc.toFixed(2));

      particleLayer.appendChild(img);
      setTimeout(() => img.remove(), dur * 1000 + 80);
    }
  }

  function spawnRisingHeart() {
    const { width: vw } = getViewportSize();
    const img = document.createElement('img');
    img.className = 'particle-img particle-float';
    // Favor pink & red hearts with occasional sparkles
    const pool = [STICKERS[0], STICKERS[1], STICKERS[0], STICKERS[1], STICKERS[2]];
    img.src = pool[Math.floor(Math.random() * pool.length)];
    img.alt = '';

    const size = 24 + Math.random() * 24;
    const left = 6 + Math.random() * (vw - 44);
    const sway = (Math.random() - 0.5) * 90;
    const dur = 3.6 + Math.random() * 2.2;
    const r0 = (Math.random() - 0.5) * 28;
    const r1 = (Math.random() - 0.5) * 38;
    const sc = 0.85 + Math.random() * 0.45;

    img.style.left = `${left.toFixed(1)}px`;
    img.style.bottom = '-48px';
    img.style.width = `${size}px`;
    img.style.height = `${size}px`;
    img.style.setProperty('--sway', `${sway.toFixed(1)}px`);
    img.style.setProperty('--dur', `${dur.toFixed(2)}s`);
    img.style.setProperty('--r0', `${r0.toFixed(1)}deg`);
    img.style.setProperty('--r1', `${r1.toFixed(1)}deg`);
    img.style.setProperty('--sc', sc.toFixed(2));

    particleLayer.appendChild(img);
    setTimeout(() => img.remove(), dur * 1000 + 120);
  }

  // ==================== MULTI-FRAME GIF-LIKE HAPPY CAT ANIMATION ====================
  function startHappyGifAnimation() {
    stopHappyGifAnimation();
    currentHappyFrame = 0;

    const showFrame = (idx) => {
      happyFrames.forEach((img, i) => {
        img.classList.toggle('is-showing', i === idx);
      });
    };

    showFrame(0);
    // Smooth lively 4-frame loop (~180ms per frame -> ~5.5 fps cute kawaii GIF cadence)
    gifIntervalId = window.setInterval(() => {
      currentHappyFrame = (currentHappyFrame + 1) % happyFrames.length;
      showFrame(currentHappyFrame);
    }, 180);

    // Continuous gentle floating hearts celebration
    floatHeartsIntervalId = window.setInterval(() => {
      spawnRisingHeart();
    }, 340);
  }

  function stopHappyGifAnimation() {
    if (gifIntervalId !== null) {
      clearInterval(gifIntervalId);
      gifIntervalId = null;
    }
    if (floatHeartsIntervalId !== null) {
      clearInterval(floatHeartsIntervalId);
      floatHeartsIntervalId = null;
    }
  }

  // ==================== FORGIVE / REPLAY FLOW ====================
  function enterCelebration() {
    if (isForgiven) return;
    isForgiven = true;

    // Hide runaway button & clear floating pleas
    btnMad.style.display = 'none';
    popLayer.innerHTML = '';

    apologyView.hidden = true;
    happyView.hidden = false;

    startHappyGifAnimation();

    // Big cheerful burst of generated hearts & sparkles!
    const { width: vw, height: vh } = getViewportSize();
    spawnBurst(vw * 0.5, vh * 0.42, 26);
    setTimeout(() => spawnBurst(vw * 0.34, vh * 0.36, 14), 220);
    setTimeout(() => spawnBurst(vw * 0.66, vh * 0.36, 14), 380);
  }

  function resetToApology() {
    stopHappyGifAnimation();
    isForgiven = false;
    dodgeCount = 0;
    messageIndex = 0;
    lastDodgeTime = 0;

    // Put "ไม่หาย!" cleanly back into the button row
    btnMad.classList.remove('is-runaway', 'is-dodging');
    btnMad.style.left = '';
    btnMad.style.top = '';
    btnMad.style.display = '';
    buttonRow.appendChild(btnMad);
    isRunaway = false;

    // Reset forgive scale & cat expression & initial speech bubble
    btnForgive.style.setProperty('--forgive-scale', '1');
    catPleadImg.classList.remove('is-visible');
    catRoseImg.classList.add('is-visible');
    speechIcon.src = './assets/mini-rose.png';
    speechText.textContent = 'รับดอกไม้เค้าหน่อยน้าา';

    particleLayer.innerHTML = '';
    popLayer.innerHTML = '';

    happyView.hidden = true;
    apologyView.hidden = false;
  }

  btnForgive.addEventListener('click', enterCelebration);

  btnMoreHearts.addEventListener('click', () => {
    const rect = happyCatStage.getBoundingClientRect();
    spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 22);
  });

  // Clicking/tapping directly on the jumping happy cat also bursts hearts!
  happyCatStage.addEventListener('click', () => {
    const rect = happyCatStage.getBoundingClientRect();
    spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 18);
  });

  btnReplay.addEventListener('click', resetToApology);

  // ==================== BOOT ====================
  preloadImages();
  initAmbientStickers();
})();
