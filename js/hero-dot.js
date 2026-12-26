/* ==========================================================================
   PLAYFUL INTERACTIVE HERO DOT (#hero-name-dot)
   Squash-and-stretch spring physics, magnetic cursor look-tracking with
   minimalist peeking eyes, 4 cycling click/tap tricks with micro-sparks,
   and gentle idle personality moves. Zero idle CPU when settled.
   ========================================================================== */
(function () {
  const dot = document.getElementById('hero-name-dot');
  const heroTitle = document.getElementById('hero-title');
  const homeSection = document.getElementById('home');
  if (!dot) return;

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
    y: createSpring(0, 320, 16),
    sx: createSpring(1, 360, 15),
    sy: createSpring(1, 360, 15),
    rot: createSpring(0, 220, 14),
    eyeX: createSpring(0, 260, 22),
    eyeY: createSpring(0, 260, 22),
    round: createSpring(0, 240, 18) // 0 = crisp square-ish dot, 1 = squishy pill/circle
  };

  let rafId = null;
  let lastTs = 0;
  let isHeroVisible = true;
  let isHovered = false;
  let isPointerNear = false;
  let trickIndex = 0;
  let idleIndex = 0;
  let comboCount = 0;
  let lastClickTime = 0;
  let sleepTimer = null;
  let blinkTimer = null;
  let happyTimer = null;
  let idleTimer = null;
  let activeSeqTimers = [];
  let seqRunning = false;
  let titlePerkCooldown = false;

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

    const lift = Math.max(0, -sp.y.v);
    const shadowOp = Math.min(0.95, lift / 18);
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

  function spawnSparks(count = 5, burstY = -44) {
    const rect = dot.getBoundingClientRect();
    const scale = Math.max(0.55, Math.min(1.15, rect.width / 26));
    for (let i = 0; i < count; i++) {
      const spark = document.createElement('span');
      spark.className = 'hero-dot-spark';
      const angle = (-Math.PI * 0.88) + (Math.PI * 0.76) * (i / Math.max(1, count - 1)) + (Math.random() - 0.5) * 0.25;
      const dist = (26 + Math.random() * 24) * scale;
      const sx = Math.cos(angle) * dist;
      const sy = Math.sin(angle) * dist + (burstY * 0.35 * scale);
      const sr = (Math.random() > 0.5 ? 1 : -1) * (90 + Math.random() * 140);
      spark.style.setProperty('--sx', `${sx.toFixed(1)}px`);
      spark.style.setProperty('--sy', `${sy.toFixed(1)}px`);
      spark.style.setProperty('--sr', `${sr.toFixed(0)}deg`);
      spark.addEventListener('animationend', () => spark.remove(), { once: true });
      dot.appendChild(spark);
    }
  }

  function resetToRest() {
    sp.x.t = 0;
    sp.y.t = 0;
    sp.sx.t = 1;
    sp.sy.t = 1;
    sp.rot.t = 0;
    sp.round.t = isHovered ? 0.85 : 0;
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

  // Trick 0: Super Boing Somersault
  function playSomersault(energy) {
    clearSequence();
    seqRunning = true;
    dot.classList.add('is-awake');
    const jumpH = -scaleByViewport(Math.min(78, 56 + energy * 8));
    const spinDir = Math.random() > 0.2 ? 360 : -360;

    // Anticipation squish
    sp.sx.t = 1.42;
    sp.sy.t = 0.58;
    sp.y.t = 0;
    sp.round.t = 1;
    wakeLoop();

    // Launch + flip
    scheduleStep(95, () => {
      sp.y.t = jumpH;
      sp.sx.t = 0.74;
      sp.sy.t = 1.34;
      sp.rot.t = sp.rot.v + spinDir;
      spawnSparks(5, jumpH * 0.45);
      showHappy(480);
      wakeLoop();
    });

    // Apex stretch settle
    scheduleStep(270, () => {
      sp.sx.t = 1.06;
      sp.sy.t = 0.96;
      wakeLoop();
    });

    // Drop + landing squash
    scheduleStep(390, () => {
      sp.y.t = 0;
      sp.sx.t = 1.45;
      sp.sy.t = 0.55;
      sp.rot.v = 0;
      sp.rot.t = 0;
      wakeLoop();
    });

    // Pop back to rest
    scheduleStep(520, () => {
      seqRunning = false;
      resetToRest();
      setAwake(isHovered || isPointerNear);
    });
  }

  // Trick 1: Mochi Jelly Squish-Wobble
  function playJellyWobble() {
    clearSequence();
    seqRunning = true;
    showHappy(680);

    sp.sx.t = 1.56;
    sp.sy.t = 0.52;
    sp.round.t = 1;
    sp.rot.t = -10;
    spawnSparks(4, -22);
    wakeLoop();

    scheduleStep(130, () => {
      sp.sx.t = 0.72;
      sp.sy.t = 1.38;
      sp.y.t = -scaleByViewport(22);
      sp.rot.t = 12;
      wakeLoop();
    });

    scheduleStep(270, () => {
      sp.sx.t = 1.28;
      sp.sy.t = 0.74;
      sp.y.t = 0;
      sp.rot.t = -8;
      wakeLoop();
    });

    scheduleStep(400, () => {
      sp.sx.t = 0.9;
      sp.sy.t = 1.12;
      sp.rot.t = 5;
      wakeLoop();
    });

    scheduleStep(530, () => {
      seqRunning = false;
      resetToRest();
      setAwake(isHovered || isPointerNear);
    });
  }

  // Trick 2: Happy Double-Hop + Peek
  function playDoubleHop(energy) {
    clearSequence();
    seqRunning = true;
    dot.classList.add('is-awake');
    const h1 = -scaleByViewport(32);
    const h2 = -scaleByViewport(Math.min(64, 48 + energy * 6));

    // Hop 1
    sp.y.t = h1;
    sp.sx.t = 0.82;
    sp.sy.t = 1.24;
    sp.rot.t = -15;
    sp.round.t = 0.95;
    wakeLoop();

    scheduleStep(170, () => {
      sp.y.t = 0;
      sp.sx.t = 1.36;
      sp.sy.t = 0.64;
      sp.rot.t = 0;
      wakeLoop();
    });

    // Hop 2 (bigger!)
    scheduleStep(285, () => {
      sp.y.t = h2;
      sp.sx.t = 0.78;
      sp.sy.t = 1.3;
      sp.rot.t = 16;
      showHappy(480);
      spawnSparks(5, h2 * 0.45);
      wakeLoop();
    });

    scheduleStep(485, () => {
      sp.y.t = 0;
      sp.sx.t = 1.3;
      sp.sy.t = 0.72;
      sp.rot.t = 0;
      wakeLoop();
    });

    scheduleStep(610, () => {
      seqRunning = false;
      resetToRest();
      setAwake(isHovered || isPointerNear);
    });
  }

  // Trick 3: Shy Dodge & Zip-Back
  function playShyDodge() {
    clearSequence();
    seqRunning = true;
    dot.classList.add('is-awake');
    const side = scaleByViewport(24);

    // Scoot right with tilt
    sp.x.t = side;
    sp.y.t = -scaleByViewport(10);
    sp.rot.t = 22;
    sp.sx.t = 1.18;
    sp.sy.t = 0.85;
    sp.round.t = 1;
    sp.eyeX.t = -2.4;
    wakeLoop();

    scheduleStep(180, () => {
      sp.y.t = 0;
      sp.rot.t = -10;
      blinkOnce(110);
      wakeLoop();
    });

    // Zip back with skid squash
    scheduleStep(330, () => {
      sp.x.t = -scaleByViewport(5);
      sp.y.t = -scaleByViewport(14);
      sp.rot.t = -16;
      sp.sx.t = 0.86;
      sp.sy.t = 1.18;
      sp.eyeX.t = 2.0;
      spawnSparks(4, -22);
      showHappy(420);
      wakeLoop();
    });

    scheduleStep(490, () => {
      seqRunning = false;
      resetToRest();
      setAwake(isHovered || isPointerNear);
    });
  }

  function triggerTrick() {
    const now = performance.now();
    if (now - lastClickTime < 900) {
      comboCount = Math.min(3, comboCount + 1);
    } else {
      comboCount = 0;
    }
    lastClickTime = now;

    const current = trickIndex % 4;
    trickIndex++;
    if (current === 0) playSomersault(comboCount);
    else if (current === 1) playJellyWobble();
    else if (current === 2) playDoubleHop(comboCount);
    else playShyDodge();
  }

  // Subtle idle personality moves so the dot feels gently alive
  function playIdleMove() {
    if (document.hidden || !isHeroVisible || seqRunning || isHovered || isPointerNear) return;
    const mode = idleIndex % 3;
    idleIndex++;
    seqRunning = true;
    dot.classList.add('is-awake');

    if (mode === 0) {
      // Cute micro-hop + blink
      sp.round.t = 0.8;
      sp.y.t = -scaleByViewport(18);
      sp.sx.t = 0.86;
      sp.sy.t = 1.18;
      sp.rot.t = -8;
      wakeLoop();

      scheduleStep(160, () => {
        sp.y.t = 0;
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
  dot.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    triggerTrick();
  });

  dot.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerTrick();
    }
  });

  // Hover perk-up
  if (isFinePointer) {
    dot.addEventListener('pointerenter', () => {
      isHovered = true;
      dot.classList.add('is-awake');
      if (!seqRunning) {
        sp.round.t = 1;
        sp.sx.t = 1.24;
        sp.sy.t = 0.8;
        sp.y.t = 0;
        blinkOnce(115);
        wakeLoop();
        setTimeout(() => {
          if (isHovered && !seqRunning) {
            sp.sx.t = 1.04;
            sp.sy.t = 1.04;
            sp.y.t = -scaleByViewport(8);
            wakeLoop();
          }
        }, 110);
      }
    });

    dot.addEventListener('pointerleave', () => {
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
        dot.classList.add('is-awake');
        sp.round.t = 0.85;
        sp.y.t = -scaleByViewport(14);
        sp.sx.t = 0.88;
        sp.sy.t = 1.15;
        sp.rot.t = -10;
        wakeLoop();
        setTimeout(() => {
          if (!seqRunning) {
            sp.y.t = 0;
            sp.sx.t = 1;
            sp.sy.t = 1;
            sp.rot.t = 0;
            wakeLoop();
          }
        }, 180);
      });
    }

    // Proximity magnetic lean + peeking eye tracking
    window.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch' || !isHeroVisible) return;
      const rect = dot.getBoundingClientRect();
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
          sp.x.t = nx * 10 * strength;
          sp.y.t = Math.min(4, ny * 6 * strength) - strength * 3;
          sp.rot.t = nx * 11 * strength;
          sp.round.t = Math.min(0.92, strength * 1.15);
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

  // Observe hero visibility so idle loop pauses offscreen
  if ('IntersectionObserver' in window && homeSection) {
    const io = new IntersectionObserver((entries) => {
      isHeroVisible = entries.some(entry => entry.isIntersecting);
    }, { threshold: 0.1 });
    io.observe(homeSection);
  }

  // Clean welcome hop shortly after load
  setTimeout(() => {
    if (isHeroVisible && !document.hidden && !seqRunning) {
      playIdleMove();
    }
  }, 1100);

  render();
  startIdleLoop();
})();
