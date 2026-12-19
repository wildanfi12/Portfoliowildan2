/* ==========================================================================
   ANIMATED ANALOG FILM GRAIN + GRAIN-ERASER POINTER (#studio-bg-canvas)
   Inspired by Framer Noise BG (#1a1a1b Dark / #ffffff Light):
   - 16 fps pre-rendered 35mm film grain tiles (zero external GIFs)
   - Moving the mouse erases/clears the film grain around the cursor and along
     its fading wake via destination-out compositing, revealing the clean solid
     surface underneath before the grain naturally returns.
   ========================================================================== */
(function () {
  const canvas = document.getElementById('studio-bg-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reducedMotionQuery = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId = null;
  let isDark = document.documentElement.getAttribute('data-theme') === 'dark';

  const TILE_SIZE = 256;
  const TILE_COUNT = 4;
  const FRAME_INTERVAL = 62; // ~16 fps classic film grain cadence

  let darkPatterns = [];
  let lightPatterns = [];
  let frameIndex = 0;
  let lastFrameTime = 0;
  let offsetX = 0;
  let offsetY = 0;

  const pointer = {
    x: -9999,
    y: -9999,
    tx: -9999,
    ty: -9999,
    active: false,
    strength: 0
  };

  const wake = [];
  const MAX_WAKE = 18;
  const WAKE_LIFETIME = 750; // ms
  const pulses = [];

  function createGrainTile(forDarkMode) {
    const off = document.createElement('canvas');
    off.width = TILE_SIZE;
    off.height = TILE_SIZE;
    const octx = off.getContext('2d');
    const img = octx.createImageData(TILE_SIZE, TILE_SIZE);
    const data = img.data;

    for (let i = 0; i < data.length; i += 4) {
      const r = Math.random();
      if (forDarkMode) {
        if (r > 0.78) {
          const val = 145 + Math.floor(Math.random() * 65);
          data[i] = val;
          data[i + 1] = val;
          data[i + 2] = val;
          data[i + 3] = Math.floor(8 + Math.random() * 17);
        } else if (r < 0.22) {
          data[i] = 4;
          data[i + 1] = 4;
          data[i + 2] = 5;
          data[i + 3] = Math.floor(14 + Math.random() * 24);
        } else {
          data[i + 3] = 0;
        }
      } else {
        if (r > 0.72) {
          data[i] = 28;
          data[i + 1] = 26;
          data[i + 2] = 22;
          data[i + 3] = Math.floor(8 + Math.random() * 16);
        } else if (r < 0.14) {
          data[i] = 255;
          data[i + 1] = 253;
          data[i + 2] = 248;
          data[i + 3] = Math.floor(8 + Math.random() * 14);
        } else {
          data[i + 3] = 0;
        }
      }
    }

    octx.putImageData(img, 0, 0);
    return ctx.createPattern(off, 'repeat');
  }

  function buildPatterns() {
    darkPatterns = [];
    lightPatterns = [];
    for (let i = 0; i < TILE_COUNT; i++) {
      darkPatterns.push(createGrainTile(true));
      lightPatterns.push(createGrainTile(false));
    }
  }

  let resizeRafId = null;
  let cachedProjectModal = null;
  let cachedZoomModal = null;

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawScene(performance.now());
  }

  function scheduleResize() {
    if (resizeRafId) return;
    resizeRafId = requestAnimationFrame(() => {
      resizeRafId = null;
      resize();
    });
  }

  function isModalCovering() {
    if (!cachedProjectModal) cachedProjectModal = document.getElementById('project-modal');
    if (!cachedZoomModal) cachedZoomModal = document.getElementById('image-zoom-modal');
    return (cachedProjectModal && cachedProjectModal.classList.contains('active')) ||
           (cachedZoomModal && cachedZoomModal.classList.contains('active'));
  }

  function eraseGrainCircle(x, y, radius, alpha) {
    if (alpha <= 0.01 || radius <= 1) return;
    const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);
    grad.addColorStop(0, `rgba(0, 0, 0, ${alpha.toFixed(3)})`);
    grad.addColorStop(0.45, `rgba(0, 0, 0, ${alpha.toFixed(3)})`);
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawScene(now) {
    if (!width || !height) return;
    ctx.clearRect(0, 0, width, height);

    const patterns = isDark ? darkPatterns : lightPatterns;
    const pat = patterns[frameIndex % patterns.length];

    // 1. Film Grain Base Layer
    if (pat) {
      ctx.save();
      ctx.translate(-offsetX, -offsetY);
      ctx.fillStyle = pat;
      ctx.fillRect(offsetX, offsetY, width + TILE_SIZE, height + TILE_SIZE);
      ctx.restore();
    }

    // 2. Grain-Eraser Mask around cursor, fading wake, and click pulses
    const hasPointerMask = pointer.strength > 0.01 && pointer.x > -500;
    if (hasPointerMask || wake.length > 0 || pulses.length > 0) {
      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';

      // Fading wake trail
      for (let i = 0; i < wake.length; i++) {
        const w = wake[i];
        const age = Math.min(1, (now - w.t) / WAKE_LIFETIME);
        if (age >= 1) continue;
        const life = 1 - age;
        const idxFactor = (i + 1) / wake.length;
        const radius = 45 + 90 * life * idxFactor;
        const alpha = life * life * 0.92;
        eraseGrainCircle(w.x, w.y, radius, alpha);
      }

      // Active pointer core clear circle
      if (hasPointerMask) {
        eraseGrainCircle(pointer.x, pointer.y, 155, pointer.strength);
      }

      // Click clear-grain pulse
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        const elapsed = now - p.t;
        const dur = 650;
        if (elapsed >= dur) {
          pulses.splice(i, 1);
          continue;
        }
        const prog = elapsed / dur;
        const easeOut = 1 - Math.pow(1 - prog, 3);
        const radius = 90 + easeOut * 140; // 90px -> 230px
        const alpha = (1 - easeOut);
        eraseGrainCircle(p.x, p.y, radius, alpha);
      }

      ctx.restore();
    }
  }

  function tick(now) {
    rafId = requestAnimationFrame(tick);

    if (document.hidden || isModalCovering()) return;

    const targetStrength = pointer.active ? 1 : 0;
    pointer.strength += (targetStrength - pointer.strength) * 0.1;

    let moved = false;
    if (pointer.tx > -500) {
      const dx = pointer.tx - pointer.x;
      const dy = pointer.ty - pointer.y;
      pointer.x += dx * 0.24;
      pointer.y += dy * 0.24;
      if (Math.hypot(dx, dy) > 0.25) moved = true;
    }

    while (wake.length > 0 && now - wake[0].t > WAKE_LIFETIME) {
      wake.shift();
    }

    const grainDue = now - lastFrameTime >= FRAME_INTERVAL;
    if (grainDue) {
      lastFrameTime = now;
      frameIndex = (frameIndex + 1) % TILE_COUNT;
      offsetX = Math.floor(Math.random() * TILE_SIZE);
      offsetY = Math.floor(Math.random() * TILE_SIZE);
    }

    const strengthChanging = Math.abs(targetStrength - pointer.strength) > 0.005;
    if (grainDue || moved || wake.length > 0 || pulses.length > 0 || strengthChanging) {
      drawScene(now);
    }
  }

  function start() {
    if (reducedMotionQuery && reducedMotionQuery.matches) {
      drawScene(performance.now());
      return;
    }
    if (!rafId) {
      lastFrameTime = performance.now();
      rafId = requestAnimationFrame(tick);
    }
  }

  function stop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    pointer.tx = e.clientX;
    pointer.ty = e.clientY;
    if (pointer.x < -500) {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    }
    pointer.active = true;

    const now = performance.now();
    const last = wake[wake.length - 1];
    if (!last || Math.hypot(e.clientX - last.x, e.clientY - last.y) >= 14) {
      wake.push({ x: e.clientX, y: e.clientY, t: now });
      if (wake.length > MAX_WAKE) wake.shift();
    }
  }, { passive: true });

  window.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch') return;
    if (isModalCovering()) return;
    pulses.push({ x: e.clientX, y: e.clientY, t: performance.now() });
  }, { passive: true });

  window.addEventListener('pointerleave', () => {
    pointer.active = false;
  });

  document.addEventListener('mouseleave', () => {
    pointer.active = false;
  });

  window.addEventListener('blur', () => {
    pointer.active = false;
  });

  window.addEventListener('resize', scheduleResize, { passive: true });

  const themeObserver = new MutationObserver(() => {
    const nextDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (nextDark !== isDark) {
      isDark = nextDark;
      drawScene(performance.now());
    }
  });
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme']
  });

  if (reducedMotionQuery && typeof reducedMotionQuery.addEventListener === 'function') {
    reducedMotionQuery.addEventListener('change', () => {
      if (reducedMotionQuery.matches) {
        stop();
        wake.length = 0;
        pulses.length = 0;
        drawScene(performance.now());
      } else {
        start();
      }
    });
  }

  buildPatterns();
  resize();
  start();
})();
