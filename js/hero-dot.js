/* ==========================================================================
   PLAYFUL INTERACTIVE HERO DOT (#hero-name-dot)
   - Click 1: Hops smoothly up onto the letter "I" in "FI" ("WILDAN Fi")
   - Click 2: Flips cheerfully back down to baseline ("WILDAN FI.")
   - Squash-and-stretch spring physics, magnetic cursor look-tracking with
     minimalist peeking eyes, micro-sparks, and gentle idle personality moves.
   - Zero idle CPU when settled.
   ========================================================================== */
(function () {
  const dot = document.getElementById('hero-name-dot');
  const dotBody = dot ? dot.querySelector('.hero-dot-body') : null;
  const letterI = document.getElementById('hero-letter-i');
  const heroTitle = document.getElementById('hero-title');
  const homeSection = document.getElementById('home');
  if (!dot || !dotBody) return;

  const reducedMotionQuery = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;
  if (reducedMotionQuery && reducedMotionQuery.matches) return;

  const isFinePointer = window.matchMedia
    ? window.matchMedia('(hover: hover) and (pointer: fine)').matches
    : true;

  // Damped spring helper
  function createSpring(initial, stiffness, damping) {
    return { v: initial, vel: 0, t: initial, k: stiffness, d: damping };
  }

  function stepSpring(s, dt) {
    const force = -s.k * (s.v - s.t);
    const damper = -s.d * s.vel;
    s.vel += (force + damper) * dt;
    s.v += s.vel * dt;
    return Math.abs(s.v - s.t) > 0.015 || Math.abs(s.vel) > 0.015;
  }

  const sp = {
    x: createSpring(0, 290, 17),
    y: createSpring(0, 310, 16),
    sx: createSpring(1, 360, 15),
    sy: createSpring(1, 360, 15),
    rot: createSpring(0, 220, 14),
    eyeX: createSpring(0, 260, 22),
    eyeY: createSpring(0, 260, 22),
    round: createSpring(0, 240, 18) // 0 = crisp square-ish dot, 1 = squishy pill/circle
  };

  let rafId = null;
  let lastTs = 0;
  let resizeRaf = null;
  let isHeroVisible = true;
  let isHovered = false;
  let isPointerNear = false;
  let isPerched = false;
  let perchPos = { x: 0, y: 0 };
  let idleIndex = 0;
  let sleepTimer = null;
  let blinkTimer = null;
  let happyTimer = null;
  let idleTimer = null;
  let activeSeqTimers = [];
  let seqRunning = false;
  let titlePerkCooldown = false;

  const measureCanvas = document.createElement('canvas');
  const measureCtx = measureCanvas.getContext('2d');

  function homeX() {
    return isPerched ? perchPos.x : 0;
  }

  function homeY() {
    return isPerched ? perchPos.y : 0;
  }

  function computePerchPos() {
    if (!letterI || !heroTitle) return;
    const iRect = letterI.getBoundingClientRect();
    const dRect = dot.getBoundingClientRect();
    const cs = getComputedStyle(heroTitle);
    const fontSize = parseFloat(cs.fontSize) || 96;

    let capHeight = fontSize * 0.64;
    if (measureCtx) {
      measureCtx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      const metrics = measureCtx.measureText('I');
      if (metrics && metrics.actualBoundingBoxAscent > 0) {
        capHeight = metrics.actualBoundingBoxAscent;
      }
    }

    const perchX = (iRect.left + iRect.width * 0.5) - (dRect.left + dRect.width * 0.5);
    // Align bottom edge of the perched dot cleanly above the cap-height of "I"
    const gap = Math.max(4, fontSize * 0.085);
    const perchY = -(capHeight + gap);
    perchPos = { x: perchX, y: perchY };

    if (isPerched && !seqRunning) {
      sp.x.t = perchPos.x;
      sp.y.t = perchPos.y;
      wakeLoop();
    }
  }

  function schedulePerchRecalc() {
    if (resizeRaf) return;
    resizeRaf = requestAnimationFrame(() => {
      resizeRaf = null;
      computePerchPos();
    });
  }

  // Apply spring values to CSS custom properties
  function render() {
    const baseRadius = 0.025; // em
    const maxRadius = 0.095;  // em (nearly circular pill)
    const r = baseRadius + (maxRadius - baseRadius) * Math.max(0, Math.min(1, sp.round.v));

    dot.style.setProperty('--dot-x', `${sp.x.v.toFixed(2)}px`);
    dot.style.setProperty('--dot-y', `${sp.y.v.toFixed(2)}px`);
    dot.style.setProperty('--dot-sx', sp.sx.v.toFixed(3));
    dot.style.setProperty('--dot-sy', sp.sy.v.toFixed(3));
    dot.style.setProperty('--dot-rot', `${sp.rot.v.toFixed(2)}deg`);
    dot.style.setProperty('--dot-radius', `${r.toFixed(4)}em`);
    dot.style.setProperty('--eye-x', `${sp.eyeX.v.toFixed(2)}px`);
    dot.style.setProperty('--eye-y', `${sp.eyeY.v.toFixed(2)}px`);

    // Show subtle floor shadow only while airborne above current surface
    const lift = Math.max(0, homeY() - sp.y.v);
    const shadowOp = isPerched ? 0 : Math.min(0.95, lift / 18);
    const shadowSx = Math.max(0.32, 0.92 - lift / 95);
    dot.style.setProperty('--shadow-op', shadowOp.toFixed(3));
    dot.style.setProperty('--shadow-sx', shadowSx.toFixed(3));
  }

  function wakeLoop() {
    if (!rafId) {
      lastTs = performance.now();
      rafId = requestAnimationFrame(tick);
    }
  }

  function tick(now) {
    const rawDt = (now - lastTs) / 1000;
    lastTs = now;
    const dt = Math.min(0.032, Math.max(0.001, rawDt));

    let moving = false;
    for (const key in sp) {
      if (stepSpring(sp[key], dt)) moving = true;
    }

    render();

    if (moving || seqRunning) {
      rafId = requestAnimationFrame(tick);
    } else {
      // Snap cleanly to targets and rest (0% idle CPU)
      for (const key in sp) {
        sp[key].v = sp[key].t;
        sp[key].vel = 0;
      }
      render();
      rafId = null;
    }
  }

  function clearSequence() {
    activeSeqTimers.forEach(t => clearTimeout(t));
    activeSeqTimers = [];
    seqRunning = false;
  }

  function scheduleStep(ms, fn) {
    const t = setTimeout(fn, ms);
    activeSeqTimers.push(t);
    return t;
  }

  function setAwake(awake) {
    clearTimeout(sleepTimer);
    if (awake) {
      dot.classList.add('is-awake');
    } else {
      sleepTimer = setTimeout(() => {
        if (!isHovered && !isPointerNear && !seqRunning) {
          dot.classList.remove('is-awake');
        }
      }, 1500);
    }
  }

  function blinkOnce(duration = 130) {
    clearTimeout(blinkTimer);
    dot.classList.add('is-blinking');
    blinkTimer = setTimeout(() => dot.classList.remove('is-blinking'), duration);
  }

  function showHappy(duration = 520) {
    clearTimeout(happyTimer);
    dot.classList.add('is-awake', 'is-happy');
    happyTimer = setTimeout(() => dot.classList.remove('is-happy'), duration);
  }

  function spawnSparks(count = 4, burstY = -36, ox = sp.x.v, oy = sp.y.v) {
    const rect = dot.getBoundingClientRect();
    const scale = Math.max(0.55, Math.min(1.15, rect.width / 26));
    for (let i = 0; i < count; i++) {
      const spark = document.createElement('span');
      spark.className = 'hero-dot-spark';
      const angle = (-Math.PI * 0.88) + (Math.PI * 0.76) * (i / Math.max(1, count - 1)) + (Math.random() - 0.5) * 0.25;
      const dist = (24 + Math.random() * 22) * scale;
      const sx = Math.cos(angle) * dist;
      const sy = Math.sin(angle) * dist + (burstY * 0.35 * scale);
      const sr = (Math.random() > 0.5 ? 1 : -1) * (90 + Math.random() * 140);
      spark.style.setProperty('--spark-ox', `${ox.toFixed(1)}px`);
      spark.style.setProperty('--spark-oy', `${oy.toFixed(1)}px`);
      spark.style.setProperty('--sx', `${sx.toFixed(1)}px`);
      spark.style.setProperty('--sy', `${sy.toFixed(1)}px`);
      spark.style.setProperty('--sr', `${sr.toFixed(0)}deg`);
      spark.addEventListener('animationend', () => spark.remove(), { once: true });
      dot.appendChild(spark);
    }
  }

  function resetToRest() {
    sp.x.t = homeX();
    sp.y.t = homeY();
    sp.sx.t = 1;
    sp.sy.t = 1;
    sp.rot.t = 0;
    sp.round.t = isHovered ? 0.85 : (isPerched ? 0.35 : 0);
    sp.eyeX.t = 0;
    sp.eyeY.t = 0;
    wakeLoop();
  }

  function scaleByViewport(px) {
    const vw = window.innerWidth || 1280;
    if (vw < 480) return px * 0.56;
    if (vw < 900) return px * 0.76;
    return px;
  }

  // Click 1: Baseline -> Top of "I" ("WILDAN Fi")
  function hopToI() {
    computePerchPos();
    clearSequence();
    seqRunning = true;
    isPerched = true;
    dot.classList.add('is-awake', 'is-perched');

    // Anticipation squish at baseline
    sp.x.t = 0;
    sp.y.t = 0;
    sp.sx.t = 1.42;
    sp.sy.t = 0.56;
    sp.rot.t = 0;
    sp.round.t = 1;
    sp.eyeX.t = -2.2;
    sp.eyeY.t = -2;
    wakeLoop();

    // Parabolic arc leap up & left toward "I"
    scheduleStep(95, () => {
      sp.x.t = perchPos.x * 0.48;
      sp.y.t = perchPos.y - scaleByViewport(34);
      sp.sx.t = 0.76;
      sp.sy.t = 1.32;
      sp.rot.t = -26;
      showHappy(520);
      spawnSparks(4, -20, 0, 0);
      wakeLoop();
    });

    // Bouncy landing squish on top of "I"
    scheduleStep(260, () => {
      sp.x.t = perchPos.x;
      sp.y.t = perchPos.y;
      sp.sx.t = 1.38;
      sp.sy.t = 0.6;
      sp.rot.t = 8;
      spawnSparks(4, -18, perchPos.x, perchPos.y);
      wakeLoop();
    });

    // Elastic settle upright on top of "I"
    scheduleStep(395, () => {
      sp.x.t = perchPos.x;
      sp.y.t = perchPos.y;
      sp.sx.t = 1;
      sp.sy.t = 1;
      sp.rot.t = 0;
      sp.round.t = isHovered ? 0.85 : 0.35;
      sp.eyeX.t = 0;
      sp.eyeY.t = 0;
      blinkOnce(120);
      seqRunning = false;
      wakeLoop();
      setAwake(isHovered || isPointerNear);
    });
  }

  // Click 2: Top of "I" -> Baseline ("WILDAN FI.")
  function hopToBaseline() {
    clearSequence();
    seqRunning = true;
    isPerched = false;
    dot.classList.remove('is-perched');
    dot.classList.add('is-awake');

    // Anticipation squish on top of "I"
    sp.x.t = perchPos.x;
    sp.y.t = perchPos.y;
    sp.sx.t = 1.42;
    sp.sy.t = 0.56;
    sp.rot.t = 0;
    sp.round.t = 1;
    sp.eyeX.t = 2.2;
    sp.eyeY.t = 1.6;
    wakeLoop();

    // Cheerful arc flip off "I" back down toward baseline
    scheduleStep(95, () => {
      sp.x.t = perchPos.x * 0.45;
      sp.y.t = perchPos.y - scaleByViewport(28);
      sp.sx.t = 0.76;
      sp.sy.t = 1.3;
      sp.rot.t = sp.rot.v + 360;
      showHappy(520);
      spawnSparks(4, -18, perchPos.x, perchPos.y);
      wakeLoop();
    });

    // Landing squash at baseline
    scheduleStep(275, () => {
      sp.x.t = 0;
      sp.y.t = 0;
      sp.sx.t = 1.44;
      sp.sy.t = 0.56;
      sp.rot.v = 0;
      sp.rot.t = 0;
      spawnSparks(5, -24, 0, 0);
      wakeLoop();
    });

    // Settle back to crisp square period at baseline
    scheduleStep(420, () => {
      seqRunning = false;
      resetToRest();
      setAwake(isHovered || isPointerNear);
    });
  }

  function togglePerch() {
    if (isPerched) hopToBaseline();
    else hopToI();
  }

  // Subtle idle personality moves anchored to current home (baseline or top of "I")
  function playIdleMove() {
    if (document.hidden || !isHeroVisible || seqRunning || isHovered || isPointerNear) return;
    const mode = idleIndex % 3;
    idleIndex++;
    const hx = homeX();
    const hy = homeY();
    seqRunning = true;
    dot.classList.add('is-awake');

    if (mode === 0) {
      // Cute micro-hop + blink
      sp.round.t = 0.8;
      sp.x.t = hx;
      sp.y.t = hy - scaleByViewport(18);
      sp.sx.t = 0.86;
      sp.sy.t = 1.18;
      sp.rot.t = -8;
      wakeLoop();

      scheduleStep(160, () => {
        sp.y.t = hy;
        sp.sx.t = 1.22;
        sp.sy.t = 0.78;
        sp.rot.t = 0;
        blinkOnce(120);
        wakeLoop();
      });

      scheduleStep(340, () => {
        seqRunning = false;
        resetToRest();
        setAwake(false);
      });
    } else if (mode === 1) {
      // Curious peek left -> right
      sp.round.t = 0.65;
      sp.rot.t = -12;
      sp.eyeX.t = -2.2;
      sp.eyeY.t = -0.8;
      wakeLoop();

      scheduleStep(360, () => {
        sp.rot.t = 10;
        sp.eyeX.t = 2.2;
        wakeLoop();
      });

      scheduleStep(760, () => {
        seqRunning = false;
        resetToRest();
        setAwake(false);
      });
    } else {
      // Tiny squishy double-blink
      sp.round.t = 0.9;
      sp.sx.t = 1.18;
      sp.sy.t = 0.82;
      blinkOnce(110);
      wakeLoop();

      scheduleStep(210, () => {
        sp.sx.t = 0.94;
        sp.sy.t = 1.08;
        blinkOnce(110);
        wakeLoop();
      });

      scheduleStep(420, () => {
        seqRunning = false;
        resetToRest();
        setAwake(false);
      });
    }
  }

  function startIdleLoop() {
    clearInterval(idleTimer);
    idleTimer = setInterval(playIdleMove, 4400);
  }

  // Click / Keyboard interaction
  dotBody.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    togglePerch();
  });

  dot.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      togglePerch();
    }
  });

  // Hover perk-up
  if (isFinePointer) {
    dotBody.addEventListener('pointerenter', () => {
      isHovered = true;
      dot.classList.add('is-awake');
      if (!seqRunning) {
        const hy = homeY();
        sp.round.t = 1;
        sp.sx.t = 1.24;
        sp.sy.t = 0.8;
        sp.y.t = hy;
        blinkOnce(115);
        wakeLoop();
        setTimeout(() => {
          if (isHovered && !seqRunning) {
            sp.sx.t = 1.04;
            sp.sy.t = 1.04;
            sp.y.t = homeY() - scaleByViewport(8);
            wakeLoop();
          }
        }, 110);
      }
    });

    dotBody.addEventListener('pointerleave', () => {
      isHovered = false;
      if (!seqRunning && !isPointerNear) {
        resetToRest();
        setAwake(false);
      }
    });

    // Subtle perk-up when hovering anywhere over WILDAN FI.
    if (heroTitle) {
      heroTitle.addEventListener('pointerenter', () => {
        if (seqRunning || titlePerkCooldown) return;
        titlePerkCooldown = true;
        setTimeout(() => { titlePerkCooldown = false; }, 1200);
        const hy = homeY();
        dot.classList.add('is-awake');
        sp.round.t = 0.85;
        sp.y.t = hy - scaleByViewport(14);
        sp.sx.t = 0.88;
        sp.sy.t = 1.15;
        sp.rot.t = -10;
        wakeLoop();
        setTimeout(() => {
          if (!seqRunning) {
            sp.y.t = homeY();
            sp.sx.t = 1;
            sp.sy.t = 1;
            sp.rot.t = 0;
            wakeLoop();
          }
        }, 180);
      });
    }

    // Proximity magnetic lean + peeking eye tracking relative to dot's visual center
    window.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch' || !isHeroVisible) return;
      const rect = dotBody.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);
      const radius = 260;

      if (dist < radius) {
        isPointerNear = true;
        dot.classList.add('is-awake');
        clearTimeout(sleepTimer);

        const strength = 1 - dist / radius;
        const maxEye = Math.max(1.2, Math.min(2.8, rect.width * 0.1));
        const nx = dist > 1 ? dx / dist : 0;
        const ny = dist > 1 ? dy / dist : 0;

        sp.eyeX.t = nx * maxEye;
        sp.eyeY.t = ny * (maxEye * 0.72);

        if (!seqRunning && !isHovered) {
          sp.x.t = homeX() + nx * 10 * strength;
          sp.y.t = homeY() + Math.min(4, ny * 6 * strength) - strength * 3;
          sp.rot.t = nx * 11 * strength;
          sp.round.t = Math.min(0.92, (isPerched ? 0.35 : 0) + strength * 0.9);
        }
        wakeLoop();
      } else if (isPointerNear) {
        isPointerNear = false;
        if (!seqRunning && !isHovered) {
          resetToRest();
          setAwake(false);
        }
      }
    }, { passive: true });
  }

  // Recompute perch position on resize and font load
  window.addEventListener('resize', schedulePerchRecalc, { passive: true });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(computePerchPos);
  }

  // Observe hero visibility so idle loop pauses offscreen
  if ('IntersectionObserver' in window && homeSection) {
    const io = new IntersectionObserver((entries) => {
      isHeroVisible = entries.some(entry => entry.isIntersecting);
    }, { threshold: 0.1 });
    io.observe(homeSection);
  }

  // Clean welcome hop shortly after load
  setTimeout(() => {
    computePerchPos();
    if (isHeroVisible && !document.hidden && !seqRunning) {
      playIdleMove();
    }
  }, 1100);

  computePerchPos();
  render();
  startIdleLoop();
})();
