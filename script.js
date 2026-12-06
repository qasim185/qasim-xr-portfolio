(() => {
  // ===== 1. Mobile Nav Toggle =====
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  // ===== 2. Interactive 3D <model-viewer> Sandbox =====
  const MODELS = {
    raptor: {
      src: 'assets/models/raptor-engine.glb',
      poster: 'assets/images/aerospace/01-raptor-assembled.png',
      badge: 'SpaceX Raptor Engine (170 Parts)',
      size: '3.19 MB · GLB',
      title: 'SpaceX Raptor Engine — Aerospace AR Lab',
      desc: 'Full-Flow Staged Combustion methalox rocket engine asset prepared for Unity 6 URP & Google ARCore. Features 170 interactable meshes across 8 subsystems, radial/axial explosion vectors, magnetic cyan ghost sockets, and brushed Inconel/copper PBR look-dev.'
    },
    gpu: {
      src: 'assets/models/rtx-gpu.glb',
      poster: 'assets/images/pc-builder/scene1_interior_closeup.png',
      badge: 'GeForce RTX Graphics Card',
      size: '6.08 MB · GLB',
      title: 'GeForce RTX GPU — Unity AR PC Builder',
      desc: 'Modular PCIe x16 graphics card engineered for Unity 6 URP interactive chassis installation. Integrates with CompatibilityEngine wattage budgets, HardwareClearanceEngine bounding checks, and ThermalBenchmarkEngine stress curves.'
    },
    cooler: {
      src: 'assets/models/cpu-cooler.glb',
      poster: 'assets/images/pc-builder/scene2_hardware_gallery.png',
      badge: 'CPU Tower Heatsink & Cooler',
      size: '2.72 MB · GLB',
      title: 'CPU Thermal Heatsink — Unity AR PC Builder',
      desc: 'Precision CPU cooling assembly linked to ThermalPasteManager and ThermalBenchmarkEngine. Enforces physical paste & cooler interlocks before system power-on and actively drives simulated thermal dissipation under load.'
    },
    psu: {
      src: 'assets/models/pc-psu.glb',
      poster: 'assets/images/pc-builder/scene2_hardware_gallery.png',
      badge: 'Modular PC Power Supply (PSU)',
      size: '1.71 MB · GLB',
      title: 'Modular Power Supply — Unity AR PC Builder',
      desc: 'Rated-wattage power supply module powering BuildSummaryManager real-time load calculations and CableManager power delivery validation prior to VirtualMonitorBIOS POST boot.'
    }
  };

  const viewer = document.getElementById('portfolioViewer');
  const activeModelBadge = document.getElementById('activeModelBadge');
  const activeModelSize = document.getElementById('activeModelSize');
  const inspectorTitle = document.getElementById('inspectorTitle');
  const inspectorDesc = document.getElementById('inspectorDesc');
  const modelOptions = document.querySelectorAll('.model-option');

  let currentModelKey = 'raptor';

  function applyAerospaceLookDev() {
    if (!viewer || !viewer.model || currentModelKey !== 'raptor') return;
    try {
      const mats = viewer.model.materials || [];
      mats.forEach((mat, idx) => {
        const pbr = mat.pbrMetallicRoughness;
        if (!pbr) return;
        const name = (mat.name || '').toLowerCase();
        if (name.includes('chamber') || name.includes('copper') || name.includes('mcc')) {
          pbr.setBaseColorFactor([0.74, 0.49, 0.25, 1.0]);
          pbr.setMetallicFactor(0.86);
          pbr.setRoughnessFactor(0.28);
        } else if (name.includes('nozzle') || name.includes('bell')) {
          pbr.setBaseColorFactor([0.24, 0.27, 0.32, 1.0]);
          pbr.setMetallicFactor(0.84);
          pbr.setRoughnessFactor(0.36);
        } else {
          const shade = idx % 2 === 0 ? 0.62 : 0.50;
          pbr.setBaseColorFactor([shade, shade + 0.03, shade + 0.07, 1.0]);
          pbr.setMetallicFactor(0.82);
          pbr.setRoughnessFactor(0.32);
        }
      });
    } catch (_) {}
  }

  viewer?.addEventListener('load', applyAerospaceLookDev);

  function selectModel(key) {
    const m = MODELS[key];
    if (!m || !viewer) return;
    currentModelKey = key;
    viewer.setAttribute('src', m.src);
    viewer.setAttribute('poster', m.poster);
    activeModelBadge.textContent = m.badge;
    activeModelSize.textContent = m.size;
    inspectorTitle.textContent = m.title;
    inspectorDesc.textContent = m.desc;
    modelOptions.forEach(btn => btn.classList.toggle('active', btn.dataset.model === key));
  }

  modelOptions.forEach(btn => {
    btn.addEventListener('click', () => selectModel(btn.dataset.model));
  });

  document.querySelectorAll('[data-jump-model]').forEach(link => {
    link.addEventListener('click', () => selectModel(link.dataset.jumpModel));
  });

  // Viewer Controls
  const toggleRotateBtn = document.getElementById('toggleRotateBtn');
  const resetCamBtn = document.getElementById('resetCamBtn');
  const toggleLightBtn = document.getElementById('toggleLightBtn');
  let rotating = true;
  let brightLight = true;

  if (toggleRotateBtn && viewer) {
    toggleRotateBtn.addEventListener('click', () => {
      rotating = !rotating;
      if (rotating) {
        viewer.setAttribute('auto-rotate', '');
      } else {
        viewer.removeAttribute('auto-rotate');
      }
      toggleRotateBtn.textContent = rotating ? 'Auto-Rotate: ON' : 'Auto-Rotate: OFF';
      toggleRotateBtn.classList.toggle('active', rotating);
    });
  }

  if (resetCamBtn && viewer) {
    resetCamBtn.addEventListener('click', () => {
      viewer.cameraOrbit = 'auto auto auto';
      viewer.fieldOfView = 'auto';
      if (typeof viewer.jumpCameraToGoal === 'function') viewer.jumpCameraToGoal();
    });
  }

  if (toggleLightBtn && viewer) {
    toggleLightBtn.addEventListener('click', () => {
      brightLight = !brightLight;
      viewer.setAttribute('exposure', brightLight ? '0.82' : '0.52');
      toggleLightBtn.textContent = brightLight ? 'Studio Lighting: Bright' : 'Studio Lighting: Dramatic';
    });
  }

  // ===== 3. Project Galleries & Scene Tabs =====
  const AERO_SHOTS = [
    {
      src: 'assets/images/aerospace/01-raptor-assembled.png',
      caption: 'SpaceX Raptor Engine — Assembled Studio & Engineering Knowledge Inspector (170 Parts)'
    },
    {
      src: 'assets/images/aerospace/02-raptor-exploded.png',
      caption: 'SpaceX Raptor Engine — Subsystem-Aware 50% Exploded Cutaway View'
    },
    {
      src: 'assets/images/aerospace/03-raptor-ghost-socket.png',
      caption: 'Interactive Disassembly — Holographic Cyan Magnetic Ghost Socket Snap-Install'
    },
    {
      src: 'assets/images/aerospace/04-babbage-station-exploded.png?v=2',
      caption: 'Babbage Space Station — Coaxial 11-Module Exploded View with 183 PBR Normal-Mapped Materials'
    },
    {
      src: 'assets/images/aerospace/05-side-by-side-showcase.png?v=2',
      caption: 'Dual Aerospace Showcase — Raptor Engine & Babbage Space Station Side-by-Side'
    }
  ];

  const PC_SHOTS = [
    {
      scene: 'scene1',
      src: 'assets/images/pc-builder/scene1_interior_closeup.png',
      caption: 'Scene 1 — Interior Hardware Close-Up (MSI B450 TOMAHAWK MAX PCB & GeForce RTX GPU)'
    },
    {
      scene: 'scene1',
      src: 'assets/images/pc-builder/scene1_interactive_build.png',
      caption: 'Scene 1 — Interactive 3D PC Builder UI, GPU Catalog & Staging Alignment Bar'
    },
    {
      scene: 'scene1',
      src: 'assets/images/pc-builder/scene1_cpu_compatibility.png',
      caption: 'Scene 1 — Real-Time AM4 Socket Compatibility Filter (AMD Ryzen 5 5600X)'
    },
    {
      scene: 'scene1',
      src: 'assets/images/pc-builder/scene1_workbench_3d.png',
      caption: 'Scene 1 — Open-Chassis 3D Studio Workbench & Tempered-Glass Mid-Tower'
    },
    {
      scene: 'scene2',
      src: 'assets/images/pc-builder/scene2_part_inspector.png',
      caption: 'Scene 2 — Knowledge View Holographic Callout Line & Neural Voice Inspector'
    },
    {
      scene: 'scene2',
      src: 'assets/images/pc-builder/scene2_hardware_gallery.png',
      caption: 'Scene 2 — Exploded 9-Part Hardware Showcase (PSU, RGB Fan, GPU, HDD, CPU, RAM, NVMe)'
    },
    {
      scene: 'scene2',
      src: 'assets/images/pc-builder/scene2_pc_closeup.png',
      caption: 'Scene 2 — Full Gaming PC Interior Showcase with Triple Front Fans & AR Floor Mode'
    }
  ];

  // Aerospace gallery wiring
  const aeroMainImg = document.getElementById('aeroMainImg');
  const aeroCaption = document.getElementById('aeroCaption');
  const aeroWrap = document.querySelector('[data-lightbox-group="aerospace"]');
  const aeroThumbBtns = document.querySelectorAll('#aeroThumbs .thumb-btn');

  function setAeroShot(idx) {
    const item = AERO_SHOTS[idx];
    if (!item) return;
    aeroMainImg.src = item.src;
    aeroCaption.textContent = item.caption;
    aeroWrap.dataset.index = String(idx);
    aeroThumbBtns.forEach((b, i) => b.classList.toggle('active', i === idx));
  }

  aeroThumbBtns.forEach(btn => {
    btn.addEventListener('click', () => setAeroShot(Number(btn.dataset.idx)));
  });

  // PC Builder gallery + 2-Scene Filter
  const pcMainImg = document.getElementById('pcMainImg');
  const pcCaption = document.getElementById('pcCaption');
  const pcWrap = document.querySelector('[data-lightbox-group="pcbuilder"]');
  const pcThumbs = document.getElementById('pcThumbs');
  const pcSceneTabs = document.querySelectorAll('#pcSceneTabs .scene-tab');
  let activePcFilter = 'all';

  function renderPcGallery(filter) {
    activePcFilter = filter;
    const filtered = PC_SHOTS.map((s, idx) => ({ ...s, globalIdx: idx }))
      .filter(s => filter === 'all' || s.scene === filter);

    pcThumbs.innerHTML = '';
    filtered.forEach((item, localIdx) => {
      const btn = document.createElement('button');
      btn.className = 'thumb-btn' + (localIdx === 0 ? ' active' : '');
      btn.setAttribute('aria-label', item.caption);
      btn.innerHTML = `<img src="${item.src}" alt="${item.caption}" />`;
      btn.addEventListener('click', () => {
        pcMainImg.src = item.src;
        pcCaption.textContent = item.caption;
        pcWrap.dataset.index = String(item.globalIdx);
        pcThumbs.querySelectorAll('.thumb-btn').forEach(t => t.classList.remove('active'));
        btn.classList.add('active');
      });
      pcThumbs.appendChild(btn);
    });

    if (filtered.length > 0) {
      pcMainImg.src = filtered[0].src;
      pcCaption.textContent = filtered[0].caption;
      pcWrap.dataset.index = String(filtered[0].globalIdx);
    }
  }

  pcSceneTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      pcSceneTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderPcGallery(tab.dataset.scene);
    });
  });
  renderPcGallery('all');

  // ===== 4. Full-Screen Lightbox =====
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');
  const lbClose = document.getElementById('lbClose');
  let lbItems = [];
  let lbIndex = 0;

  function openLightbox(items, startIdx) {
    lbItems = items;
    lbIndex = startIdx;
    updateLightbox();
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function updateLightbox() {
    const cur = lbItems[lbIndex];
    if (!cur) return;
    lightboxImg.src = cur.src;
    lightboxCaption.textContent = `${lbIndex + 1} / ${lbItems.length} — ${cur.caption}`;
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (aeroWrap) {
    aeroWrap.addEventListener('click', () => openLightbox(AERO_SHOTS, Number(aeroWrap.dataset.index || 0)));
  }
  if (pcWrap) {
    pcWrap.addEventListener('click', () => openLightbox(PC_SHOTS, Number(pcWrap.dataset.index || 0)));
  }

  lbPrev?.addEventListener('click', () => {
    lbIndex = (lbIndex - 1 + lbItems.length) % lbItems.length;
    updateLightbox();
  });
  lbNext?.addEventListener('click', () => {
    lbIndex = (lbIndex + 1) % lbItems.length;
    updateLightbox();
  });
  lbClose?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') lbPrev.click();
    if (e.key === 'ArrowRight') lbNext.click();
  });

  // ===== 5. Copy Email + Toast =====
  const toast = document.getElementById('toast');
  const copyEmailBtn = document.getElementById('copyEmailBtn');

  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2400);
  }

  copyEmailBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('Kqa185@gmail.com');
      showToast('Email copied: Kqa185@gmail.com');
    } catch {
      showToast('Email: Kqa185@gmail.com');
    }
  });

  // ===== 6. Active Nav Scroll Spy =====
  const sections = document.querySelectorAll('main section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navAnchors.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach(s => observer.observe(s));

  const yearEl = document.getElementById('yearNow');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
