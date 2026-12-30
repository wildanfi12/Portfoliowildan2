(function () {
  'use strict';

  const TOTAL_FRAMES = 96; // 4 seconds at 24fps (1 second per stage)
  const PLAY_DURATION_MS = 10000;
  const WAVE_BAR_COUNT = 84;
  const PLAYHEAD_INSET_PX = 9;

  const WAVE_PATTERN = [
    0.22, 0.36, 0.58, 0.42, 0.28, 0.66, 0.88, 0.52,
    0.34, 0.48, 0.72, 0.94, 0.60, 0.40, 0.54, 0.80,
    0.64, 0.30, 0.46, 0.74, 0.96, 0.76, 0.44, 0.58,
    0.86, 0.68, 0.36, 0.52, 0.90, 0.64, 0.38, 0.78,
    0.84, 0.56, 0.32, 0.66, 0.94, 0.70, 0.46, 0.60,
    0.82, 0.50, 0.34, 0.62, 0.78, 0.44, 0.28, 0.20,
    0.32, 0.54, 0.72, 0.46, 0.30, 0.64, 0.90, 0.58,
    0.38, 0.50, 0.76, 0.88, 0.54, 0.36, 0.62, 0.84,
    0.66, 0.34, 0.48, 0.70, 0.92, 0.74, 0.42, 0.56,
    0.80, 0.60, 0.32, 0.50, 0.86, 0.68, 0.40, 0.74,
    0.88, 0.54, 0.30, 0.64
  ];

  const WORKFLOW_DATA = {
    video: {
      stages: [
        {
          num: '01',
          clipLabel: { en: 'Brief & Goals', id: 'Brief & Tujuan' },
          title: { en: 'Brief & Goals', id: 'Brief & Tujuan' },
          meta: { en: 'Day 1', id: 'Hari 1' },
          desc: {
            en: 'Share raw footage, brand kit, references, and platform goals so pacing and scope stay clear upfront.',
            id: 'Kirim footage, brand kit, referensi, dan target platform agar ritme serta ruang lingkup jelas sejak awal.'
          }
        },
        {
          num: '02',
          clipLabel: { en: 'Concept & Hook', id: 'Konsep & Hook' },
          title: { en: 'Concept & Hook', id: 'Konsep & Hook' },
          meta: { en: 'Within 12h', id: 'Dalam 12 jam' },
          desc: {
            en: 'Mapping the opening 3-second hook, story beat, and music tempo before full editing begins.',
            id: 'Menyusun hook 3 detik pertama, alur cerita, dan tempo musik sebelum editing penuh dimulai.'
          }
        },
        {
          num: '03',
          clipLabel: { en: 'Production', id: 'Produksi' },
          title: { en: 'Production', id: 'Produksi' },
          meta: { en: '1-3 days', id: '1-3 hari' },
          desc: {
            en: 'Rhythm cutting, kinetic captions, clean transitions, color grade, and crisp SFX tailored for retention.',
            id: 'Editing ritme, teks dinamis, transisi rapi, color grading, serta SFX yang dirancang menjaga retensi.'
          }
        },
        {
          num: '04',
          clipLabel: { en: 'Review & Delivery', id: 'Revisi & Final' },
          title: { en: 'Review & Delivery', id: 'Revisi & Final' },
          meta: { en: '2x Revisions', id: '2x Revisi' },
          desc: {
            en: 'Timestamped polish over two rounds, followed by publish-ready masters for every aspect ratio.',
            id: 'Revisi terarah hingga dua putaran, dilanjutkan file master siap tayang di semua rasio platform.'
          }
        }
      ]
    },

    ai: {
      stages: [
        {
          num: '01',
          clipLabel: { en: 'Brief & Goals', id: 'Brief & Tujuan' },
          title: { en: 'Brief & Goals', id: 'Brief & Tujuan' },
          meta: { en: 'Day 1', id: 'Hari 1' },
          desc: {
            en: 'Product visuals, core selling points, and buyer persona aligned so tone and ad angle fit your brand.',
            id: 'Foto produk, keunggulan utama, dan target pembeli diselaraskan agar gaya iklan sesuai identitas brand.'
          }
        },
        {
          num: '02',
          clipLabel: { en: 'Concept & Hook', id: 'Konsep & Hook' },
          title: { en: 'Concept & Hook', id: 'Konsep & Hook' },
          meta: { en: 'Within 24h', id: 'Dalam 24 jam' },
          desc: {
            en: 'Natural UGC scripts, hook variations, and keyframe direction locked before full video generation.',
            id: 'Naskah UGC natural, variasi hook, dan arahan keyframe dikunci sebelum proses produksi penuh.'
          }
        },
        {
          num: '03',
          clipLabel: { en: 'Production', id: 'Produksi' },
          title: { en: 'Production', id: 'Produksi' },
          meta: { en: '2-4 days', id: '2-4 hari' },
          desc: {
            en: 'Consistent AI motion shots, realistic product integration, tight lip-sync, and final sound mix.',
            id: 'Adegan AI motion konsisten, integrasi produk realistis, sinkronisasi bibir, dan mixing audio akhir.'
          }
        },
        {
          num: '04',
          clipLabel: { en: 'Review & Delivery', id: 'Revisi & Final' },
          title: { en: 'Review & Delivery', id: 'Revisi & Final' },
          meta: { en: '2x Revisions', id: '2x Revisi' },
          desc: {
            en: 'Two focused polish rounds on hooks and pacing, then ad-ready exports and variation cutdowns.',
            id: 'Dua putaran revisi hook dan ritme, lalu file iklan master serta variasi cutdown siap tayang.'
          }
        }
      ]
    },

    design: {
      stages: [
        {
          num: '01',
          clipLabel: { en: 'Brief & Brand', id: 'Brief & Brand' },
          title: { en: 'Brief & Brand', id: 'Brief & Brand' },
          meta: { en: 'Day 1', id: 'Hari 1' },
          desc: {
            en: 'Aligning brand identity, campaign message, references, and format sizes before any visual exploration.',
            id: 'Penyelarasan identitas brand, pesan kampanye, referensi, dan ukuran desain sebelum eksplorasi visual.'
          }
        },
        {
          num: '02',
          clipLabel: { en: 'Visual Direction', id: 'Arahan Visual' },
          title: { en: 'Visual Direction', id: 'Arahan Visual' },
          meta: { en: 'Within 24h', id: 'Dalam 24 jam' },
          desc: {
            en: 'Locking the key visual concept, layout grid, color balance, and typography hierarchy early.',
            id: 'Menentukan konsep visual utama, komposisi grid, keseimbangan warna, dan hierarki tipografi sejak awal.'
          }
        },
        {
          num: '03',
          clipLabel: { en: 'Design & Layout', id: 'Desain & Layout' },
          title: { en: 'Design & Layout', id: 'Desain & Layout' },
          meta: { en: '1-3 days', id: '1-3 hari' },
          desc: {
            en: 'Crafting sharp social campaigns, carousels, branding collateral, or print layouts with consistent polish.',
            id: 'Eksekusi desain kampanye sosial, carousel, materi branding, atau layout cetak dengan hasil konsisten.'
          }
        },
        {
          num: '04',
          clipLabel: { en: 'Revision & Files', id: 'Revisi & File Final' },
          title: { en: 'Revision & Files', id: 'Revisi & File Final' },
          meta: { en: '2x Revisions', id: '2x Revisi' },
          desc: {
            en: 'Up to two focused revision rounds followed by high-resolution digital and print-ready exports.',
            id: 'Hingga dua putaran revisi terarah dilanjutkan pengiriman file resolusi tinggi siap digital dan cetak.'
          }
        }
      ]
    },

    web: {
      stages: [
        {
          num: '01',
          clipLabel: { en: 'Scope & Sitemap', id: 'Riset & Struktur' },
          title: { en: 'Scope & Sitemap', id: 'Riset & Struktur' },
          meta: { en: 'Day 1', id: 'Hari 1' },
          desc: {
            en: 'Defining website goals, page structure, content flow, and key conversion actions before wireframing.',
            id: 'Menentukan tujuan website, struktur halaman, alur konten, dan fokus konversi sebelum tahap wireframe.'
          }
        },
        {
          num: '02',
          clipLabel: { en: 'Wireframe & UI', id: 'Wireframe & UI' },
          title: { en: 'Wireframe & UI', id: 'Wireframe & UI' },
          meta: { en: '1-2 days', id: '1-2 hari' },
          desc: {
            en: 'Designing responsive layouts, typography scale, visual system, and interactive states for desktop and mobile.',
            id: 'Merancang layout responsif, skala tipografi, sistem visual, dan interaksi untuk desktop maupun mobile.'
          }
        },
        {
          num: '03',
          clipLabel: { en: 'Development', id: 'Pengembangan' },
          title: { en: 'Development', id: 'Pengembangan' },
          meta: { en: '2-5 days', id: '2-5 hari' },
          desc: {
            en: 'Building fast, clean responsive pages with smooth motion, SEO metadata, and optimized media assets.',
            id: 'Membangun halaman responsif yang cepat dan rapi dengan animasi halus, metadata SEO, dan aset teroptimasi.'
          }
        },
        {
          num: '04',
          clipLabel: { en: 'QA & Launch', id: 'Uji Coba & Tayang' },
          title: { en: 'QA & Launch', id: 'Uji Coba & Tayang' },
          meta: { en: '2x Revisions', id: '2x Revisi' },
          desc: {
            en: 'Cross-device QA, speed checks, and final polish before connecting your domain and launching live.',
            id: 'Pengujian lintas perangkat, pengecekan kecepatan, dan polesan akhir sebelum tayang langsung di domain Anda.'
          }
        }
      ]
    }
  };

  function getLang() {
    if (typeof window.getPortfolioLang === 'function') {
      return window.getPortfolioLang() === 'id' ? 'id' : 'en';
    }
    return document.documentElement.lang === 'id' ? 'id' : 'en';
  }

  function getUI(key, fallback) {
    if (typeof window.getPortfolioUIText === 'function') {
      const val = window.getPortfolioUIText(key);
      if (val && val !== key) return val;
    }
    return fallback;
  }

  function pad2(n) {
    return String(Math.max(0, Math.floor(n))).padStart(2, '0');
  }

  function formatTimecode(pct) {
    const clamped = Math.max(0, Math.min(100, pct));
    const totalFrames = Math.round((clamped / 100) * TOTAL_FRAMES);
    const secs = Math.floor(totalFrames / 24);
    const frames = totalFrames % 24;
    return 'TC 00:00:' + pad2(secs) + ':' + pad2(frames);
  }

  function initProcessTimeline() {
    const section = document.getElementById('process');
    if (!section) return;

    const lanesEl = document.getElementById('process-lanes');
    const waveformEl = document.getElementById('process-waveform');
    const handleEl = document.getElementById('process-playhead-handle');
    const timecodeEl = document.getElementById('process-timecode');
    const playBtn = document.getElementById('process-play-btn');
    const playLabelEl = document.getElementById('process-play-label');
    const playIconEl = document.getElementById('process-play-icon');
    const pauseIconEl = document.getElementById('process-pause-icon');

    const readoutCopyEl = section.querySelector('.process-readout-copy');
    const stageNumEl = document.getElementById('process-stage-num');
    const stageMetaEl = document.getElementById('process-stage-meta');
    const stageTitleEl = document.getElementById('process-stage-title');
    const stageDescEl = document.getElementById('process-stage-desc');

    const scopeButtons = Array.prototype.slice.call(section.querySelectorAll('.process-scope-btn'));
    const clipButtons = Array.prototype.slice.call(section.querySelectorAll('.process-clip'));

    if (!lanesEl || !handleEl || !timecodeEl || !playBtn) return;

    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let currentScope = 'video';
    let currentPct = prefersReducedMotion ? 12.5 : 0;
    let activeStageIdx = -1;
    let lastRenderedScope = '';
    let lastRenderedLang = '';
    let isPlaying = false;
    let isDragging = false;
    let hasUserInteracted = false;
    let rafId = null;
    let lastFrameTs = 0;
    let introRafId = null;

    // Build slender A1 waveform bars once
    const waveBars = [];
    if (waveformEl) {
      waveformEl.innerHTML = '';
      for (let i = 0; i < WAVE_BAR_COUNT; i++) {
        const bar = document.createElement('span');
        bar.className = 'process-wave-bar';
        const amp = WAVE_PATTERN[i % WAVE_PATTERN.length];
        bar.style.setProperty('--bar-h', Math.round(amp * 100) + '%');
        waveformEl.appendChild(bar);
        waveBars.push(bar);
      }
    }

    function updateClipLabels(scopeData, lang) {
      clipButtons.forEach(function (btn, idx) {
        const stage = scopeData.stages[idx];
        if (!stage) return;
        const labelEl = btn.querySelector('.process-clip-title');
        if (labelEl) labelEl.textContent = stage.clipLabel[lang];
      });
    }

    function triggerReadoutTransition() {
      if (prefersReducedMotion || !readoutCopyEl) return;
      readoutCopyEl.classList.add('is-updating');
      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () {
          readoutCopyEl.classList.remove('is-updating');
        });
      });
    }

    function updateReadout(stageIdx, forceTransition) {
      const lang = getLang();
      const scopeData = WORKFLOW_DATA[currentScope];
      const stage = scopeData.stages[stageIdx];
      if (!stage) return;

      if (lastRenderedScope !== currentScope || lastRenderedLang !== lang) {
        updateClipLabels(scopeData, lang);
        scopeButtons.forEach(function (btn) {
          const active = btn.dataset.scope === currentScope;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        lastRenderedScope = currentScope;
        lastRenderedLang = lang;
      }

      if (stageNumEl) stageNumEl.textContent = stage.num;
      if (stageMetaEl) stageMetaEl.textContent = stage.meta[lang];
      if (stageTitleEl) stageTitleEl.textContent = stage.title[lang];
      if (stageDescEl) stageDescEl.textContent = stage.desc[lang];

      clipButtons.forEach(function (btn, idx) {
        const isActive = idx === stageIdx;
        const isDone = idx < stageIdx;
        btn.classList.toggle('is-active', isActive);
        btn.classList.toggle('is-done', isDone);
        btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });

      if (forceTransition) triggerReadoutTransition();
    }

    function updatePlayButtonUI() {
      playBtn.setAttribute('aria-pressed', isPlaying ? 'true' : 'false');
      playBtn.classList.toggle('is-playing', isPlaying);
      if (playIconEl) playIconEl.style.display = isPlaying ? 'none' : 'block';
      if (pauseIconEl) pauseIconEl.style.display = isPlaying ? 'block' : 'none';
      if (playLabelEl) {
        playLabelEl.textContent = isPlaying
          ? getUI('processPause', 'Pause')
          : getUI('processPlay', 'Play');
      }
    }

    function setPlayhead(pct, forceReadout) {
      currentPct = Math.max(0, Math.min(100, pct));
      const ratio = currentPct / 100;
      lanesEl.style.setProperty('--playhead-ratio', ratio.toFixed(5));
      timecodeEl.textContent = formatTimecode(currentPct);

      const newStageIdx = Math.min(3, Math.floor(currentPct / 25));
      const lang = getLang();
      const stageData = WORKFLOW_DATA[currentScope].stages[newStageIdx];

      handleEl.setAttribute('aria-valuenow', String(Math.round(currentPct)));
      handleEl.setAttribute(
        'aria-valuetext',
        (lang === 'id' ? 'Tahap ' : 'Stage ') + stageData.num + ': ' + stageData.title[lang]
      );

      for (let i = 0; i < waveBars.length; i++) {
        const barPct = (i / (waveBars.length - 1)) * 100;
        waveBars[i].classList.toggle('is-played', barPct <= currentPct + 0.01);
      }

      if (newStageIdx !== activeStageIdx || forceReadout) {
        const shouldAnimate = activeStageIdx !== -1 && !forceReadout;
        activeStageIdx = newStageIdx;
        updateReadout(newStageIdx, shouldAnimate);
      }
    }

    function stopIntro() {
      if (introRafId !== null) {
        window.cancelAnimationFrame(introRafId);
        introRafId = null;
      }
    }

    function stopPlayback() {
      if (!isPlaying) return;
      isPlaying = false;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      updatePlayButtonUI();
    }

    function tickPlayback(ts) {
      if (!isPlaying) return;
      if (!lastFrameTs) lastFrameTs = ts;
      const dt = ts - lastFrameTs;
      lastFrameTs = ts;

      const nextPct = currentPct + (dt / PLAY_DURATION_MS) * 100;
      if (nextPct >= 100) {
        setPlayhead(100);
        stopPlayback();
        return;
      }
      setPlayhead(nextPct);
      rafId = window.requestAnimationFrame(tickPlayback);
    }

    function togglePlayback() {
      hasUserInteracted = true;
      stopIntro();
      if (isPlaying) {
        stopPlayback();
        return;
      }
      if (currentPct >= 99.5) {
        setPlayhead(0);
      }
      isPlaying = true;
      lastFrameTs = 0;
      updatePlayButtonUI();
      rafId = window.requestAnimationFrame(tickPlayback);
    }

    function jumpToStage(idx) {
      const clampedIdx = Math.max(0, Math.min(3, idx));
      hasUserInteracted = true;
      stopIntro();
      stopPlayback();
      setPlayhead(clampedIdx * 25 + 12.5);
    }

    function pctFromClientX(clientX) {
      const rect = lanesEl.getBoundingClientRect();
      const usable = rect.width - PLAYHEAD_INSET_PX * 2;
      if (usable <= 0) return currentPct;
      return Math.max(0, Math.min(100, ((clientX - rect.left - PLAYHEAD_INSET_PX) / usable) * 100));
    }

    scopeButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const nextScope = btn.dataset.scope;
        if (!nextScope || !WORKFLOW_DATA[nextScope] || nextScope === currentScope) return;
        hasUserInteracted = true;
        stopIntro();
        stopPlayback();
        currentScope = nextScope;
        updateReadout(activeStageIdx < 0 ? 0 : activeStageIdx, true);
        setPlayhead(currentPct, false);
      });
    });

    playBtn.addEventListener('click', togglePlayback);

    let pointerStartX = 0;
    let didDragMove = false;
    let activePointerId = null;

    function onPointerDown(e) {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      hasUserInteracted = true;
      stopIntro();
      stopPlayback();

      activePointerId = e.pointerId;
      pointerStartX = e.clientX;
      didDragMove = false;
      isDragging = true;
      lanesEl.classList.add('is-scrubbing');

      const startedOnClip = Boolean(e.target.closest('.process-clip'));
      if (!startedOnClip) {
        setPlayhead(pctFromClientX(e.clientX));
      }

      if (lanesEl.setPointerCapture) {
        try {
          lanesEl.setPointerCapture(e.pointerId);
        } catch (err) {}
      }
    }

    function onPointerMove(e) {
      if (!isDragging || e.pointerId !== activePointerId) return;
      if (Math.abs(e.clientX - pointerStartX) > 4) {
        didDragMove = true;
      }
      if (didDragMove) {
        setPlayhead(pctFromClientX(e.clientX));
      }
    }

    function onPointerEnd(e) {
      if (!isDragging || e.pointerId !== activePointerId) return;
      isDragging = false;
      activePointerId = null;
      lanesEl.classList.remove('is-scrubbing');
      if (lanesEl.releasePointerCapture) {
        try {
          lanesEl.releasePointerCapture(e.pointerId);
        } catch (err) {}
      }
      if (didDragMove) {
        window.setTimeout(function () {
          didDragMove = false;
        }, 0);
      }
    }

    lanesEl.addEventListener('pointerdown', onPointerDown);
    lanesEl.addEventListener('pointermove', onPointerMove);
    lanesEl.addEventListener('pointerup', onPointerEnd);
    lanesEl.addEventListener('pointercancel', onPointerEnd);

    clipButtons.forEach(function (btn, idx) {
      btn.addEventListener('click', function () {
        if (didDragMove) return;
        jumpToStage(idx);
      });
    });

    handleEl.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        hasUserInteracted = true;
        stopIntro();
        stopPlayback();
        if (e.shiftKey) {
          setPlayhead(currentPct + 5);
        } else {
          jumpToStage(activeStageIdx + 1);
        }
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        hasUserInteracted = true;
        stopIntro();
        stopPlayback();
        if (e.shiftKey) {
          setPlayhead(currentPct - 5);
        } else {
          jumpToStage(activeStageIdx - 1);
        }
      } else if (e.key === 'Home') {
        e.preventDefault();
        hasUserInteracted = true;
        stopIntro();
        stopPlayback();
        setPlayhead(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        hasUserInteracted = true;
        stopIntro();
        stopPlayback();
        setPlayhead(100);
      } else if (e.key === ' ' || e.key === 'Spacebar') {
        e.preventDefault();
        togglePlayback();
      }
    });

    window.addEventListener('portfolioLangChange', function () {
      updateReadout(activeStageIdx < 0 ? 0 : activeStageIdx, false);
      setPlayhead(currentPct, false);
      updatePlayButtonUI();
    });

    updatePlayButtonUI();
    setPlayhead(prefersReducedMotion ? 12.5 : 0, true);

    if (!prefersReducedMotion && 'IntersectionObserver' in window) {
      let didRunIntro = false;
      const io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting || didRunIntro || hasUserInteracted) return;
          didRunIntro = true;
          io.disconnect();

          const startTs = performance.now();
          const startPct = currentPct;
          const targetPct = 12.5;
          const duration = 680;

          function stepIntro(now) {
            if (hasUserInteracted) {
              introRafId = null;
              return;
            }
            const t = Math.min(1, (now - startTs) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            setPlayhead(startPct + (targetPct - startPct) * eased);
            if (t < 1) {
              introRafId = window.requestAnimationFrame(stepIntro);
            } else {
              introRafId = null;
            }
          }

          introRafId = window.requestAnimationFrame(stepIntro);
        });
      }, { threshold: 0.25 });

      io.observe(section);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initProcessTimeline);
  } else {
    initProcessTimeline();
  }
})();
