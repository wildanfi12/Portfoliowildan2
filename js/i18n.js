/* ==========================================================================
   WILDAN PORTFOLIO — BILINGUAL LANGUAGE SYSTEM (ID / EN)
   Full Bahasa Indonesia & Full English Switcher
   ========================================================================== */
(function () {
  const I18N_UI = {
    en: {
      pageTitle: 'Wildan — Creative Designer, Video Editor & AI Creator',
      skipLink: 'Skip to main content',
      navHome: 'Home',
      navPortfolio: 'Portfolio',
      navFaq: 'FAQ',
      navContact: 'Contact',
      navMenu: 'Menu',
      navClose: 'Close',
      heroScopeLine: 'Video Editing · AI UGC & Motion · Graphic Design · YouTube · Website',
      heroRoleSub: 'Creative Designer, Video Editor & AI Creator · 500+ projects delivered',
      heroAvailability: 'Available for Freelance & Remote',
      heroCtaTalk: 'Message on WhatsApp',
      heroCtaWork: 'View Selected Work',
      heroCtaCv: 'Download CV',
      heroFlipTitle: 'Show next photo',
      pill1: 'Content Creator',
      pill2: 'Video Editor',
      pill3: 'Social Media Specialist',
      pill4: 'Graphic Designer',
      pill5: 'Motion Designer',
      pill6: 'AI Creative',
      portfolioEyebrow: 'Portfolio',
      portfolioTitle: 'Selected Work',
      portfolioDesc: 'Explore projects across Video Editing, AI UGC, AI Motion, Graphic Design, YouTube, and Web & Landing Pages.',
      filterAll: 'All Projects',
      filterVideo: 'Video Editing',
      filterAiUgc: 'AI UGC Videos',
      filterAiMotion: 'AI Motion Videos',
      filterDesign: 'Graphic Design',
      filterYoutube: 'YouTube',
      filterWeb: 'Website & Landing Pages',
      servicesEyebrow: 'Services',
      servicesTitle: 'What we do best',
      whatIDo: 'WHAT I DO',
      focusLabel: 'Focus:',
      srv1Title: 'Video Editing',
      srv1Desc: 'Editing Reels, TikTok, commercial videos, and podcast production.',
      srv1Text: 'I create engaging short-form and long-form video content for social media, brands, and digital campaigns. My work includes cutting and pacing, storytelling, transitions, sound design, color correction, subtitles, product videos, promotional content, and social media reels.',
      srv1Focus: 'Editing Reels · TikTok · Commercial · Podcast',
      srv1Link: 'View video works',
      srv2Title: 'AI UGC Videos',
      srv2Desc: 'AI influencer, testimonial, and high-converting product UGC video creatives.',
      srv2Text: 'I create high-converting AI UGC video campaigns using realistic AI digital avatars, synthetic influencer testimonials, and product reviews designed to build credibility and drive engagement on TikTok, Reels, and Meta Ads.',
      srv2Focus: 'AI Influencer · Testimonial · Product UGC · Social Proof',
      srv2Link: 'View AI UGC works',
      srv3Title: 'AI Motion Videos',
      srv3Desc: 'Image-to-video, AI cinematic storytelling, and AI-driven product animation.',
      srv3Text: 'I produce dynamic motion visuals combining leading generative AI video models (Higgsfield, Seedance, Google Flow Labs, OpenArt) with professional post-production. My work spans cinematic scene generation, dynamic AI camera moves, product animation, and rhythmic video effects.',
      srv3Focus: 'Image-to-Video · AI Cinematic · AI Product Animation',
      srv3Link: 'View AI motion works',
      srv4Title: 'Graphic Design',
      srv4Desc: 'Poster, flyer, logo, banner, and social media carousels.',
      srv4Text: 'I design visual assets for brands, products, and digital campaigns, including social media posts, promotional banners, posters, carousels, product visuals, packaging concepts, and other marketing materials.',
      srv4Focus: 'Poster · Flyer · Logo · Banner · Carousel',
      srv4Link: 'View design works',
      srv7Title: 'YouTube',
      srv7Desc: 'Long-form video, Shorts, and thumbnail design.',
      srv7Text: 'I handle end-to-end YouTube content production, from editing and storytelling to subtitles, sound design, pacing, thumbnails, and long-form video optimization for a stronger viewing experience.',
      srv7Focus: 'Long-form Video · Shorts · Thumbnail',
      srv7Link: 'View YouTube works',
      srv8Title: 'Website & Landing Pages',
      srv8Desc: 'Campaign microsites, landing pages, and internal web apps.',
      srv8Text: 'I design and build responsive landing pages, interactive campaign microsites (Spin & Win, Catch & Win, event registration), and lightweight internal web tools using React, Node.js, HTML, CSS, JavaScript, and VPS deployment.',
      srv8Focus: 'Landing Page · Interactive Microsite · Web App · VPS',
      srv8Link: 'View web works',
      statsEyebrow: 'By the numbers',
      statsTitle: 'Proof in the work, not the words.',
      stat1Label: 'Projects delivered',
      stat2Label: 'Client retention',
      stat3Label: 'Brands handled',
      toolsEyebrow: 'Tools & Stack',
      toolsTitle: 'Software & Generative AI Stack',
      toolsDesc: 'Powered by industry-standard creative applications & state-of-the-art AI models.',
      toolRole1: 'Video Editing',
      toolRole2: 'Motion Graphics',
      toolRole3: 'Graphic Design',
      toolRole4: 'Vector & Logos',
      toolRole5: 'UI/UX & Layout',
      toolRole6: 'Visual Content',
      toolRole7: 'Reels & Shortform',
      toolRole8: 'Script & Ideation',
      toolRole9: 'Creative AI',
      toolRole10: 'Multimodal AI',
      toolRole11: 'Agentic Systems',
      toolRole12: 'Generative Video',
      toolRole13: 'Cinematic Video',
      toolRole14: 'AI Motion & VFX',
      toolRole15: 'AI Digital Art',
      toolRole16: 'AI Voice & Audio',
      faqEyebrow: 'Questions',
      faqTitle: 'Frequently Asked Questions',
      faq1Q: 'What is your typical turnaround time?',
      faq1A: 'Short-form Reels and social graphics usually take 24-48 hours. AI Motion/UGC campaigns and commercial edits take 2-5 business days, while custom websites take 3-7 business days depending on scope.',
      expEyebrow: 'Career History',
      expTitle: 'Work Experience',
      expDesc: 'Hands-on experience across content production, creative product visuals, and multi-channel brand campaigns.',
      exp1Company: 'PT Howell Niaga Indonesia',
      exp1Period: 'July 2026 – December 2026',
      exp1Role: 'Content Creator',
      exp1Desc: 'Produced AI motion commercials, AI UGC video ads, product showcases, marketplace promotional graphics, and interactive campaign landing pages (Spin & Win, Catch & Win, and Indocomtech 2026 registration).',
      exp2Company: 'Elvorindo',
      exp2Period: 'May 2026 – June 2026',
      exp2Role: 'Creative Designer & Visual Content',
      exp2Desc: 'Created marketplace promotional graphics, product photography, short-form product videos, and seasonal sales visuals to strengthen online storefront conversion.',
      exp3Company: 'CV. Eastern Depo',
      exp3Period: 'February 2026 – May 2026',
      exp3Role: 'Creative Product',
      exp3Desc: 'Handled product photography and videography for hardware & tools, designed marketplace listing visuals, product catalogs, brochures, and technical spec sheets.',
      exp4Company: 'Forum Komunikasi Doa Bangsa (FKDB)',
      exp4Period: '2022 – 2026',
      exp4Role: 'Content Creator',
      exp4Desc: 'Produced short-form and long-form social media videos, graphic designs, event documentation photography, copywriting, and multi-platform channel publishing for Doa Bangsa TV.',
      faq2Q: 'How do pricing and payment work?',
      faq2A: 'Rates are quoted per project or monthly retainer based on deliverables and deadline. Standard terms are 50% upfront to lock the schedule and 50% upon final approval before master handoff.',
      faq3Q: 'How many revisions are included?',
      faq3A: 'Every project includes up to 2 structured revision rounds. Just send consolidated notes by timestamp or section so every adjustment stays fast and accurate.',
      faq4Q: 'Can you produce custom AI UGC and product campaigns?',
      faq4A: 'Yes. Send clean product photos and key selling points, and I handle the full flow from opening hook script and visual direction to ad-ready motion cuts and voiceover.',
      faq5Q: 'What is included in a website or landing page project?',
      faq5A: 'Every build covers mobile-responsive design, smooth interactions, optimized image loading, basic SEO metadata, and live deployment directly to your domain.',
      faq6Q: 'Do you work with remote and international clients?',
      faq6A: 'Yes, I collaborate with brands and teams across Indonesia and worldwide via WhatsApp (+62 822-5056-1757), email, or Google Meet.',
      footerCta1: 'Have a project in mind?',
      footerCta2: "Let's get to work.",
      footerWaBtn: 'WhatsApp Me',
      footerTagline: 'Creative Designer & Video Specialist crafting high-converting visual assets.',
      footerColNav: 'Navigation',
      footerColServices: 'Services',
      footerColSocial: 'Social',
      footerSrv1: 'Video Editing',
      footerSrv2: 'AI UGC & Motion',
      footerSrv3: 'Graphic Design',
      footerSrv4: 'Website & Landing Pages',
      overlaySub1: 'Visual Experiences',
      overlaySub2: 'Video, Design & AI Works',
      overlaySub3: 'Questions & Answers',
      overlaySub4: 'WhatsApp & Inquiries',
      overlayAvail: 'Available for Projects',
      overlayRole: 'Creative Designer & Video Specialist',
      overlayBio: 'Crafting high-converting video edits, futuristic AI digital art, motion graphics & brand creative campaigns that move people.',
      overlayLocLabel: 'Location',
      overlayLocVal: 'Indonesia • Remote Worldwide',
      overlaySocialsLabel: 'Socials',
      overlayWaDirect: 'Direct WhatsApp Chat',
      overlayLocalTime: 'Local time',
      overlayStartLink: 'Direct WhatsApp Chat',
      reqEyebrow: 'Start a project',
      reqTitle: "Tell us what you're building.",
      reqNameLabel: 'Name',
      reqNamePlaceholder: 'Your name',
      reqEmailLabel: 'Email',
      reqEmailPlaceholder: 'you@company.com',
      reqProjLabel: 'Project',
      reqProjPlaceholder: 'A few words about your project, timeline, and budget.',
      reqNote: 'Redirects to instant WhatsApp chat.',
      reqSubmit: 'Send request',
      reqConnecting: 'Connecting WhatsApp…',
      reqSuccessTitle: 'Request received',
      reqSuccessDesc: 'Opening WhatsApp chat with Wildan...',
      zoomPreviewTitle: 'Photo Preview',
      zoomOutTitle: 'Zoom out',
      zoomResetTitle: 'Reset zoom',
      zoomInTitle: 'Zoom in',
      zoomOpenTitle: 'Open original image',
      zoomCloseTitle: 'Close',
      zoomPrevTitle: 'Previous work',
      zoomNextTitle: 'Next work',
      zoomHint: 'Click or pinch to zoom · Use arrow keys to navigate works',
      // Portfolio dynamic UI strings
      showMore: 'Show More',
      showMoreSuffix: 'more',
      showLess: 'Show Less',
      cardWorksUnit: 'works',
      cardInternalVps: 'Internal • VPS',
      cardLiveWeb: 'Live website',
      cardViewProj: 'View project',
      cardWebScreenshot: 'WEBSITE SCREENSHOT',
      cardWebLive: 'LIVE WEBSITE',
      cardViewCollectionAria: 'View collection',
      modalWorksInCollection: 'works in collection',
      modalInternalVps: 'Internal application · VPS',
      modalLiveWeb: 'Live website',
      modalProjectSummary: 'Project overview',
      modalZoomOverlay: 'Inspect fullscreen',
      modalZoomFullOverlay: 'Inspect fullscreen',
      modalYoutubeBtn: 'Visit YouTube Channel',
      modalCollectionHeading: 'Contact sheet',
      modalQueueHeading: 'Playlist',
      modalSelectVideo: 'Select any reel to play',
      modalSelectImage: 'Select any frame to preview, or open fullscreen',
      modalPlaying: 'Playing',
      modalViewing: 'Viewing',
      modalPrevAria: 'Previous item',
      modalNextAria: 'Next item',
      modalCloseAria: 'Close project viewer',
      modalCopyLink: 'Copy Link',
      modalLinkCopied: 'Copied',
      modalCopyAria: 'Copy project link',
      processEyebrow: 'Workflow',
      processTitle: 'How we work together',
      processDesc: 'From initial brief to final master in four stages. Click or scrub the timeline to preview each step.',
      processScopeVideo: 'Video & Reels',
      processScopeAi: 'AI Motion & UGC',
      processScopeDesign: 'Graphic Design',
      processScopeWeb: 'Website',
      processPlay: 'Play',
      processPause: 'Pause',
      process1Title: 'Brief & Goals',
      process1Desc: 'Share your product, target audience, references, and platform goals via WhatsApp so scope and timeline are clear upfront.',
      process1Meta: 'Day 1',
      process2Title: 'Concept & Hook',
      process2Desc: 'I map the visual direction, opening 3-second hook, script angle, or layout structure before full production begins.',
      process2Meta: 'Within 24h',
      process3Title: 'Production',
      process3Desc: 'Editing, AI motion/UGC generation, graphic design, or web build crafted with consistent pacing, lighting, and brand identity.',
      process3Meta: '1–5 days',
      process4Title: 'Review & Delivery',
      process4Desc: 'Up to 2 rounds of structured revisions followed by clean master exports ready to publish across every channel.',
      process4Meta: '2x Revisions',
      modalToolsHeading: 'Tools used',
      modalLoadingMedia: 'Loading media...',
      modalMediaError: 'Preview unavailable. Select another item or retry.',
      modalEmptyCollection: 'No media items in this project yet.',
      modalPlayAria: 'Play',
      modalEnlargeAria: 'Preview',
      modalChallenge: 'Challenge',
      modalSolution: 'Creative approach',
      modalResults: 'Project outcomes',
      modalRole: 'ROLE',
      modalStack: 'STACK',
      modalDeployment: 'DEPLOYMENT',
      modalLink: 'LINK',
      modalOpenLink: 'Open',
      modalPrivate: 'Private',
      modalNoPublicLink: 'No public link',
      untitledWork: 'Untitled',
      themeToDark: 'Switch to Dark Mode',
      themeToLight: 'Switch to Light Mode'
    },
    id: {
      pageTitle: 'Wildan — Desainer Kreatif, Video Editor & Kreator AI',
      skipLink: 'Lewati ke konten utama',
      navHome: 'Beranda',
      navPortfolio: 'Portofolio',
      navFaq: 'FAQ',
      navContact: 'Kontak',
      navMenu: 'Menu',
      navClose: 'Tutup',
      heroScopeLine: 'Video Editing · AI UGC & Motion · Graphic Design · YouTube · Website',
      heroRoleSub: 'Creative Designer, Video Editor & Kreator AI · 500+ proyek selesai',
      heroAvailability: 'Tersedia untuk Freelance & Remote',
      heroCtaTalk: 'Hubungi via WhatsApp',
      heroCtaWork: 'Lihat Karya',
      heroCtaCv: 'Unduh CV',
      heroFlipTitle: 'Tampilkan foto berikutnya',
      pill1: 'Kreator Konten',
      pill2: 'Editor Video',
      pill3: 'Spesialis Media Sosial',
      pill4: 'Desainer Grafis',
      pill5: 'Desainer Motion',
      pill6: 'Kreatif AI',
      portfolioEyebrow: 'Portofolio',
      portfolioTitle: 'Karya Pilihan',
      portfolioDesc: 'Jelajahi proyek Video Editing, Video AI UGC, Video AI Motion, Desain Grafis, YouTube, serta Website & Landing Page.',
      filterAll: 'Semua Proyek',
      filterVideo: 'Video Editing',
      filterAiUgc: 'Video AI UGC',
      filterAiMotion: 'Video AI Motion',
      filterDesign: 'Desain Grafis',
      filterYoutube: 'YouTube',
      filterWeb: 'Website & Landing Page',
      servicesEyebrow: 'Layanan',
      servicesTitle: 'Keahlian utama kami',
      whatIDo: 'APA YANG SAYA KERJAKAN',
      focusLabel: 'Fokus:',
      srv1Title: 'Video Editing',
      srv1Desc: 'Editing Reels, TikTok, video komersial, dan produksi podcast.',
      srv1Text: 'Saya membuat konten video berdurasi pendek maupun panjang yang menarik untuk media sosial, brand, dan kampanye digital. Meliputi pemotongan dan ritme gambar, penceritaan, transisi, tata suara, koreksi warna, subtitel, video produk, konten promosi, dan reels media sosial.',
      srv1Focus: 'Editing Reels · TikTok · Komersial · Podcast',
      srv1Link: 'Lihat karya video',
      srv2Title: 'Video AI UGC',
      srv2Desc: 'Kreasi video AI influencer, testimoni, dan UGC produk berkonversi tinggi.',
      srv2Text: 'Saya merancang kampanye video AI UGC berkonversi tinggi menggunakan avatar digital AI realistis, testimoni influencer sintetis, dan ulasan produk untuk membangun kredibilitas serta meningkatkan interaksi di TikTok, Reels, dan Meta Ads.',
      srv2Focus: 'AI Influencer · Testimoni · UGC Produk · Bukti Sosial',
      srv2Link: 'Lihat karya AI UGC',
      srv3Title: 'Video AI Motion',
      srv3Desc: 'Image-to-video, penceritaan sinematik AI, dan animasi produk berbasis AI.',
      srv3Text: 'Saya memproduksi visual gerak dinamis dengan memadukan model video generative AI terdepan (Higgsfield, Seedance, Google Flow Labs, OpenArt) serta pascaproduksi profesional. Mencakup pembuatan adegan sinematik, pergerakan kamera AI dinamis, animasi produk, dan efek video ritmis.',
      srv3Focus: 'Image-to-Video · Sinematik AI · Animasi Produk dengan AI',
      srv3Link: 'Lihat karya AI motion',
      srv4Title: 'Desain Grafis',
      srv4Desc: 'Poster, flyer, logo, banner, dan carousel media sosial.',
      srv4Text: 'Saya merancang aset visual untuk brand, produk, dan kampanye digital, termasuk unggahan media sosial, banner promosi, poster, carousel, visual produk, konsep kemasan, serta materi pemasaran lainnya.',
      srv4Focus: 'Poster · Flyer · Logo · Banner · Carousel',
      srv4Link: 'Lihat karya desain',
      srv7Title: 'YouTube',
      srv7Desc: 'Video durasi panjang, Shorts, dan desain thumbnail.',
      srv7Text: 'Saya menangani produksi konten YouTube dari awal hingga akhir, mulai dari editing dan penceritaan hingga subtitel, tata suara, pengaturan tempo, thumbnail, serta optimasi video berdurasi panjang untuk pengalaman menonton yang kuat.',
      srv7Focus: 'Video Durasi Panjang · Shorts · Thumbnail',
      srv7Link: 'Lihat karya YouTube',
      srv8Title: 'Website & Landing Page',
      srv8Desc: 'Microsite kampanye interaktif, landing page, dan aplikasi web internal.',
      srv8Text: 'Saya merancang dan membangun landing page responsif, microsite kampanye interaktif (Spin & Win, Catch & Win, registrasi acara), serta aplikasi web internal yang cepat menggunakan React, Node.js, HTML, CSS, JavaScript, dan deployment VPS.',
      srv8Focus: 'Landing Page · Microsite Interaktif · Aplikasi Web · VPS',
      srv8Link: 'Lihat karya website',
      statsEyebrow: 'Dalam angka',
      statsTitle: 'Terbukti dari karya, bukan sekadar kata.',
      stat1Label: 'Proyek terselesaikan',
      stat2Label: 'Retensi klien',
      stat3Label: 'Brand ditangani',
      toolsEyebrow: 'Perangkat & Teknologi',
      toolsTitle: 'Software & Teknologi Generative AI',
      toolsDesc: 'Didukung aplikasi kreatif berstandar industri & model AI mutakhir.',
      toolRole1: 'Editing Video',
      toolRole2: 'Motion Graphics',
      toolRole3: 'Desain Grafis',
      toolRole4: 'Vektor & Logo',
      toolRole5: 'UI/UX & Tata Letak',
      toolRole6: 'Konten Visual',
      toolRole7: 'Reels & Video Pendek',
      toolRole8: 'Naskah & Ideasi',
      toolRole9: 'AI Kreatif',
      toolRole10: 'AI Multimodal',
      toolRole11: 'Sistem Agen AI',
      toolRole12: 'Video Generatif',
      toolRole13: 'Video Sinematik',
      toolRole14: 'AI Motion & VFX',
      toolRole15: 'Seni Digital AI',
      toolRole16: 'Suara & Audio AI',
      faqEyebrow: 'Pertanyaan',
      faqTitle: 'Pertanyaan yang Sering Diajukan',
      faq1Q: 'Berapa lama waktu pengerjaan biasanya?',
      faq1A: 'Reels dan desain sosial media biasanya selesai dalam 24-48 jam. Kampanye AI Motion/UGC dan edit komersial membutuhkan 2-5 hari kerja, sedangkan website kustom 3-7 hari kerja sesuai ruang lingkup.',
      expEyebrow: 'Riwayat Karier',
      expTitle: 'Pengalaman Kerja',
      expDesc: 'Pengalaman langsung di bidang produksi konten, visual produk komersial, dan kampanye brand multi-platform.',
      exp1Company: 'PT Howell Niaga Indonesia',
      exp1Period: 'Juli 2026 – Desember 2026',
      exp1Role: 'Content Creator',
      exp1Desc: 'Memproduksi iklan video AI motion, video AI UGC, video produk, desain grafis promosi marketplace, serta halaman landing kampanye interaktif (Spin & Win, Catch & Win, dan registrasi Indocomtech 2026).',
      exp2Company: 'Elvorindo',
      exp2Period: 'Mei 2026 – Juni 2026',
      exp2Role: 'Creative Designer & Visual Content',
      exp2Desc: 'Mengerjakan desain grafis promosi marketplace, foto dan video produk, serta aset visual promosi dan stok untuk mendukung performa toko online.',
      exp3Company: 'CV. Eastern Depo',
      exp3Period: 'Februari 2026 – Mei 2026',
      exp3Role: 'Creative Product',
      exp3Desc: 'Mengelola foto dan video produk perkakas/peralatan, desain etalase marketplace, katalog produk, brosur promosi, serta lembar spesifikasi teknis.',
      exp4Company: 'Forum Komunikasi Doa Bangsa (FKDB)',
      exp4Period: '2022 – 2026',
      exp4Role: 'Content Creator',
      exp4Desc: 'Memproduksi konten video media sosial, desain grafis, fotografi dokumentasi acara dan produk, copywriting, serta pengelolaan publikasi kanal Doa Bangsa TV.',
      faq2Q: 'Bagaimana sistem harga dan pembayarannya?',
      faq2A: 'Biaya menyesuaikan ruang lingkup per proyek atau sistem retainer bulanan. Skema standar adalah DP 50% untuk mengunci jadwal pengerjaan dan pelunasan 50% setelah hasil akhir disetujui sebelum serah terima file master.',
      faq3Q: 'Berapa kali revisi yang didapatkan?',
      faq3A: 'Setiap proyek sudah termasuk hingga 2 putaran revisi terarah. Cukup kirim catatan revisi per detik atau bagian agar penyesuaian berjalan cepat dan tepat.',
      faq4Q: 'Bisakah membuat kampanye AI UGC dan visual produk kustom?',
      faq4A: 'Bisa. Anda cukup kirim foto produk yang jelas beserta keunggulan utamanya, lalu saya tangani mulai dari naskah hook pembuka, arahan visual, hingga video siap iklan lengkap dengan voiceover.',
      faq5Q: 'Apa saja yang termasuk dalam pembuatan website atau landing page?',
      faq5A: 'Setiap pembuatan website mencakup tampilan responsif di HP dan desktop, interaksi halus, optimasi kecepatan gambar, metadata SEO dasar, serta pemasangan langsung ke domain Anda.',
      faq6Q: 'Apakah menerima proyek jarak jauh dan klien luar negeri?',
      faq6A: 'Ya, saya terbiasa bekerja sama secara remote dengan brand dan tim di seluruh Indonesia maupun global melalui WhatsApp (+62 822-5056-1757), email, atau Google Meet.',
      footerCta1: 'Punya rencana proyek?',
      footerCta2: 'Mari mulai berkarya.',
      footerWaBtn: 'Chat WhatsApp',
      footerTagline: 'Desainer Kreatif & Spesialis Video yang merancang aset visual berkonversi tinggi.',
      footerColNav: 'Navigasi',
      footerColServices: 'Layanan',
      footerColSocial: 'Media Sosial',
      footerSrv1: 'Video Editing',
      footerSrv2: 'AI UGC & Motion',
      footerSrv3: 'Desain Grafis',
      footerSrv4: 'Website & Landing Page',
      overlaySub1: 'Pengalaman Visual',
      overlaySub2: 'Karya Video, Desain & AI',
      overlaySub3: 'Tanya Jawab',
      overlaySub4: 'WhatsApp & Konsultasi',
      overlayAvail: 'Tersedia untuk Proyek',
      overlayRole: 'Desainer Kreatif & Spesialis Video',
      overlayBio: 'Merancang editing video berkonversi tinggi, seni digital AI futuristik, motion graphics & kampanye kreatif brand yang menggerakkan audiens.',
      overlayLocLabel: 'Lokasi',
      overlayLocVal: 'Indonesia • Remote Seluruh Dunia',
      overlaySocialsLabel: 'Media Sosial',
      overlayWaDirect: 'Chat WhatsApp Langsung',
      overlayLocalTime: 'Waktu lokal',
      overlayStartLink: 'Chat WhatsApp Langsung',
      reqEyebrow: 'Mulai proyek',
      reqTitle: 'Ceritakan apa yang ingin Anda bangun.',
      reqNameLabel: 'Nama',
      reqNamePlaceholder: 'Nama Anda',
      reqEmailLabel: 'Email',
      reqEmailPlaceholder: 'anda@perusahaan.com',
      reqProjLabel: 'Detail Proyek',
      reqProjPlaceholder: 'Ceritakan singkat tentang proyek, jadwal, dan anggaran Anda.',
      reqNote: 'Mengarahkan langsung ke chat WhatsApp.',
      reqSubmit: 'Kirim permintaan',
      reqConnecting: 'Menghubungkan WhatsApp…',
      reqSuccessTitle: 'Permintaan diterima',
      reqSuccessDesc: 'Membuka chat WhatsApp dengan Wildan...',
      zoomPreviewTitle: 'Pratinjau Foto',
      zoomOutTitle: 'Perkecil',
      zoomResetTitle: 'Atur ulang zoom',
      zoomInTitle: 'Perbesar',
      zoomOpenTitle: 'Buka gambar asli',
      zoomCloseTitle: 'Tutup',
      zoomPrevTitle: 'Karya sebelumnya',
      zoomNextTitle: 'Karya berikutnya',
      zoomHint: 'Klik atau cubit untuk memperbesar · Gunakan tombol panah untuk berpindah karya',
      // Portfolio dynamic UI strings
      showMore: 'Tampilkan Lebih Banyak',
      showMoreSuffix: 'lagi',
      showLess: 'Tampilkan Lebih Sedikit',
      cardWorksUnit: 'karya',
      cardInternalVps: 'Internal • VPS',
      cardLiveWeb: 'Website live',
      cardViewProj: 'Lihat proyek',
      cardWebScreenshot: 'TANGKAPAN LAYAR WEBSITE',
      cardWebLive: 'WEBSITE LIVE',
      cardViewCollectionAria: 'Lihat koleksi',
      modalWorksInCollection: 'karya dalam koleksi',
      modalInternalVps: 'Aplikasi internal · VPS',
      modalLiveWeb: 'Website live',
      modalProjectSummary: 'Ringkasan proyek',
      modalZoomOverlay: 'Lihat layar penuh',
      modalZoomFullOverlay: 'Lihat layar penuh',
      modalYoutubeBtn: 'Kunjungi Channel YouTube',
      modalCollectionHeading: 'Galeri karya',
      modalQueueHeading: 'Daftar video',
      modalSelectVideo: 'Pilih video untuk diputar',
      modalSelectImage: 'Pilih karya untuk pratinjau, atau buka layar penuh',
      modalPlaying: 'Diputar',
      modalViewing: 'Dipilih',
      modalPrevAria: 'Karya sebelumnya',
      modalNextAria: 'Karya berikutnya',
      modalCloseAria: 'Tutup tampilan proyek',
      modalCopyLink: 'Salin Link',
      modalLinkCopied: 'Tersalin',
      modalCopyAria: 'Salin tautan proyek',
      processEyebrow: 'Alur Kerja',
      processTitle: 'Cara kita bekerja sama',
      processDesc: 'Empat tahap sederhana dari brief awal hingga file final. Klik atau geser timeline untuk melihat tiap langkah.',
      processScopeVideo: 'Video & Reels',
      processScopeAi: 'AI Motion & UGC',
      processScopeDesign: 'Desain Grafis',
      processScopeWeb: 'Website',
      processPlay: 'Putar',
      processPause: 'Jeda',
      process1Title: 'Brief & Tujuan',
      process1Desc: 'Kirim detail produk, target audiens, referensi, dan tujuan kampanye lewat WhatsApp agar ruang lingkup serta jadwal jelas sejak awal.',
      process1Meta: 'Hari 1',
      process2Title: 'Konsep & Hook',
      process2Desc: 'Menyusun arahan visual, hook 3 detik pertama, sudut naskah, atau struktur layout sebelum masuk tahap produksi penuh.',
      process2Meta: 'Dalam 24 jam',
      process3Title: 'Produksi',
      process3Desc: 'Eksekusi editing video, AI motion/UGC, desain grafis, atau pengembangan web dengan pacing, pencahayaan, dan identitas brand yang konsisten.',
      process3Meta: '1–5 hari',
      process4Title: 'Revisi & Final',
      process4Desc: 'Termasuk hingga 2 putaran revisi terarah lalu pengiriman file master siap tayang di semua platform pilihan Anda.',
      process4Meta: '2x Revisi',
      modalToolsHeading: 'Perangkat',
      modalLoadingMedia: 'Memuat media...',
      modalMediaError: 'Pratinjau tidak tersedia. Pilih karya lain atau coba lagi.',
      modalEmptyCollection: 'Belum ada item media dalam proyek ini.',
      modalPlayAria: 'Putar',
      modalEnlargeAria: 'Lihat',
      modalChallenge: 'Tantangan',
      modalSolution: 'Pendekatan kreatif',
      modalResults: 'Hasil proyek',
      modalRole: 'PERAN',
      modalStack: 'TEKNOLOGI',
      modalDeployment: 'DEPLOYMENT',
      modalLink: 'TAUTAN',
      modalOpenLink: 'Buka',
      modalPrivate: 'Privat',
      modalNoPublicLink: 'Tanpa tautan publik',
      untitledWork: 'Tanpa judul',
      themeToDark: 'Ubah ke Mode Malam',
      themeToLight: 'Ubah ke Mode Siang'
    }
  };

  const CATEGORY_NAMES = {
    en: {
      'video': 'Video Editing',
      'ai-ugc': 'AI UGC Videos',
      'ai-motion': 'AI Motion Videos',
      'design': 'Graphic Design',
      'youtube': 'YouTube',
      'web': 'Website & Landing Pages'
    },
    id: {
      'video': 'Video Editing',
      'ai-ugc': 'Video AI UGC',
      'ai-motion': 'Video AI Motion',
      'design': 'Desain Grafis',
      'youtube': 'YouTube',
      'web': 'Website & Landing Page'
    }
  };

  const PROJECT_EN = {
    'ai-motion-pesan-dari-langit': {
      shortDesc: '7 cinematic AI motion storytelling & generative visual videos for Pesan Dari Langit.',
      challenge: 'Designing a 7-part cinematic AI motion storytelling series for Pesan Dari Langit with cohesive atmospheric visuals, dramatic lighting, and strong emotional narrative.',
      solution: 'High-resolution generative AI video production paired with rhythmic editing, atmospheric sound design, and cinematic color grading so every episode feels like one unified series.',
      results: [
        '7-episode cinematic AI motion series with cohesive lighting, tone, and storytelling',
        'Visual pacing structured to capture attention in the opening 3 seconds',
        'Delivered ready to publish for Instagram Reels, TikTok & YouTube Shorts'
      ]
    },
    'motion-graphics-howell': {
      shortDesc: '26 commercial 3D/2D motion product showcases, megasale promos, adapter & cable specifications.',
      challenge: 'Presenting 26 premium Howell electronic product series in kinetic 3D/2D motion graphics and high-retention product showcases.',
      solution: 'After Effects product animation keyframing, clear technical spec callouts, dynamic lighting accents, and crisp commercial sound design built for fast-scrolling feeds.',
      results: [
        '26 product-focused commercial motion deliverables across key Howell SKUs',
        'Complex cable & adapter specs translated into clear, scannable visual callouts',
        'Ready-to-deploy assets for marketplace listings, digital store displays, TikTok & Reels'
      ]
    },
    'graphic-design-fkdb': {
      shortDesc: 'Posters, flyers, banners, twibbons, certificates, Instagram feeds, mockups & stickers.',
      challenge: 'Creating diverse visual publication assets while maintaining consistent color identity and corporate professionalism for FKDB.',
      solution: 'Designed modular grid layouts in Photoshop & Illustrator for flyers, transparent twibbons, interactive carousels, and official certificates.',
      results: [
        '61 cohesive graphic design deliverables across print and digital channels',
        'Deployed across FKDB national publication and community event campaigns',
        'Built with reusable grid templates to speed up recurring event production'
      ]
    },
    'video-editing-muzikologi': {
      shortDesc: '6 music storytelling, pop culture & artist biography reels for Muzikologi.',
      challenge: 'Packaging iconic music history, song analysis, and global artist biographies into cinematic, informative 9:16 vertical videos with high viewer retention.',
      solution: 'Rhythmic video editing synced to musical tempo, kinetic typography, archival concert & pop culture visual transitions, and crisp immersive sound design.',
      results: [
        '6 short-form music storytelling episodes built around tight hook-to-payoff pacing',
        'Visual rhythm synced to audio beats to sustain watch-through on vertical feeds',
        'Delivered in 9:16 master format for TikTok, Instagram Reels & YouTube Shorts'
      ]
    },
    'video-editing-global-brand-video-ads': {
      shortDesc: '5 commercial video ads & product showcases for global brands (DJI Power 1000, Besque, Boost Ecom, HyperShell).',
      challenge: 'Turning key product features across tech hardware, skincare/wellness, e-commerce, and outdoor gear into high-converting 9:16 vertical video ads.',
      solution: 'Motion specification callouts, rhythmic 60fps pacing, clean kinetic typography, and crisp commercial sound design tailored to each brand positioning.',
      results: [
        '5 multi-industry commercial ad creatives spanning tech, beauty, e-com & outdoor gear',
        'Benefit-first opening hooks and clear feature callouts structured for paid social',
        'Ready-to-launch vertical deliverables for Instagram Reels, TikTok Ads & Meta Ads'
      ]
    },
    'video-editing-howell-video-product': {
      shortDesc: 'Collection of 10 Howell product videos.',
      challenge: 'Showcasing 10 Howell electronic products clearly so shoppers understand features and build quality at a glance.',
      solution: 'Clean product-first framing, concise visual feature highlights, and consistent brand styling across all 10 clips.',
      results: [
        '10 concise product showcase videos tailored for marketplace & social feeds',
        'Consistent framing and visual pacing across the full product line'
      ]
    },
    'video-editing-mid-layer': {
      shortDesc: '15 music storytelling (Muzikologi), educational reels, pop culture & animation videos.',
      challenge: 'Transforming music history, educational topics, biographies, and storytelling into engaging 9:16 vertical videos that are easy to digest and maintain high audience retention.',
      solution: 'Dynamic editing pacing, kinetic typography, thematic illustration animations, and immersive sound design.',
      results: [
        '15 storytelling and educational vertical videos with consistent editorial direction',
        'Complex topics distilled into fast-paced, easy-to-follow visual narratives',
        'Optimized for TikTok, Instagram Reels & YouTube Shorts distribution'
      ]
    },
    'ai-ugc-howell': {
      shortDesc: '15 commercial videos, product showcases & AI UGC video creatives.',
      challenge: 'Creating natural, persuasive, and high-converting UGC and commercial videos for Howell electronic products on TikTok & Instagram Reels.',
      solution: 'High-retention UGC visual formats, dynamic pacing, practical product feature demonstrations, and crisp sound design.',
      results: [
        '15 conversion-focused UGC & product showcase creatives produced rapidly without full studio shoots',
        'Natural opening hooks designed for A/B creative testing across paid campaigns',
        'Ready to run across TikTok Ads, Instagram Reels & e-commerce storefronts'
      ]
    },
    'ai-ugc-island-rituals': {
      shortDesc: '9 vertical AI UGC videos for Island Rituals Nail Serum across POV hooks, testimonials & routines.',
      challenge: 'Producing authentic-feeling AI UGC creatives for Island Rituals Nail Serum with strong 3-second opening hooks tailored for TikTok and Instagram Reels.',
      solution: 'Crafted 9:16 AI UGC variations spanning POV hooks, real-style testimonials, weekly self-care routines, and progress diaries with crisp pacing and cohesive skincare lighting.',
      results: [
        '9 distinct 9:16 creative angles (POV hooks, testimonials, routines & diaries) for ad testing',
        'Clean, organic skincare aesthetic designed to blend naturally into user feeds',
        'Ready for TikTok Ads, Instagram Reels & product landing pages'
      ]
    },
    'ai-ugc-blue-sportswear': {
      shortDesc: '8 vertical AI UGC fashion & lifestyle videos across Analog Nature, Courchevel & Paris themes.',
      challenge: 'Producing editorial AI UGC lookbook videos for Blue Sportswear across distinct outdoor and urban settings while preserving garment detail and consistent styling.',
      solution: 'Generated 9:16 AI fashion creatives spanning Analog Nature, Alpine Winter Courchevel, and Chic Parisian Street Style themes with refined pacing and color consistency.',
      results: [
        '8 editorial fashion lookbook videos across 3 distinct global campaign locations',
        'Garment silhouette, fabric texture & color accuracy preserved in every scene',
        'Built for Instagram Reels, TikTok Ads & seasonal fashion launches'
      ]
    },
    'ai-design-yuntea': {
      shortDesc: 'Generative beverage AI artwork, product visuals & tea branding.',
      challenge: 'Creating refreshing, aesthetic, and modern tea beverage product visualizations using generative AI technology.',
      solution: 'High-detail AI image generation with natural lighting prompt engineering and aesthetic beverage composition.',
      results: [
        '5 campaign-ready beverage visuals tailored for YUN’TEA’s modern brand look',
        'Studio-grade lighting and composition achieved without a full physical shoot'
      ]
    },
    'ai-design-bluesportswear': {
      shortDesc: '15 photorealistic AI fashion editorial visuals, outdoor outerwear lookbooks & seasonal campaigns.',
      challenge: 'Producing high-resolution editorial fashion campaign photography with consistent model identity, fabric textures, and multi-location outdoor/winter atmospheres without a full studio shoot.',
      solution: 'Crafted photorealistic AI fashion visuals maintaining garment fidelity across corduroy, knitwear, and technical outerwear with natural editorial lighting.',
      results: [
        '15 editorial fashion campaign visuals produced across diverse outdoor & winter locations',
        'Consistent model identity and fabric detail across the entire lookbook series',
        'Ready for social lookbooks, digital catalogs & paid campaign creatives'
      ]
    },
    'graphic-design-brand-logos': {
      shortDesc: 'Logo Design Collection (Vector Logos, Client Identity & Symbol Design).',
      challenge: 'Designing unique, modern, and memorable brand logo symbols and visual identities that apply flexibly across print and digital media.',
      solution: 'Precision geometric exploration, strong brand color psychology, and scalable vector crafting in Adobe Illustrator.',
      results: [
        '10 scalable vector brand marks built for crisp display across print and digital',
        'Distinctive silhouettes crafted to stay legible at both avatar and billboard sizes'
      ]
    },
    'graphic-design-eastern-depo': {
      shortDesc: 'Promotional flyers, marketing brochures, holiday greeting posters & social feeds.',
      challenge: 'Delivering professional and communicative product promotion visuals and holiday greetings for CV. Eastern Depo.',
      solution: 'Clean promotional brochure design, structured information hierarchy, and thematic greetings anchored in Eastern Depo’s brand colors.',
      results: [
        '6 print- and social-ready promotional visuals for CV. Eastern Depo',
        'Structured product & pricing layouts built for quick customer scanning'
      ]
    },
    'graphic-design-elvorindo': {
      shortDesc: 'Qyokazu headband sleeves, 4:3 & 9:16 posters, unboxing stickers, apparel labels & QC cards.',
      challenge: 'Designing the complete ecosystem of physical promotional materials, packaging stickers, and Qyokazu Elvorindo product visuals with a consistent and elegant brand identity.',
      solution: 'Modular graphic layouts for product sleeves, unboxing stickers, modern apparel labels, and print & digital promotional posters.',
      results: [
        '11 print-ready branding & packaging deliverables (sleeves, labels, stickers & QC cards)',
        'Unified visual identity across unboxing touchpoints and social media promotions'
      ]
    },
    'graphic-design-howell': {
      shortDesc: 'Corporate branding, B2B catalogs, product flyers & commercial banners.',
      challenge: 'Structuring B2B engineering trade catalogs and visual materials with high product clarity.',
      solution: 'Modern corporate-themed design with precise color combinations and tiered information hierarchy.',
      results: [
        '9 B2B marketing & exhibition collateral assets for Howell Niaga Indonesia',
        'Clear technical layout supporting sales teams and trade-show presentations'
      ]
    },
    'graphic-design-andrey-mind-mastery-tiktok': {
      shortDesc: '14 social carousel & creative design assets for Mind Mastery Academy.',
      challenge: 'Creating a consistent and attractive visual identity and marketing communication for Mind Mastery Academy.',
      solution: 'Structured carousel layouts, clear typography hierarchy, and modern visual elements aligned with the academy’s tone.',
      results: [
        '14 educational social carousel & promotional graphics built for mobile readability',
        'Consistent brand look across recurring TikTok and Instagram content pillars'
      ]
    },
    'graphic-design-andrey-mirini-skincare': {
      shortDesc: '2 product promotion & social feed design assets for Mirini Skincare.',
      challenge: 'Creating a clean, trustworthy product promotion look for Mirini Skincare.',
      solution: 'Structured beauty-focused layouts balancing product focus, ingredient clarity, and refined color composition.',
      results: [
        '2 polished promotional feed assets highlighting core skincare benefits',
        'Cohesive editorial look ready for organic posts and digital ads'
      ]
    },
    'graphic-design-andrey-saren-indah-bali': {
      shortDesc: '7 resort & travel promotional visual assets for Saren Indah Bali.',
      challenge: 'Showcasing the warmth and hospitality experience of Saren Indah Bali through cohesive digital visuals.',
      solution: 'Clean travel-editorial layouts combining atmospheric photography framing with legible promotional copy.',
      results: [
        '7 resort & travel promotional assets highlighting stay experience and offers',
        'Consistent hospitality branding across social media campaigns'
      ]
    },
    'graphic-design-andrey-uob-bank': {
      shortDesc: '7 Instagram feed & banking carousel visual assets for UOB Bank.',
      challenge: 'Translating financial products and banking tips into clear, authoritative social visuals.',
      solution: 'Structured corporate carousel design with disciplined color palette, clean iconography, and high-contrast typography.',
      results: [
        '7 banking carousel & feed graphics designed for effortless mobile scanning',
        'Brand-compliant corporate aesthetics suitable for financial communications'
      ]
    },
    'video-editing-fkdb': {
      shortDesc: '10 event documentation, export, official coverage & motion videos.',
      challenge: 'Documenting national-scale activities and corporate events for FKDB professionally with pristine audio-visual quality.',
      solution: 'Clear journalistic narrative alignment, dynamic editing, and documentary-standard color grading.',
      results: [
        '10 event documentation & corporate coverage videos delivered for official release',
        'Clean audio-visual storytelling tailored for public communication and archives'
      ]
    },
    'video-editing-elvorindo': {
      shortDesc: 'Event gathering coverage video & animated WhatsApp stickers.',
      challenge: 'Documenting memorable moments from the Elvorindo Gathering event and creating creative animated sticker content.',
      solution: 'Event documentation video editing with cinematic transitions and custom motion sticker animation.',
      results: [
        '2 brand culture deliverables: event recap film & custom animated sticker pack',
        'Strengthened internal engagement and social media presence for Elvorindo'
      ]
    },
    'ai-design-freelancer-ecourse': {
      shortDesc: 'Generative educational AI artwork, branding & digital art.',
      challenge: 'Creating a professional, modern freelancing educational e-course visual identity that attracts prospective students.',
      solution: 'High-aesthetic AI digital art generation paired with modern e-course branding color accents.',
      results: [
        '3 high-impact promotional visuals tailored for Rio Ramadhan’s freelancer e-course',
        'Consistent modern visual hook crafted to boost course landing-page appeal'
      ]
    },
    'ai-design-howell-flash-sale': {
      shortDesc: 'Generative commercial AI artwork, e-commerce banners & flash sale visuals.',
      challenge: 'Designing eye-catching, dynamic, and futuristic Flash Sale campaign visual assets to boost e-commerce sales.',
      solution: 'Limited-offer themed AI digital art generation with neon lighting, bold commercial elements, and Photoshop compositing.',
      results: [
        '12 high-contrast flash sale banners & campaign visuals for seasonal promotions',
        'Urgency-driven hierarchy built to stand out on crowded e-commerce storefronts'
      ]
    },
    'youtube-doa-bangsa-tv': {
      shortDesc: 'Special reports, educational videos, inspirational programs & live streaming.',
      challenge: 'Building the official Doa Bangsa TV YouTube channel with a professional visual identity, high-CTR thumbnails, and structured playlists.',
      solution: 'End-to-end video production, event coverage editing, high-CTR thumbnail creation, and structured channel programming.',
      results: [
        'Contributed to a channel serving 80.1K+ subscribers with 1.2K+ published videos',
        'Consistent 16:9 thumbnail system across educational and inspirational playlists'
      ]
    },
    'youtube-mind-mastery': {
      shortDesc: 'Educational video editing, high-CTR thumbnails & sound design.',
      challenge: 'Maintaining viewer retention across 20-minute educational videos while designing captivating, authoritative thumbnails.',
      solution: 'Dynamic editing with sound effects and visual zooms every 15 seconds, paired with 16:9 neural-lighting & subconscious-mind thumbnails.',
      results: [
        '500K+ Total YouTube Views',
        'High-CTR 16:9 Thumbnail Visual Design & Comprehensive E-Learning Covers'
      ]
    },
    'web-howell-stockflow': {
      shortDesc: 'Howell internal web application for cashier transactions, barcode/SKU scanning, and invoice issuance.',
      challenge: 'Unifying product scanning, transaction recording, payment processing, and invoicing into a single cashier workflow.',
      solution: 'Built a dedicated cashier interface combining barcode/SKU scanning, shopping cart, customer data, payment methods, and transaction summaries.',
      role: 'Web Developer',
      deployment: 'Internal • Company VPS'
    },
    'web-howell-inventory': {
      shortDesc: 'Howell internal dashboard for inventory, products, branches, shipments, and warehouse activity.',
      challenge: 'Presenting Howell inventory positions and warehouse operational activities in a single unified dashboard.',
      solution: 'Dashboard summarizing total stock, shipments, product master data, stock by location, low-stock alerts, sales performance, and warehouse transactions.',
      role: 'Web Developer',
      deployment: 'Internal • Company VPS'
    },
    'web-howell-spin-win': {
      shortDesc: 'Interactive Spin & Win campaign website for Howell, built end-to-end from concept to launch.',
      challenge: 'Creating a gamified promotional experience that is engaging and easily accessible for event visitors.',
      solution: 'Built an interactive campaign page featuring a prize wheel, sound controls, spin simulation, history log, and fullscreen mode.',
      role: 'Website Design & Development',
      deployment: 'Public Website',
      results: [
        'Interactive prize wheel with simulation mode',
        'Sound controls, history log, and fullscreen display',
        'End-to-end design and development by Wildan Firdaus'
      ]
    },
    'web-howell-catch-win': {
      shortDesc: 'Howell-themed Catch & Win browser mini-game, developed from concept to playable release.',
      challenge: 'Packaging brand interaction into a fast-paced mini-game that visitors can immediately understand and play in the browser.',
      solution: 'Created a 30-second browser game with start flow, leaderboard, skin collection, product elements, and responsive controls.',
      role: 'Website Design & Development',
      deployment: 'Public Website',
      results: [
        'Browser-based Catch & Win interactive game',
        'Leaderboard and unlockable skin collection',
        'Demo mode with simulated prizes',
        'End-to-end design and development by Wildan Firdaus'
      ]
    },
    'web-nadia-bakery': {
      shortDesc: 'Nadia Bakery business and product catalog website with direct WhatsApp ordering flow.',
      challenge: 'Presenting homemade bakery products warmly, clearly, and accessibly for prospective customers.',
      solution: 'Built a responsive website featuring brand storytelling, a filterable 4-category product catalog, visual gallery, FAQ, and direct WhatsApp ordering.',
      role: 'Website Design & Development',
      deployment: 'Public Website',
      results: [
        'Four-category product catalog with interactive filter',
        'Brand story, visual gallery, and FAQ section',
        'Direct inquiry and ordering flow via WhatsApp',
        'End-to-end design and development by Wildan Firdaus'
      ]
    },
    'web-howell-indocomtech-registration': {
      shortDesc: 'Howell visitor registration page for Indocomtech 2026, built from scratch to production.',
      challenge: 'Creating an event form that captures visitor information and product interests in a single clear flow.',
      solution: 'Designed a responsive registration form with structured sections for personal details, business profile, visitor category, and Howell product needs.',
      role: 'Website Design & Development',
      deployment: 'Public Website',
      results: [
        'Indocomtech 2026 visitor registration form',
        'Visitor categorization and product interest selection',
        'Structured responsive layout for desktop and mobile',
        'End-to-end design and development by Wildan Firdaus'
      ]
    }
  };

  const PROJECT_ROLE_ID = {
    'Web Developer': 'Pengembang Web',
    'Website design & development': 'Desain & Pengembangan Website',
    'Internal • VPS data': 'Internal • Data VPS',
    'Public website': 'Website Publik',
    'Internal': 'Internal'
  };

  let currentLang = 'en';
  try {
    const saved = localStorage.getItem('wildan_portfolio_lang');
    if (saved === 'id' || saved === 'en') {
      currentLang = saved;
    }
  } catch (e) {}

  window.getPortfolioLang = function () {
    return currentLang;
  };

  window.getPortfolioUIText = function (key) {
    const dict = I18N_UI[currentLang] || I18N_UI.id;
    return dict[key] !== undefined ? dict[key] : (I18N_UI.en[key] || key);
  };

  window.getLocalizedCategoryName = function (category, fallbackName) {
    const map = CATEGORY_NAMES[currentLang] || CATEGORY_NAMES.id;
    return map[category] || fallbackName;
  };

  window.getLocalizedProjectField = function (project, field) {
    if (!project) return '';
    if (currentLang === 'en') {
      const enOverride = PROJECT_EN[project.id];
      if (enOverride && enOverride[field] !== undefined) {
        return enOverride[field];
      }
      return project[field];
    } else {
      const val = project[field];
      if ((field === 'role' || field === 'deployment') && typeof val === 'string' && PROJECT_ROLE_ID[val]) {
        return PROJECT_ROLE_ID[val];
      }
      return val;
    }
  };

  window.translateItemLabel = function (label) {
    if (!label) return label;
    if (currentLang === 'en') {
      return String(label)
        .replace(/\bSeri\s+(\d+)/gi, 'Series $1')
        .replace(/\bGhibah Kantor\b/gi, 'Office Gossip Sketch')
        .replace(/\bGen-Z Pulang Kerja\b/gi, 'Gen-Z After Work')
        .replace(/\bCustomer Datang\b/gi, 'Customer Arrival Sketch')
        .replace(/\bPegel-Pegel\b/gi, 'Office Fatigue Sketch')
        .replace(/\bKerja Jaman Batu\b/gi, 'Stone Age Work Sketch')
        .replace(/\bKerja Kompak\b/gi, 'Teamwork Sketch')
        .replace(/\bSisca Berpikir\b/gi, 'Sisca Thinking')
        .replace(/\bParodi Agak Laen\b/gi, 'Agak Laen Parody')
        .replace(/\bBisnis Usai Ngantor\b/gi, 'After-Hours Business')
        .replace(/\bKilas Balik 2025\b/gi, '2025 Year in Review')
        .replace(/\bRefleksi 2026\b/gi, '2026 Reflection')
        .replace(/\bVlog Evaluasi Prompt AI\b/gi, 'AI Prompt Evaluation Vlog')
        .replace(/\bResep Vlog Ala Sunda\b/gi, 'Sundanese Recipe Vlog')
        .replace(/\bMengenal Perbedaan USB\b/gi, 'Understanding USB Differences')
        .replace(/\bPerbedaan Kabel HDMI\b/gi, 'HDMI Cable Differences')
        .replace(/\bKabel data\b/gi, 'Data Cable')
        .replace(/\bAdapter USB 3\.0 Siku\b/gi, 'Right-Angle USB 3.0 Adapter');
    }
    return label;
  };

  function applyStaticTranslations(lang) {
    const dict = I18N_UI[lang] || I18N_UI.id;
    document.documentElement.lang = lang;
    document.title = dict.pageTitle;

    // Text elements with data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    // Placeholder elements
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    // Title & aria-label elements
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.getAttribute('data-i18n-title');
      if (dict[key] !== undefined) {
        el.setAttribute('title', dict[key]);
        el.setAttribute('aria-label', dict[key]);
      }
    });

    // Language-aware CV PDF links (EN / ID)
    const cvFile = lang === 'id' ? 'CV_Wildan_Firdaus_ID.pdf' : 'CV_Wildan_Firdaus_EN.pdf';
    document.querySelectorAll('a[data-cv-link]').forEach(a => {
      a.setAttribute('href', 'assets/' + cvFile);
      a.setAttribute('download', cvFile);
    });

      // Update language toggle buttons state
    document.querySelectorAll('.lang-switch-btn').forEach(btn => {
      const btnLang = btn.getAttribute('data-lang');
      const isActive = btnLang === lang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    updateThemeToggleA11y();
  }

  let currentTheme = 'dark';
  try {
    const savedTheme = localStorage.getItem('wildan_portfolio_theme');
    if (savedTheme === 'dark' || savedTheme === 'light') {
      currentTheme = savedTheme;
    } else if (document.documentElement.getAttribute('data-theme') === 'dark') {
      currentTheme = 'dark';
    }
  } catch (e) {}

  function updateThemeToggleA11y() {
    const btn = document.getElementById('theme-toggle-btn');
    if (!btn) return;
    const isDark = currentTheme === 'dark';
    const label = isDark
      ? (currentLang === 'en' ? 'Switch to Light Mode' : 'Ganti ke Mode Siang')
      : (currentLang === 'en' ? 'Switch to Dark Mode' : 'Ganti ke Mode Malam');
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', label);
    btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
  }

  window.getPortfolioTheme = function () {
    return currentTheme;
  };

  window.setPortfolioTheme = function (theme) {
    if (theme !== 'dark' && theme !== 'light') return;
    currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('wildan_portfolio_theme', theme);
    } catch (e) {}
    updateThemeToggleA11y();
  };

  window.togglePortfolioTheme = function () {
    window.setPortfolioTheme(currentTheme === 'dark' ? 'light' : 'dark');
  };

  window.setPortfolioLang = function (lang) {
    if (lang !== 'id' && lang !== 'en') return;
    currentLang = lang;
    try {
      localStorage.setItem('wildan_portfolio_lang', lang);
    } catch (e) {}

    applyStaticTranslations(lang);

    // Re-render portfolio cards and any open project modal
    if (typeof window.refreshPortfolioLanguage === 'function') {
      window.refreshPortfolioLanguage();
    }
    window.dispatchEvent(new CustomEvent('portfolioLangChange', { detail: { lang } }));
  };

  function initLangSystem() {
    document.documentElement.setAttribute('data-theme', currentTheme);
    applyStaticTranslations(currentLang);

    document.querySelectorAll('.lang-switch-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const targetLang = btn.getAttribute('data-lang');
        if (targetLang && targetLang !== currentLang) {
          window.setPortfolioLang(targetLang);
        }
      });
    });

    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        window.togglePortfolioTheme();
      });
    }
    updateThemeToggleA11y();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLangSystem);
  } else {
    initLangSystem();
  }
})();
