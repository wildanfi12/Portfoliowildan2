(function () {
  'use strict';

  const WA_BASE = 'https://wa.me/6282250561757';
  const TOTAL_FRAMES = 96; // 4 seconds at 24fps (1 second per stage)
  const PLAY_DURATION_MS = 10000;
  const WAVE_BAR_COUNT = 96;

  const WAVE_PATTERN = [
    0.22, 0.36, 0.58, 0.42, 0.28, 0.66, 0.88, 0.52,
    0.34, 0.48, 0.72, 0.94, 0.60, 0.40, 0.54, 0.80,
    0.64, 0.30, 0.46, 0.74, 0.98, 0.76, 0.44, 0.58,
    0.86, 0.68, 0.36, 0.52, 0.90, 0.64, 0.38, 0.78,
    0.84, 0.56, 0.32, 0.66, 0.96, 0.70, 0.46, 0.60,
    0.82, 0.50, 0.34, 0.62, 0.78, 0.44, 0.28, 0.20,
    0.32, 0.54, 0.72, 0.46, 0.30, 0.64, 0.90, 0.58,
    0.38, 0.50, 0.76, 0.88, 0.54, 0.36, 0.62, 0.84,
    0.66, 0.34, 0.48, 0.70, 0.92, 0.74, 0.42, 0.56,
    0.80, 0.60, 0.32, 0.50, 0.86, 0.68, 0.40, 0.74,
    0.88, 0.54, 0.30, 0.64, 0.92, 0.66, 0.44, 0.58,
    0.76, 0.48, 0.32, 0.56, 0.68, 0.42, 0.26, 0.18
  ];

  const WORKFLOW_DATA = {
    video: {
      discipline: { en: 'Video & Reels', id: 'Video & Reels' },
      est: { en: 'Est. 24-48h Reels / 3-5d Commercial', id: 'Est. 24-48 jam Reels / 3-5 hr Komersial' },
      waText: {
        en: "Hi Wildan, I'd like to start a Video Editing / Reels project.",
        id: 'Halo Wildan, saya ingin diskusi proyek Video Editing / Reels.'
      },
      stages: [
        {
          num: '01',
          clipLabel: { en: 'Brief & Goals', id: 'Brief & Tujuan' },
          title: { en: 'Brief & Goals', id: 'Brief & Tujuan' },
          meta: { en: 'Day 1', id: 'Hari 1' },
          desc: {
            en: 'Share raw footage, brand kit, references, and platform goals via WhatsApp so pacing, scope, and delivery dates are locked upfront.',
            id: 'Kirim footage mentah, brand kit, referensi, dan target platform lewat WhatsApp agar ritme, ruang lingkup, serta jadwal tayang jelas sejak awal.'
          },
          input: {
            en: 'Raw footage, brand kit, reference links, and target platform (IG Reels, TikTok, YouTube).',
            id: 'Footage mentah, brand kit, link referensi, dan target platform (IG Reels, TikTok, YouTube).'
          },
          deliverables: {
            en: ['Locked creative brief', 'Shot and pacing notes', 'Delivery schedule'],
            id: ['Brief kreatif final', 'Catatan shot dan ritme', 'Jadwal pengiriman file']
          },
          tools: ['WhatsApp', 'Google Drive']
        },
        {
          num: '02',
          clipLabel: { en: 'Concept & Hook', id: 'Konsep & Hook' },
          title: { en: 'Concept & Hook', id: 'Konsep & Hook' },
          meta: { en: 'Within 12h', id: 'Dalam 12 jam' },
          desc: {
            en: 'Before full cutting begins, I map the opening 3-second hook, story beat, and music tempo so the first draft lands right on target.',
            id: 'Sebelum editing penuh dimulai, saya menyusun hook 3 detik pertama, alur cerita, dan tempo musik agar draf pertama langsung tepat sasaran.'
          },
          input: {
            en: 'Quick approval on the hook angle, headline text, and audio direction.',
            id: 'Persetujuan singkat untuk sudut hook, teks pembuka, dan arahan musik.'
          },
          deliverables: {
            en: ['3-second opening hook', 'Storyboard or pacing map', 'Audio and music direction'],
            id: ['Hook pembuka 3 detik', 'Peta ritme dan storyboard', 'Arahan musik dan audio']
          },
          tools: ['Notion', 'Premiere Pro']
        },
        {
          num: '03',
          clipLabel: { en: 'Production', id: 'Produksi' },
          title: { en: 'Production', id: 'Produksi' },
          meta: { en: '1-3 days', id: '1-3 hari' },
          desc: {
            en: 'A-roll and B-roll rhythm editing, kinetic captions, clean transitions, color grading, and crisp sound design tailored to retention.',
            id: 'Editing ritme A-roll dan B-roll, teks dinamis, transisi rapi, color grading, serta sound design yang dirancang untuk menjaga retensi penonton.'
          },
          input: {
            en: 'Optional mid-cut check-in if you want to adjust sequence order early.',
            id: 'Pengecekan pertengahan (opsional) bila ingin menyesuaikan urutan adegan lebih awal.'
          },
          deliverables: {
            en: ['A-roll and B-roll rhythm edit', 'Kinetic captions and motion', 'Color grade and SFX mix'],
            id: ['Edit ritme A-roll dan B-roll', 'Caption dinamis dan motion', 'Color grading dan mix SFX']
          },
          tools: ['Premiere Pro', 'After Effects', 'CapCut']
        },
        {
          num: '04',
          clipLabel: { en: 'Review & Delivery', id: 'Revisi & Final' },
          title: { en: 'Review & Delivery', id: 'Revisi & Final' },
          meta: { en: '2x Revisions', id: '2x Revisi' },
          desc: {
            en: 'Structured feedback by timestamp keeps polish fast. After final sign-off, you receive publish-ready masters for every required aspect ratio.',
            id: 'Masukan terstruktur per detik membuat proses polesan cepat. Setelah disetujui, Anda menerima file master siap tayang di setiap rasio yang dibutuhkan.'
          },
          input: {
            en: 'Timestamped revision notes consolidated in one message.',
            id: 'Catatan revisi berdasarkan detik video dalam satu pesan rapi.'
          },
          deliverables: {
            en: ['Up to 2 focused revisions', '9:16 and 16:9 master exports', 'Clean archival files'],
            id: ['Hingga 2 putaran revisi', 'Export master 9:16 dan 16:9', 'Arsip file final yang rapi']
          },
          tools: ['Frame Review', 'Google Drive']
        }
      ],
      subclips: [
        { startPct: 0, widthPct: 28, stageIdx: 0, en: 'Reference & Assets', id: 'Referensi & Aset' },
        { startPct: 22, widthPct: 30, stageIdx: 1, en: '3s Hook & Pacing', id: 'Hook 3 Detik & Ritme' },
        { startPct: 48, widthPct: 30, stageIdx: 2, en: 'Edit, Motion & SFX', id: 'Edit, Motion & SFX' },
        { startPct: 72, widthPct: 28, stageIdx: 3, en: 'Color & Master Export', id: 'Warna & Master Export' }
      ]
    },

    ai: {
      discipline: { en: 'AI Motion & UGC', id: 'AI Motion & UGC' },
      est: { en: 'Est. 2-5 days per campaign', id: 'Est. 2-5 hari per kampanye' },
      waText: {
        en: "Hi Wildan, I'd like to start an AI Motion / UGC campaign.",
        id: 'Halo Wildan, saya ingin diskusi proyek AI Motion / UGC.'
      },
      stages: [
        {
          num: '01',
          clipLabel: { en: 'Brief & Goals', id: 'Brief & Tujuan' },
          title: { en: 'Brief & Goals', id: 'Brief & Tujuan' },
          meta: { en: 'Day 1', id: 'Hari 1' },
          desc: {
            en: 'Send clean product photos, core selling points, and buyer persona so the AI talent, lighting mood, and ad angle feel authentic to your brand.',
            id: 'Kirim foto produk yang jelas, keunggulan utama, dan profil pembeli agar karakter AI, pencahayaan, dan sudut iklan terasa selaras dengan brand Anda.'
          },
          input: {
            en: 'Product photos, key USPs, target buyer persona, and campaign objective.',
            id: 'Foto produk, keunggulan utama (USP), target audiens, dan tujuan kampanye.'
          },
          deliverables: {
            en: ['Campaign angle brief', 'Talent and style profile', 'Aspect ratio specs'],
            id: ['Brief sudut kampanye', 'Profil karakter dan gaya visual', 'Spesifikasi rasio tayang']
          },
          tools: ['WhatsApp', 'Brand Kit']
        },
        {
          num: '02',
          clipLabel: { en: 'Concept & Hook', id: 'Konsep & Hook' },
          title: { en: 'Concept & Hook', id: 'Konsep & Hook' },
          meta: { en: 'Within 24h', id: 'Dalam 24 jam' },
          desc: {
            en: 'I draft natural UGC scripts, test hook variations, and build a visual keyframe lookbook before generating full video sequences.',
            id: 'Saya menyusun naskah UGC yang natural, opsi variasi hook, dan lookbook keyframe sebelum memulai proses generate video penuh.'
          },
          input: {
            en: 'Sign-off on the script wording, voice tone, and keyframe visual style.',
            id: 'Persetujuan naskah, karakter suara, dan gaya visual keyframe.'
          },
          deliverables: {
            en: ['UGC script and hook variants', 'Visual keyframe lookbook', 'Voice and tone lock'],
            id: ['Naskah UGC dan variasi hook', 'Lookbook keyframe visual', 'Penguncian suara dan nada bicara']
          },
          tools: ['Qwen', 'OpenArt', 'ElevenLabs']
        },
        {
          num: '03',
          clipLabel: { en: 'Production', id: 'Produksi' },
          title: { en: 'Production', id: 'Produksi' },
          meta: { en: '2-4 days', id: '2-4 hari' },
          desc: {
            en: 'Generating consistent AI motion shots, realistic product integration, tight lip-sync, and final compositing with clean sound design.',
            id: 'Pembuatan adegan AI motion yang konsisten, integrasi produk realistis, sinkronisasi bibir, serta komposit akhir dengan sound design yang rapi.'
          },
          input: {
            en: 'Keyframe preview confirmation before final motion renders.',
            id: 'Konfirmasi pratinjau keyframe sebelum render motion akhir.'
          },
          deliverables: {
            en: ['AI motion and product shots', 'Consistent character and lighting', 'Lip-sync and sound design'],
            id: ['Shot AI motion dan produk', 'Karakter dan cahaya konsisten', 'Lip-sync dan sound design']
          },
          tools: ['Higgsfield', 'Seedance', 'After Effects']
        },
        {
          num: '04',
          clipLabel: { en: 'Review & Delivery', id: 'Revisi & Final' },
          title: { en: 'Review & Delivery', id: 'Revisi & Final' },
          meta: { en: '2x Revisions', id: '2x Revisi' },
          desc: {
            en: 'Fine-tune ad hooks, pacing, and captions over two focused rounds, then export ready-to-launch ad masters and cutdowns.',
            id: 'Penyempurnaan hook iklan, ritme, dan subtitle dalam dua putaran terarah, lalu export file iklan master dan variasi cutdown siap pasang.'
          },
          input: {
            en: 'Ad-hook, subtitle, or pacing feedback compiled per timestamp.',
            id: 'Masukan terkait hook iklan, subtitle, atau pacing berdasarkan detik.'
          },
          deliverables: {
            en: ['Up to 2 revision rounds', 'Paid-ads ready exports', 'Hook variation cutdowns'],
            id: ['Hingga 2 putaran revisi', 'Export siap untuk iklan berbayar', 'Variasi cutdown hook']
          },
          tools: ['Premiere Pro', 'Google Drive']
        }
      ],
      subclips: [
        { startPct: 0, widthPct: 27, stageIdx: 0, en: 'Product & Persona', id: 'Produk & Persona' },
        { startPct: 23, widthPct: 30, stageIdx: 1, en: 'Script & Keyframes', id: 'Naskah & Keyframe' },
        { startPct: 47, widthPct: 33, stageIdx: 2, en: 'AI Gen & Compositing', id: 'AI Gen & Komposit' },
        { startPct: 74, widthPct: 26, stageIdx: 3, en: 'Ad Master & Cutdowns', id: 'Master Iklan & Variasi' }
      ]
    },

    design: {
      discipline: { en: 'Design & Web', id: 'Desain & Web' },
      est: { en: 'Est. 3-7 days depending on scope', id: 'Est. 3-7 hari sesuai ruang lingkup' },
      waText: {
        en: "Hi Wildan, I'd like to start a Graphic Design / Website project.",
        id: 'Halo Wildan, saya ingin diskusi proyek Desain Grafis / Website.'
      },
      stages: [
        {
          num: '01',
          clipLabel: { en: 'Brief & Goals', id: 'Brief & Tujuan' },
          title: { en: 'Brief & Goals', id: 'Brief & Tujuan' },
          meta: { en: 'Day 1', id: 'Hari 1' },
          desc: {
            en: 'Align on brand rules, message hierarchy, copy assets, and competitor benchmarks so the layout serves clear conversion or communication goals.',
            id: 'Penyelarasan identitas brand, hierarki pesan, materi teks, dan referensi agar desain maupun struktur web tepat sasaran secara visual dan fungsi.'
          },
          input: {
            en: 'Brand guidelines, final copy or outline, visual references, and goal.',
            id: 'Panduan brand, draf teks, referensi visual, dan tujuan halaman atau desain.'
          },
          deliverables: {
            en: ['Scope and sitemap lock', 'Visual direction board', 'Milestone plan'],
            id: ['Kunci ruang lingkup dan struktur', 'Papan arahan visual', 'Rencana jadwal kerja']
          },
          tools: ['WhatsApp', 'Figma']
        },
        {
          num: '02',
          clipLabel: { en: 'Concept & Hook', id: 'Konsep & Hook' },
          title: { en: 'Concept & Hook', id: 'Konsep & Hook' },
          meta: { en: 'Within 24h', id: 'Dalam 24 jam' },
          desc: {
            en: 'Establishing the hero wireframe or key visual composition, color tokens, typography scale, and core component system before scaling out.',
            id: 'Menentukan wireframe hero atau visual utama, palet warna, skala tipografi, serta struktur komponen sebelum produksi menyeluruh.'
          },
          input: {
            en: 'Feedback on layout hierarchy, spacing rhythm, and art direction.',
            id: 'Masukan pada hierarki layout, ritme spasi, dan arahan seni.'
          },
          deliverables: {
            en: ['Hero wireframe or key visual', 'Typography and color system', 'Component structure'],
            id: ['Wireframe hero atau key visual', 'Sistem tipografi dan warna', 'Struktur komponen']
          },
          tools: ['Figma', 'Affinity']
        },
        {
          num: '03',
          clipLabel: { en: 'Production', id: 'Produksi' },
          title: { en: 'Production', id: 'Produksi' },
          meta: { en: '2-5 days', id: '2-5 hari' },
          desc: {
            en: 'Crafting crisp social/brand artwork or building responsive landing pages with clean code, smooth interactions, and optimized visual assets.',
            id: 'Mengerjakan aset desain grafis atau membangun landing page responsif dengan kode bersih, interaksi halus, dan aset gambar teroptimasi.'
          },
          input: {
            en: 'Walkthrough of the live staging link or multi-slide design proof.',
            id: 'Tinjauan tautan pratinjau langsung atau bukti rangkaian desain.'
          },
          deliverables: {
            en: ['Responsive build or visual kit', 'Micro-interactions and motion', 'Asset optimization'],
            id: ['Build responsif atau kit visual', 'Mikro-interaksi dan animasi', 'Optimasi ukuran aset']
          },
          tools: ['Photoshop', 'Cursor', 'HTML/CSS/JS']
        },
        {
          num: '04',
          clipLabel: { en: 'Review & Delivery', id: 'Revisi & Final' },
          title: { en: 'Review & Delivery', id: 'Revisi & Final' },
          meta: { en: '2x Revisions', id: '2x Revisi' },
          desc: {
            en: 'Cross-device QA and final visual polish across desktop and mobile, followed by clean source handoff, print exports, or live deployment.',
            id: 'Pemeriksaan menyeluruh di desktop dan mobile serta polesan akhir, lalu serah terima file sumber rapi, file siap cetak, atau tayang langsung.'
          },
          input: {
            en: 'Final QA checklist notes covering desktop, tablet, and mobile.',
            id: 'Daftar catatan QA akhir untuk tampilan desktop, tablet, dan mobile.'
          },
          deliverables: {
            en: ['Up to 2 polish rounds', 'Production deploy or print files', 'Clean source handoff'],
            id: ['Hingga 2 putaran polesan', 'Deploy produksi atau file cetak', 'Serah terima source file rapi']
          },
          tools: ['GitHub', 'Google Drive']
        }
      ],
      subclips: [
        { startPct: 0, widthPct: 26, stageIdx: 0, en: 'Brand Audit & Sitemap', id: 'Audit Brand & Struktur' },
        { startPct: 24, widthPct: 27, stageIdx: 1, en: 'Wireframe & Art Dir', id: 'Wireframe & Arahan' },
        { startPct: 49, widthPct: 32, stageIdx: 2, en: 'Visual Craft & Build', id: 'Desain & Pengembangan' },
        { startPct: 75, widthPct: 25, stageIdx: 3, en: 'QA & Final Handoff', id: 'QA & Serah Terima' }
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
    const rulerEl = section.querySelector('.process-ruler');
    const laneV2El = document.getElementById('process-lane-v2');
    const waveformEl = document.getElementById('process-waveform');
    const handleEl = document.getElementById('process-playhead-handle');
    const timecodeEl = document.getElementById('process-timecode');
    const playBtn = document.getElementById('process-play-btn');
    const playLabelEl = document.getElementById('process-play-label');
    const playIconEl = document.getElementById('process-play-icon');
    const pauseIconEl = document.getElementById('process-pause-icon');

    const disciplineLabelEl = document.getElementById('process-discipline-label');
    const estEl = document.getElementById('process-est-duration');
    const monitorGridEl = section.querySelector('.process-monitor-grid');
    const stageNumEl = document.getElementById('process-stage-num');
    const stageMetaEl = document.getElementById('process-stage-meta');
    const stageTitleEl = document.getElementById('process-stage-title');
    const stageDescEl = document.getElementById('process-stage-desc');
    const stepCounterEl = document.getElementById('process-step-counter');
    const prevBtn = document.getElementById('process-prev-btn');
    const nextBtn = document.getElementById('process-next-btn');
    const bpInputEl = document.getElementById('process-bp-input');
    const bpListEl = document.getElementById('process-bp-list');
    const bpToolsEl = document.getElementById('process-bp-tools');
    const waCtaEl = document.getElementById('process-wa-cta');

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

    // Build procedural A1 waveform bars once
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

    let subclipEls = [];

    function renderSubclips(scopeData, lang) {
      if (!laneV2El) return;
      laneV2El.innerHTML = '';
      subclipEls = scopeData.subclips.map(function (clip, idx) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'process-subclip ' + (idx % 2 === 0 ? 'is-row-a' : 'is-row-b');
        btn.style.left = clip.startPct + '%';
        btn.style.width = clip.widthPct + '%';
        btn.dataset.startPct = String(clip.startPct);
        btn.dataset.endPct = String(clip.startPct + clip.widthPct);
        btn.dataset.stageIdx = String(clip.stageIdx);
        btn.setAttribute('aria-label', clip[lang]);
        const span = document.createElement('span');
        span.className = 'process-subclip-label';
        span.textContent = clip[lang];
        btn.appendChild(span);
        btn.addEventListener('click', function () {
          if (didDragMove) return;
          hasUserInteracted = true;
          stopIntro();
          stopPlayback();
          const targetCenter = clip.startPct + clip.widthPct * 0.5;
          setPlayhead(Math.max(0, Math.min(100, targetCenter)));
        });
        laneV2El.appendChild(btn);
        return btn;
      });
    }

    function updateClipLabels(scopeData, lang) {
      clipButtons.forEach(function (btn, idx) {
        const stage = scopeData.stages[idx];
        if (!stage) return;
        const labelEl = btn.querySelector('.process-clip-title');
        if (labelEl) labelEl.textContent = stage.clipLabel[lang];
      });
    }

    function triggerMonitorTransition() {
      if (prefersReducedMotion || !monitorGridEl) return;
      monitorGridEl.classList.add('is-updating');
      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () {
          monitorGridEl.classList.remove('is-updating');
        });
      });
    }

    function updateMonitor(stageIdx, forceTransition) {
      const lang = getLang();
      const scopeData = WORKFLOW_DATA[currentScope];
      const stage = scopeData.stages[stageIdx];
      if (!stage) return;

      const scopeOrLangChanged = lastRenderedScope !== currentScope || lastRenderedLang !== lang;
      if (scopeOrLangChanged) {
        updateClipLabels(scopeData, lang);
        renderSubclips(scopeData, lang);
        if (disciplineLabelEl) disciplineLabelEl.textContent = scopeData.discipline[lang];
        if (estEl) estEl.textContent = scopeData.est[lang];
        if (waCtaEl) {
          const waHref = WA_BASE + '?text=' + encodeURIComponent(scopeData.waText[lang]);
          waCtaEl.setAttribute('href', waHref);
        }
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
      if (stepCounterEl) stepCounterEl.textContent = pad2(stageIdx + 1) + ' / 04';
      if (bpInputEl) bpInputEl.textContent = stage.input[lang];

      if (bpListEl) {
        bpListEl.innerHTML = '';
        stage.deliverables[lang].forEach(function (itemText) {
          const li = document.createElement('li');
          li.className = 'process-bp-item is-checked';
          const mark = document.createElement('span');
          mark.className = 'process-bp-check';
          mark.setAttribute('aria-hidden', 'true');
          const txt = document.createElement('span');
          txt.textContent = itemText;
          li.appendChild(mark);
          li.appendChild(txt);
          bpListEl.appendChild(li);
        });
      }

      if (bpToolsEl) {
        bpToolsEl.innerHTML = '';
        stage.tools.forEach(function (toolName) {
          const chip = document.createElement('span');
          chip.className = 'process-tool-chip';
          chip.textContent = toolName;
          bpToolsEl.appendChild(chip);
        });
      }

      if (prevBtn) prevBtn.disabled = stageIdx <= 0;
      if (nextBtn) nextBtn.disabled = stageIdx >= 3;

      clipButtons.forEach(function (btn, idx) {
        const isActive = idx === stageIdx;
        const isDone = idx < stageIdx;
        btn.classList.toggle('is-active', isActive);
        btn.classList.toggle('is-done', isDone);
        btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });

      if (forceTransition) triggerMonitorTransition();
    }

    function updatePlayButtonUI() {
      playBtn.setAttribute('aria-pressed', isPlaying ? 'true' : 'false');
      playBtn.classList.toggle('is-playing', isPlaying);
      if (playIconEl) playIconEl.style.display = isPlaying ? 'none' : 'block';
      if (pauseIconEl) pauseIconEl.style.display = isPlaying ? 'block' : 'none';
      if (playLabelEl) {
        playLabelEl.textContent = isPlaying
          ? getUI('processPause', 'Pause')
          : getUI('processPlay', 'Play Sequence');
      }
    }

    function setPlayhead(pct, forceMonitor) {
      currentPct = Math.max(0, Math.min(100, pct));
      lanesEl.style.setProperty('--playhead', currentPct.toFixed(3) + '%');
      timecodeEl.textContent = formatTimecode(currentPct);

      const newStageIdx = Math.min(3, Math.floor(currentPct / 25));
      const lang = getLang();
      const stageData = WORKFLOW_DATA[currentScope].stages[newStageIdx];

      handleEl.setAttribute('aria-valuenow', String(Math.round(currentPct)));
      handleEl.setAttribute(
        'aria-valuetext',
        (lang === 'id' ? 'Tahap ' : 'Stage ') + stageData.num + ': ' + stageData.title[lang]
      );

      // Highlight waveform bars up to playhead
      for (let i = 0; i < waveBars.length; i++) {
        const barPct = ((i + 0.5) / waveBars.length) * 100;
        waveBars[i].classList.toggle('is-played', barPct <= currentPct);
      }

      // Highlight intersecting V2 sub-clips
      for (let j = 0; j < subclipEls.length; j++) {
        const el = subclipEls[j];
        const s = parseFloat(el.dataset.startPct || '0');
        const e = parseFloat(el.dataset.endPct || '0');
        el.classList.toggle('is-intersecting', currentPct >= s && currentPct <= e);
      }

      if (newStageIdx !== activeStageIdx || forceMonitor) {
        const shouldAnimate = activeStageIdx !== -1 && !forceMonitor;
        activeStageIdx = newStageIdx;
        updateMonitor(newStageIdx, shouldAnimate);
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
      if (rect.width <= 0) return currentPct;
      return Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    }

    // Scope switching
    scopeButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const nextScope = btn.dataset.scope;
        if (!nextScope || !WORKFLOW_DATA[nextScope] || nextScope === currentScope) return;
        hasUserInteracted = true;
        stopIntro();
        stopPlayback();
        currentScope = nextScope;
        updateMonitor(activeStageIdx < 0 ? 0 : activeStageIdx, true);
        setPlayhead(currentPct, false);
      });
    });

    // Transport buttons
    playBtn.addEventListener('click', togglePlayback);
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        jumpToStage(activeStageIdx - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        jumpToStage(activeStageIdx + 1);
      });
    }

    // Pointer scrubbing across lanes and ruler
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

      const startedOnClip = Boolean(e.target.closest('.process-clip, .process-subclip'));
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
      // Reset didDragMove after click event fires on the same turn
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

    // Keep ruler clicks responsive if user clicks directly
    if (rulerEl) {
      rulerEl.addEventListener('click', function (e) {
        if (didDragMove) return;
        hasUserInteracted = true;
        stopIntro();
        stopPlayback();
        setPlayhead(pctFromClientX(e.clientX));
      });
    }

    // V1 clip click navigation
    clipButtons.forEach(function (btn, idx) {
      btn.addEventListener('click', function () {
        if (didDragMove) return;
        jumpToStage(idx);
      });
    });

    // Keyboard scrubbing on playhead handle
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
        jumpToStage(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        jumpToStage(3);
      } else if (e.key === ' ' || e.key === 'Spacebar') {
        e.preventDefault();
        togglePlayback();
      }
    });

    // Re-render copy on language change
    window.addEventListener('portfolioLangChange', function () {
      updateMonitor(activeStageIdx < 0 ? 0 : activeStageIdx, false);
      setPlayhead(currentPct, false);
      updatePlayButtonUI();
    });

    // Initial paint
    updatePlayButtonUI();
    setPlayhead(prefersReducedMotion ? 12.5 : 0, true);

    // One-shot glide to 12.5% when section enters viewport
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
