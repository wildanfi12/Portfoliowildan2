/* ==========================================================================
   INTERACTIVE STUDIO BACKGROUND (#studio-bg-canvas)
   Pointer-reactive viewfinder registration marks, warm copper spotlight,
   and click focus ripples — tuned for both Dark (#0b0b0e) & Light (#ffffff)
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
  let points = [];
  let ripples = [];
  let rafId = null;
  let isDark = document.documentElement.getAttribute('data-theme') === 'dark';

  const pointer = {
    x: -9999,
    y: -9999,
    tx: -9999,
    ty: -9999,
    active: false,
    strength: 0
  };

  function getPalette() {
    if (isDark) {
      return {
        baseMark: 'rgba(255, 255, 255, 0.065)',
        activeMark: [224, 146, 92],     // #e0925c warm copper
        lineColor: [224, 146, 92],
        spotInner: 'rgba(207, 128, 71, 0.11)',
        spotMid: 'rgba(207, 128, 71, 0.035)',
        rippleColor: [224, 146, 92]
      };
    }
    return {
      baseMark: 'rgba(20, 20, 19, 0.065)',
      activeMark: [158, 79, 32],        // #9e4f20 deep copper
      lineColor: [158, 79, 32],
      spotInner: 'rgba(177, 95, 44, 0.075)',
      spotMid: 'rgba(177, 95, 44, 0.022)',
      rippleColor: [158, 79, 32]
    };
  }

  function buildGrid() {
    points = [];
    const spacing = width < 640 ? 64 : 56;
    const cols = Math.ceil(width / spacing) + 2;
    const rows = Math.ceil(height / spacing) + 2;
    const offsetX = (width - (cols - 1) * spacing) / 2;
    const offsetY = (height - (rows - 1) * spacing) / 2;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const bx = offsetX + c * spacing;
        const by = offsetY + r * spacing;
        points.push({
          bx,
          by,
          isCross: (r + c) % 2 === 0
        });
      }
    }
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildGrid();
    if (reducedMotionQuery && reducedMotionQuery.matches) {
      drawStatic();
    }
  }

  function drawStatic() {
    ctx.clearRect(0, 0, width, height);
    const pal = getPalette();
    ctx.strokeStyle = pal.baseMark;
    ctx.fillStyle = pal.baseMark;
    ctx.lineWidth = 1;

    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      if (p.isCross) {
        ctx.beginPath();
        ctx.moveTo(p.bx - 2.5, p.by);
        ctx.lineTo(p.bx + 2.5, p.by);
        ctx.moveTo(p.bx, p.by - 2.5);
        ctx.lineTo(p.bx, p.by + 2.5);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(p.bx, p.by, 1, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  function isModalCovering() {
    const pm = document.getElementById('project-modal');
    const zm = document.getElementById('image-zoom-modal');
    return (pm && pm.classList.contains('active')) || (zm && zm.classList.contains('active'));
  }

  function renderFrame() {
    rafId = null;

    if (document.hidden || isModalCovering()) {
      return;
    }

    const pal = getPalette();
    const scrollShift = ((window.scrollY || 0) * 0.18) % (width < 640 ? 64 : 56);

    // Smooth pointer tracking
    const targetStrength = pointer.active ? 1 : 0;
    pointer.strength += (targetStrength - pointer.strength) * 0.08;
    if (pointer.active) {
      pointer.x += (pointer.tx - pointer.x) * 0.14;
      pointer.y += (pointer.ty - pointer.y) * 0.14;
    }

    ctx.clearRect(0, 0, width, height);

    // 1. Soft studio spotlight following pointer
    if (pointer.strength > 0.01 && pointer.x > -500) {
      const spotRadius = width < 640 ? 210 : 300;
      const grad = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, spotRadius);
      grad.addColorStop(0, pal.spotInner);
      grad.addColorStop(0.5, pal.spotMid);
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.globalAlpha = pointer.strength;
      ctx.fillRect(
        Math.max(0, pointer.x - spotRadius),
        Math.max(0, pointer.y - spotRadius),
        spotRadius * 2,
        spotRadius * 2
      );
      ctx.globalAlpha = 1;
    }

    const influenceRadius = width < 640 ? 150 : 210;
    const vectorRadius = width < 640 ? 90 : 125;
    const activeNodes = [];

    // 2. Registration crosshairs & micro-dots reacting to pointer + scroll
    ctx.lineWidth = 1;
    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      const py = p.by - scrollShift;
      if (py < -20 || py > height + 20) continue;

      let proximity = 0;
      let angle = 0;
      let pullX = 0;
      let pullY = 0;

      if (pointer.strength > 0.02 && pointer.x > -500) {
        const dx = pointer.x - p.bx;
        const dy = pointer.y - py;
        const dist = Math.hypot(dx, dy);
        if (dist < influenceRadius) {
          proximity = (1 - dist / influenceRadius) * pointer.strength;
          angle = Math.atan2(dy, dx);
          const pull = Math.sin(proximity * Math.PI) * 5;
          pullX = (dx / (dist || 1)) * pull;
          pullY = (dy / (dist || 1)) * pull;

          if (dist < vectorRadius) {
            activeNodes.push({
              x: p.bx + pullX,
              y: py + pullY,
              prox: (1 - dist / vectorRadius) * pointer.strength
            });
          }
        }
      }

      const drawX = p.bx + pullX;
      const drawY = py + pullY;

      if (proximity > 0.03) {
        const [r, g, b] = pal.activeMark;
        const alpha = (isDark ? 0.14 : 0.12) + proximity * (isDark ? 0.42 : 0.34);
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;

        if (p.isCross) {
          const arm = 2.8 + proximity * 3.2;
          const cos = Math.cos(angle * 0.35);
          const sin = Math.sin(angle * 0.35);
          ctx.beginPath();
          ctx.moveTo(drawX - arm * cos, drawY - arm * sin);
          ctx.lineTo(drawX + arm * cos, drawY + arm * sin);
          ctx.moveTo(drawX + arm * sin, drawY - arm * cos);
          ctx.lineTo(drawX - arm * sin, drawY + arm * cos);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(drawX, drawY, 1.1 + proximity * 1.4, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        ctx.strokeStyle = pal.baseMark;
        ctx.fillStyle = pal.baseMark;
        if (p.isCross) {
          ctx.beginPath();
          ctx.moveTo(drawX - 2.5, drawY);
          ctx.lineTo(drawX + 2.5, drawY);
          ctx.moveTo(drawX, drawY - 2.5);
          ctx.lineTo(drawX, drawY + 2.5);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(drawX, drawY, 1, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    // 3. Delicate studio vector hairlines linking cursor to inner aperture nodes
    if (activeNodes.length > 0 && pointer.strength > 0.05) {
      const [lr, lg, lb] = pal.lineColor;
      ctx.lineWidth = 0.85;
      for (let i = 0; i < activeNodes.length; i++) {
        const node = activeNodes[i];
        const lineAlpha = node.prox * (isDark ? 0.24 : 0.18);
        ctx.strokeStyle = `rgba(${lr}, ${lg}, ${lb}, ${lineAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(pointer.x, pointer.y);
        ctx.lineTo(node.x, node.y);
        ctx.stroke();
      }
    }

    // 4. Click / Tap viewfinder focus ripples
    if (ripples.length > 0) {
      const [rr, rg, rb] = pal.rippleColor;
      const now = performance.now();
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rip = ripples[i];
        const progress = (now - rip.start) / rip.duration;
        if (progress >= 1) {
          ripples.splice(i, 1);
          continue;
        }
        const eased = 1 - Math.pow(1 - progress, 3);
        const radius = 12 + eased * 130;
        const alpha = (1 - progress) * (isDark ? 0.38 : 0.28);
        ctx.strokeStyle = `rgba(${rr}, ${rg}, ${rb}, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, radius, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    // Continue loop only while pointer is active/fading or ripples remain
    if (pointer.active || pointer.strength > 0.02 || ripples.length > 0) {
      scheduleFrame();
    }
  }

  function scheduleFrame() {
    if (rafId !== null) return;
    if (reducedMotionQuery && reducedMotionQuery.matches) return;
    rafId = window.requestAnimationFrame(renderFrame);
  }

  // Event listeners
  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('scroll', () => {
    if (reducedMotionQuery && reducedMotionQuery.matches) return;
    scheduleFrame();
  }, { passive: true });

  window.addEventListener('pointermove', (e) => {
    pointer.tx = e.clientX;
    pointer.ty = e.clientY;
    if (!pointer.active) {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    }
    scheduleFrame();
  }, { passive: true });

  window.addEventListener('pointerleave', () => {
    pointer.active = false;
    scheduleFrame();
  }, { passive: true });

  window.addEventListener('pointerdown', (e) => {
    if (reducedMotionQuery && reducedMotionQuery.matches) return;
    if (isModalCovering()) return;
    pointer.tx = e.clientX;
    pointer.ty = e.clientY;
    if (!pointer.active) {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    }
    ripples.push({
      x: e.clientX,
      y: e.clientY,
      start: performance.now(),
      duration: 720
    });
    if (ripples.length > 5) ripples.shift();
    scheduleFrame();
  }, { passive: true });

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) scheduleFrame();
  });

  // React immediately to Light <-> Dark theme toggle and modal open/close
  const themeObserver = new MutationObserver(() => {
    isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (reducedMotionQuery && reducedMotionQuery.matches) {
      drawStatic();
    } else {
      scheduleFrame();
    }
  });
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme']
  });

  const bodyObserver = new MutationObserver(() => {
    if (!isModalCovering()) {
      scheduleFrame();
    }
  });
  const pmEl = document.getElementById('project-modal');
  const zmEl = document.getElementById('image-zoom-modal');
  if (pmEl) bodyObserver.observe(pmEl, { attributes: true, attributeFilter: ['class'] });
  if (zmEl) bodyObserver.observe(zmEl, { attributes: true, attributeFilter: ['class'] });

  if (reducedMotionQuery && reducedMotionQuery.addEventListener) {
    reducedMotionQuery.addEventListener('change', () => {
      if (reducedMotionQuery.matches) {
        if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        drawStatic();
      } else {
        scheduleFrame();
      }
    });
  }

  resize();
  if (!(reducedMotionQuery && reducedMotionQuery.matches)) {
    scheduleFrame();
  }
})();
