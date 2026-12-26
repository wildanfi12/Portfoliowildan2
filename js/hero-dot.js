/* ==========================================================================
   PLAYFUL INTERACTIVE HERO DOT (#hero-name-dot)
   3-stage rooftop adventure:
   - Click 1: Baseline ("WILDAN FI.") -> Hops onto "I" in "FI" ("WILDAN Fi")
   - Click 2: "I" in "FI" -> Sprints across rooftops to "I" in "WILDAN" ("WiLDAN FI")
              with bouncy squash-and-stretch strides, dust puffs & braking skid
   - Click 3: "I" in "WILDAN" -> Sprints right across rooftops & 360° dive back to baseline
   - Magnetic cursor look-tracking, peeking eyes, blinks & gentle idle moves everywhere.
   - Zero idle CPU when settled.
   ========================================================================== */
(function () {
  const dot = document.getElementById('hero-name-dot');
  const dotBody = dot ? dot.querySelector('.hero-dot-body') : null;
  const letterIFi = document.getElementById('hero-letter-i-fi');
  const letterIWildan = document.getElementById('hero-letter-i-wildan');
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
  let activeFlight = null;
  let isHeroVisible = true;
  let isHovered = false;
  let isPointerNear = false;
  let perchState = 'baseline'; // 'baseline' | 'fi' | 'wildan'
  let perchPositions = {
    baseline: { x: 0, y: 0 },
    fi: { x: 0, y: 0 },
    wildan: { x: 0, y: 0 }
  };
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

  function setPerchState(next) {
    perchState = next;
    dot.dataset.dotState = next;
    dot.classList.toggle('is-perched', next !== 'baseline');
  }

  function homeX() {
    return perchPositions[perchState].x;
  }

  function homeY() {
    return perchPositions[perchState].y;
  }

  function setInstant(key, val) {
    sp[key].v = val;
    sp[key].t = val;
    sp[key].vel = 0;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function easeInOutQuad(t) {
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function computePerchPositions() {
    if (!heroTitle) return;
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

    const gap = Math.max(4, fontSize * 0.085);
    const perchY = -(capHeight + gap);

    if (letterIFi) {
      const r = letterIFi.getBoundingClientRect();
      perchPositions.fi = {
        x: (r.left + r.width * 0.5) - (dRect.left + dRect.width * 0.5),
        y: perchY
      };
    }

    if (letterIWildan) {
      const r = letterIWildan.getBoundingClientRect();
      perchPositions.wildan = {
        x: (r.left + r.width * 0.5) - (dRect.left + dRect.width * 0.5),
        y: perchY
      };
    }

    if (perchState !== 'baseline' && !seqRunning && !activeFlight) {
      sp.x.t = homeX();
      sp.y.t = homeY();
      wakeLoop();
    }
  }

  function schedulePerchRecalc() {
    if (resizeRaf) return;
    resizeRaf = requestAnimationFrame(() => {
      resizeRaf = null;
      computePerchPositions();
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

    // Show subtle floor shadow only while airborne near baseline
    const showShadow = perchState === 'baseline' && !activeFlight;
    const lift = Math.max(0, -sp.y.v);
    const shadowOp = showShadow ? Math.min(0.95, lift / 18) : 0;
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

  function startFlight(duration, onUpdate, onComplete) {
    activeFlight = {
      startTime: performance.now(),
      duration,
      onUpdate,
      onComplete
    };
    wakeLoop();
  }

  function tick(now) {
    const rawDt = (now - lastTs) / 1000;
    lastTs = now;
    const dt = Math.min(0.032, Math.max(0.001, rawDt));

    let moving = false;

    if (activeFlight) {
      const elapsed = now - activeFlight.startTime;
      const t = Math.min(1, Math.max(0, elapsed / activeFlight.duration));
      activeFlight.onUpdate(t, now);
      moving = true;
      if (t >= 1) {
        const done = activeFlight.onComplete;
        activeFlight = null;
        if (done) done();
      }
    } else {
      for (const key in sp) {
        if (stepSpring(sp[key], dt)) moving = true;
      }
    }

    render();

    if (moving || seqRunning || activeFlight) {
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
    activeFlight = null;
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

  function spawnSparks(count = 4, burstY = -36, ox = sp.x.v, oy = sp.y.v, opts = null) {
    const rect = dot.getBoundingClientRect();
    const scale = Math.max(0.55, Math.min(1.15, rect.width / 26));
    const isDust = opts && opts.dust;
    const dirX = opts && opts.dirX ? opts.dirX : 0;

    for (let i = 0; i < count; i++) {
      const spark = document.createElement('span');
      spark.className = isDust ? 'hero-dot-spark is-dust' : 'hero-dot-spark';

      let sx, sy, sr;
      if (isDust) {
        // Directional trailing footstep dust puff behind runner
        sx = (dirX * (14 + Math.random() * 20) + (Math.random() - 0.5) * 8) * scale;
        sy = -(6 + Math.random() * 14) * scale;
        sr = (Math.random() > 0.5 ? 1 : -1) * (40 + Math.random() * 90);
      } else {
        const angle = (-Math.PI * 0.88) + (Math.PI * 0.76) * (i / Math.max(1, count - 1)) + (Math.random() - 0.5) * 0.25;
        const dist = (24 + Math.random() * 22) * scale;
        sx = Math.cos(angle) * dist;
        sy = Math.sin(angle) * dist + (burstY * 0.35 * scale);
        sr = (Math.random() > 0.5 ? 1 : -1) * (90 + Math.random() * 140);
      }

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
    sp.round.t = isHovered ? 0.85 : (perchState !== 'baseline' ? 0.35 : 0);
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

  // Click 1: Baseline -> Top of "I" in "FI" ("WILDAN Fi")
  function hopToFi() {
    computePerchPositions();
    clearSequence();
    seqRunning = true;
    setPerchState('fi');
    dot.classList.add('is-awake');

    const target = perchPositions.fi;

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

    // Parabolic arc leap up & left onto "I" of "FI"
    scheduleStep(95, () => {
      sp.x.t = target.x * 0.48;
      sp.y.t = target.y - scaleByViewport(34);
      sp.sx.t = 0.76;
      sp.sy.t = 1.32;
      sp.rot.t = -26;
      showHappy(520);
      spawnSparks(4, -20, 0, 0);
      wakeLoop();
    });

    // Bouncy landing squish on top of "I"
    scheduleStep(260, () => {
      sp.x.t = target.x;
      sp.y.t = target.y;
      sp.sx.t = 1.38;
      sp.sy.t = 0.6;
      sp.rot.t = 8;
      spawnSparks(4, -18, target.x, target.y);
      wakeLoop();
    });

    // Elastic settle upright
    scheduleStep(395, () => {
      sp.x.t = target.x;
      sp.y.t = target.y;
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

  // Click 2: Rooftop sprint from "I" in "FI" -> "I" in "WILDAN" ("WiLDAN FI")
  function runFiToWildan() {
    computePerchPositions();
    clearSequence();
    seqRunning = true;
    setPerchState('wildan');
    dot.classList.add('is-awake');

    const startX = perchPositions.fi.x;
    const endX = perchPositions.wildan.x;
    const roofY = perchPositions.fi.y;
    const strides = 5;
    const bounceAmp = scaleByViewport(16);
    const finalLeapAmp = scaleByViewport(26);
    let lastStride = -1;

    // Sprint crouch & peek left toward "WILDAN"
    sp.x.t = startX;
    sp.y.t = roofY;
    sp.sx.t = 1.38;
    sp.sy.t = 0.58;
    sp.rot.t = -16;
    sp.round.t = 1;
    sp.eyeX.t = -2.8;
    sp.eyeY.t = 0;
    spawnSparks(3, -12, startX, roofY + 4, { dust: true, dirX: 1 });
    wakeLoop();

    // Multi-stride rooftop parkour run
    scheduleStep(100, () => {
      showHappy(820);
      startFlight(
        720,
        (t) => {
          const easeX = easeInOutQuad(t);
          const x = lerp(startX, endX, easeX);
          const rawStride = t * strides;
          const strideIdx = Math.min(strides - 1, Math.floor(rawStride));
          const phase = rawStride - strideIdx;
          const isFinal = strideIdx === strides - 1;
          const amp = isFinal ? finalLeapAmp : bounceAmp;
          const arc = Math.sin(phase * Math.PI);
          const y = roofY - arc * amp;

          // Squash on touch-down, stretch at stride peak
          const squash = arc < 0.28 ? (1 - arc / 0.28) : 0;
          const sx = arc < 0.28 ? 1 + squash * 0.24 : lerp(1, 0.84, arc);
          const sy = arc < 0.28 ? 1 - squash * 0.22 : lerp(1, 1.2, arc);

          // Forward sprint lean with playful rhythmic bob + final flip feel
          const lean = isFinal
            ? -22 - arc * 14
            : -18 + Math.cos(phase * Math.PI) * 9;

          setInstant('x', x);
          setInstant('y', y);
          setInstant('sx', sx);
          setInstant('sy', sy);
          setInstant('rot', lean);
          setInstant('round', 1);
          setInstant('eyeX', -2.6);
          setInstant('eyeY', -arc * 0.8);

          // Trailing footstep dust puff on every letter bounce
          if (strideIdx > lastStride) {
            lastStride = strideIdx;
            spawnSparks(2, -10, x, roofY + 4, { dust: true, dirX: 1 });
          }
        },
        () => {
          // Cute cartoon braking skid slightly past "I" of "WILDAN"
          sp.x.t = endX - scaleByViewport(10);
          sp.y.t = roofY;
          sp.sx.t = 1.42;
          sp.sy.t = 0.58;
          sp.rot.t = 18;
          sp.eyeX.t = 2.0;
          sp.eyeY.t = 0;
          spawnSparks(4, -20, endX, roofY);
          wakeLoop();

          // Spring upright dead-center on "WILDAN"'s "I"
          scheduleStep(135, () => {
            sp.x.t = endX;
            sp.y.t = roofY;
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
      );
    });
  }

  // Click 3: Sprint right across rooftops from "WILDAN"'s "I" -> 360° dive to baseline ("WILDAN FI.")
  function runWildanToBaseline() {
    computePerchPositions();
    clearSequence();
    seqRunning = true;
    dot.classList.add('is-awake');

    const startX = perchPositions.wildan.x;
    const edgeX = perchPositions.fi.x + scaleByViewport(14);
    const roofY = perchPositions.wildan.y;
    const runSplit = 0.72;
    const strides = 4;
    const bounceAmp = scaleByViewport(16);
    let lastStride = -1;

    // Peek right & sprint crouch on "WILDAN"'s "I"
    sp.x.t = startX;
    sp.y.t = roofY;
    sp.sx.t = 1.38;
    sp.sy.t = 0.58;
    sp.rot.t = 16;
    sp.round.t = 1;
    sp.eyeX.t = 2.8;
    sp.eyeY.t = 0.4;
    spawnSparks(3, -12, startX, roofY + 4, { dust: true, dirX: -1 });
    wakeLoop();

    scheduleStep(100, () => {
      showHappy(860);
      startFlight(
        780,
        (t) => {
          if (t < runSplit) {
            // Phase 1: 4 joyful bounding strides running right
            const rt = t / runSplit;
            const easeX = easeInOutQuad(rt);
            const x = lerp(startX, edgeX, easeX);
            const rawStride = rt * strides;
            const strideIdx = Math.min(strides - 1, Math.floor(rawStride));
            const phase = rawStride - strideIdx;
            const arc = Math.sin(phase * Math.PI);
            const y = roofY - arc * bounceAmp;

            const squash = arc < 0.28 ? (1 - arc / 0.28) : 0;
            const sx = arc < 0.28 ? 1 + squash * 0.24 : lerp(1, 0.84, arc);
            const sy = arc < 0.28 ? 1 - squash * 0.22 : lerp(1, 1.2, arc);
            const lean = 18 - Math.cos(phase * Math.PI) * 9;

            setInstant('x', x);
            setInstant('y', y);
            setInstant('sx', sx);
            setInstant('sy', sy);
            setInstant('rot', lean);
            setInstant('round', 1);
            setInstant('eyeX', 2.6);
            setInstant('eyeY', -arc * 0.6);

            if (strideIdx > lastStride) {
              lastStride = strideIdx;
              spawnSparks(2, -10, x, roofY + 4, { dust: true, dirX: -1 });
            }
          } else {
            // Phase 2: Parabolic 360° somersault dive off the edge down to baseline (0, 0)
            const dtDive = (t - runSplit) / (1 - runSplit);
            const x = lerp(edgeX, 0, easeOutCubic(dtDive));
            // Parabolic arc rising slightly above roofY before curving cleanly down to 0
            const arcLift = Math.sin(dtDive * Math.PI) * scaleByViewport(26);
            const y = lerp(roofY, 0, dtDive * dtDive) - arcLift;
            const rot = dtDive * 360;
            const stretch = Math.sin(dtDive * Math.PI);

            setInstant('x', x);
            setInstant('y', y);
            setInstant('sx', lerp(1, 0.78, stretch));
            setInstant('sy', lerp(1, 1.28, stretch));
            setInstant('rot', rot);
            setInstant('round', 1);
            setInstant('eyeX', 1.8);
            setInstant('eyeY', 1.4);
          }
        },
        () => {
          // Mochi landing squash at baseline
          setPerchState('baseline');
          setInstant('x', 0);
          setInstant('y', 0);
          setInstant('rot', 0);
          sp.sx.t = 1.46;
          sp.sy.t = 0.55;
          sp.round.t = 0.9;
          spawnSparks(5, -24, 0, 0);
          wakeLoop();

          // Settle back to crisp square period ("WILDAN FI.")
          scheduleStep(145, () => {
            seqRunning = false;
            resetToRest();
            setAwake(isHovered || isPointerNear);
          });
        }
      );
    });
  }

  function cyclePerch() {
    if (perchState === 'baseline') hopToFi();
    else if (perchState === 'fi') runFiToWildan();
    else runWildanToBaseline();
  }

  // Subtle idle personality moves anchored to current home (baseline, FI's I, or WILDAN's I)
  function playIdleMove() {
    if (document.hidden || !isHeroVisible || seqRunning || activeFlight || isHovered || isPointerNear) return;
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
    cyclePerch();
  });

  dot.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      cyclePerch();
    }
  });

  // Hover perk-up
  if (isFinePointer) {
    dotBody.addEventListener('pointerenter', () => {
      isHovered = true;
      dot.classList.add('is-awake');
      if (!seqRunning && !activeFlight) {
        const hy = homeY();
        sp.round.t = 1;
        sp.sx.t = 1.24;
        sp.sy.t = 0.8;
        sp.y.t = hy;
        blinkOnce(115);
        wakeLoop();
        setTimeout(() => {
          if (isHovered && !seqRunning && !activeFlight) {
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
      if (!seqRunning && !activeFlight && !isPointerNear) {
        resetToRest();
        setAwake(false);
      }
    });

    // Subtle perk-up when hovering anywhere over WILDAN FI.
    if (heroTitle) {
      heroTitle.addEventListener('pointerenter', () => {
        if (seqRunning || activeFlight || titlePerkCooldown) return;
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
          if (!seqRunning && !activeFlight) {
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

        if (!activeFlight) {
          sp.eyeX.t = nx * maxEye;
          sp.eyeY.t = ny * (maxEye * 0.72);
        }

        if (!seqRunning && !activeFlight && !isHovered) {
          sp.x.t = homeX() + nx * 10 * strength;
          sp.y.t = homeY() + Math.min(4, ny * 6 * strength) - strength * 3;
          sp.rot.t = nx * 11 * strength;
          sp.round.t = Math.min(0.92, (perchState !== 'baseline' ? 0.35 : 0) + strength * 0.9);
        }
        wakeLoop();
      } else if (isPointerNear) {
        isPointerNear = false;
        if (!seqRunning && !activeFlight && !isHovered) {
          resetToRest();
          setAwake(false);
        }
      }
    }, { passive: true });
  }

  // Recompute perch positions on resize and font load
  window.addEventListener('resize', schedulePerchRecalc, { passive: true });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(computePerchPositions);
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
    computePerchPositions();
    if (isHeroVisible && !document.hidden && !seqRunning && !activeFlight) {
      playIdleMove();
    }
  }, 1100);

  setPerchState('baseline');
  computePerchPositions();
  render();
  startIdleLoop();
})();
