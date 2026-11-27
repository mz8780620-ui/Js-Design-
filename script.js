const CATEGORY_SPECS = {
  card: {
    label: 'ভিজিটিং কার্ড',
    width: 1050,
    height: 600,
    displayWidth: 560,
  },
  thumbnail: {
    label: 'থাম্বনেইল',
    width: 1280,
    height: 720,
    displayWidth: 600,
  },
  banner: {
    label: 'ব্যানার',
    width: 1600,
    height: 600,
    displayWidth: 640,
  },
};

const TEMPLATES = {
  card: [
    {
      name: 'রয়্যাল ব্লু কর্পোরেট',
      bg1: '#0f172a',
      bg2: '#1d4ed8',
      textColor: '#ffffff',
      font: "'Hind Siliguri', sans-serif",
      badge: 'BD DEVELOPER.COM',
      title: 'জাকির হোসেন',
      subtitle: 'Web & App Developer • Digital Solutions',
      meta: 'facebook.com • +880 1XXX-XXXXXX',
    },
    {
      name: 'গোল্ডেন প্রিমিয়াম',
      bg1: '#18181b',
      bg2: '#92400e',
      textColor: '#fef3c7',
      font: "'Poppins', sans-serif",
      badge: 'EXECUTIVE CARD',
      title: 'BD developer.com',
      subtitle: 'Creative UI/UX & Software Studio',
      meta: 'bddeveloper.com • hello@bddeveloper.com',
    },
    {
      name: 'সাইবার নিয়ন',
      bg1: '#090d16',
      bg2: '#0891b2',
      textColor: '#ecfeff',
      font: "'Hind Siliguri', sans-serif",
      badge: 'TECH STUDIO',
      title: 'স্মার্ট ডিজিটাল সার্ভিস',
      subtitle: 'ওয়েবসাইট, মোবাইল অ্যাপ ও গ্রাফিক্স',
      meta: 'দ্রুত ডেলিভারি • বিশ্বস্ত সাপোর্ট',
    },
    {
      name: 'ফরেস্ট এলিগ্যান্ট',
      bg1: '#06281e',
      bg2: '#059669',
      textColor: '#ecfdf5',
      font: "'Noto Sans Bengali', sans-serif",
      badge: 'VERIFIED PRO',
      title: 'মডার্ন বিজনেস কার্ড',
      subtitle: 'ব্র্যান্ডিং ও কাস্টম ডিজাইন সমাধান',
      meta: 'ঢাকা ও রংপুর বিভাগ • সারা দেশে সার্ভিস',
    },
    {
      name: 'ভেলভেট পার্পল',
      bg1: '#1e1035',
      bg2: '#7c3aed',
      textColor: '#f5f3ff',
      font: "'Galada', cursive",
      badge: 'CREATIVE HUB',
      title: 'BD developer.com',
      subtitle: 'ইউনিক ডিজাইন ও স্মার্ট কোডিং',
      meta: 'আজই যোগাযোগ করুন',
    },
    {
      name: 'ক্লিন মিনিমাল',
      bg1: '#1e293b',
      bg2: '#475569',
      textColor: '#f8fafc',
      font: "'Hind Siliguri', sans-serif",
      badge: 'SIMPLE & CLEAN',
      title: 'প্রফেশনাল পরিচয়পত্র',
      subtitle: 'ডিজিটাল মার্কেটিং ও ওয়েব ডেভেলপমেন্ট',
      meta: '24/7 Client Support',
    },
  ],
  thumbnail: [
    {
      name: 'ভাইরাল টেক থাম্বনেইল',
      bg1: '#090d16',
      bg2: '#dc2626',
      textColor: '#ffffff',
      font: "'Hind Siliguri', sans-serif",
      badge: 'BIG UPDATE',
      title: 'সহজে ওয়েবসাইট বানান!',
      subtitle: 'স্টেপ বাই স্টেপ বাংলা গাইড',
      meta: 'BD developer.com',
    },
    {
      name: 'টিউটোরিয়াল হাইলাইট',
      bg1: '#0f172a',
      bg2: '#2563eb',
      textColor: '#fef08a',
      font: "'Atma', cursive",
      badge: 'FULL GUIDE',
      title: 'এক ক্লিকেই সমাধান',
      subtitle: 'নতুনদের জন্য সহজ টিপস',
      meta: 'দেখুন পুরো ভিডিও',
    },
    {
      name: 'নিয়ন গেমিং / প্রো',
      bg1: '#120826',
      bg2: '#d946ef',
      textColor: '#ffffff',
      font: "'Poppins', sans-serif",
      badge: 'PRO TIPS',
      title: 'NEXT LEVEL TRICKS',
      subtitle: 'High Quality Design & Speed',
      meta: 'Watch Till End',
    },
    {
      name: 'আর্নিং ও ফ্রিল্যান্সিং',
      bg1: '#052e16',
      bg2: '#16a34a',
      textColor: '#ffffff',
      font: "'Hind Siliguri', sans-serif",
      badge: 'REAL METHOD',
      title: 'নিজের স্কিল দিয়ে আয়',
      subtitle: 'সঠিক রোডম্যাপ ও কৌশল',
      meta: 'শুরু করুন আজ থেকেই',
    },
    {
      name: 'ব্রেকিং নিউজ স্টাইল',
      bg1: '#1f0909',
      bg2: '#ea580c',
      textColor: '#ffffff',
      font: "'Noto Sans Bengali', sans-serif",
      badge: 'MUST WATCH',
      title: 'যা কেউ বলেনি!',
      subtitle: 'গুরুত্বপূর্ণ তথ্য ও আপডেট',
      meta: 'বিস্তারিত ভেতরে',
    },
    {
      name: 'মডার্ন গ্র্যাডিয়েন্ট',
      bg1: '#0c4a6e',
      bg2: '#6366f1',
      textColor: '#ffffff',
      font: "'Hind Siliguri', sans-serif",
      badge: 'NEW EPISODE',
      title: 'স্মার্ট টুলস কালেকশন',
      subtitle: 'সময় বাঁচান, কাজ করুন দ্রুত',
      meta: 'BD developer.com',
    },
  ],
  banner: [
    {
      name: 'পেজ কভার ব্যানার',
      bg1: '#0f172a',
      bg2: '#0284c7',
      textColor: '#ffffff',
      font: "'Hind Siliguri', sans-serif",
      badge: 'OFFICIAL PAGE',
      title: 'BD developer.com',
      subtitle: 'ওয়েব ডিজাইন, অ্যাপ ও ডিজিটাল সলিউশন স্টুডিও',
      meta: 'Facebook পেজে যুক্ত থাকুন',
    },
    {
      name: 'স্পেশাল অফার ব্যানার',
      bg1: '#1e1b4b',
      bg2: '#e11d48',
      textColor: '#ffffff',
      font: "'Hind Siliguri', sans-serif",
      badge: 'LIMITED OFFER',
      title: 'বিশেষ ছাড়ে ওয়েব ও ডিজাইন সেবা',
      subtitle: 'আপনার ব্যবসার জন্য আধুনিক সমাধান',
      meta: 'ইনবক্সে মেসেজ দিন',
    },
    {
      name: 'চ্যানেল হেডার প্রো',
      bg1: '#090d16',
      bg2: '#7c3aed',
      textColor: '#f8fafc',
      font: "'Poppins', sans-serif",
      badge: 'CREATOR STUDIO',
      title: 'BUILD • DESIGN • GROW',
      subtitle: 'Web Development, UI Design & Tech Tutorials',
      meta: 'BD developer.com',
    },
    {
      name: 'ই-কমার্স প্রোমো',
      bg1: '#042f2e',
      bg2: '#0d9488',
      textColor: '#ffffff',
      font: "'Noto Sans Bengali', sans-serif",
      badge: 'NEW LAUNCH',
      title: 'আপনার ব্র্যান্ডকে নিয়ে যান অনলাইনে',
      subtitle: 'রেসপন্সিভ ওয়েবসাইট ও আকর্ষণীয় ব্যানার',
      meta: 'বিশ্বস্ত ডিজিটাল পার্টনার',
    },
    {
      name: 'ডার্ক গোল্ড ব্যানার',
      bg1: '#111827',
      bg2: '#b45309',
      textColor: '#fef3c7',
      font: "'Atma', cursive",
      badge: 'PREMIUM',
      title: 'কোয়ালিটি ও আস্থার প্রতীক',
      subtitle: 'কাস্টম প্রজেক্ট ও ডিজাইন স্টুডিও',
      meta: 'BD developer.com',
    },
    {
      name: 'সফট ব্লু ব্যানার',
      bg1: '#172554',
      bg2: '#38bdf8',
      textColor: '#ffffff',
      font: "'Hind Siliguri', sans-serif",
      badge: 'WELCOME',
      title: 'স্বাগতম BD developer.com-এ',
      subtitle: 'সহজ, দ্রুত ও প্রফেশনাল ডিজাইন জেনারেটর',
      meta: 'তৈরি করুন নিজের ডিজাইন',
    },
  ],
};

const state = {
  category: 'card',
  templateIndex: 0,
  bg1: '#0f172a',
  bg2: '#1d4ed8',
  textColor: '#ffffff',
  font: "'Hind Siliguri', sans-serif",
  imageShape: '16px',
  imageScale: 32,
  selectedId: null,
  elements: [],
  history: [],
};

const els = {
  categoryTabs: document.getElementById('categoryTabs'),
  templateGrid: document.getElementById('templateGrid'),
  activeCategoryLabel: document.getElementById('activeCategoryLabel'),
  canvasDimensionLabel: document.getElementById('canvasDimensionLabel'),
  designCanvas: document.getElementById('designCanvas'),
  canvasBgLayer: document.getElementById('canvasBgLayer'),
  canvasDecorLayer: document.getElementById('canvasDecorLayer'),
  canvasElementsLayer: document.getElementById('canvasElementsLayer'),
  titleInput: document.getElementById('titleInput'),
  subtitleInput: document.getElementById('subtitleInput'),
  metaInput: document.getElementById('metaInput'),
  badgeInput: document.getElementById('badgeInput'),
  fontSelect: document.getElementById('fontSelect'),
  textColorInput: document.getElementById('textColorInput'),
  bgColor1Input: document.getElementById('bgColor1Input'),
  bgColor2Input: document.getElementById('bgColor2Input'),
  addTextBtn: document.getElementById('addTextBtn'),
  smartLayoutBtn: document.getElementById('smartLayoutBtn'),
  autoMagicBtn: document.getElementById('autoMagicBtn'),
  undoBtn: document.getElementById('undoBtn'),
  downloadBtn: document.getElementById('downloadBtn'),
  imageUploadInput: document.getElementById('imageUploadInput'),
  imageScaleRange: document.getElementById('imageScaleRange'),
  imageShapeSelect: document.getElementById('imageShapeSelect'),
  removeImageBtn: document.getElementById('removeImageBtn'),
  quickRandomThemeBtn: document.getElementById('quickRandomThemeBtn'),
  deleteSelectedBtn: document.getElementById('deleteSelectedBtn'),
};

function saveHistory() {
  state.history.push(JSON.stringify(state.elements));
  if (state.history.length > 25) state.history.shift();
}

function undo() {
  if (!state.history.length) return;
  state.elements = JSON.parse(state.history.pop());
  state.selectedId = state.elements[0]?.id || null;
  renderAll();
}

function getScaleFactor() {
  const spec = CATEGORY_SPECS[state.category];
  const viewportWidth = Math.max(280, els.designCanvas.parentElement.clientWidth - 36);
  const targetDisplayW = Math.min(spec.displayWidth, viewportWidth);
  return targetDisplayW / spec.width;
}

function buildElementsFromTemplate(tpl) {
  const spec = CATEGORY_SPECS[state.category];
  const w = spec.width;
  const h = spec.height;

  return [
    {
      id: 'el-badge',
      role: 'badge',
      type: 'badge',
      text: tpl.badge,
      x: Math.round(w * 0.06),
      y: Math.round(h * 0.12),
      fontSize: Math.round(h * 0.036),
      color: tpl.textColor,
      fontFamily: tpl.font,
    },
    {
      id: 'el-title',
      role: 'title',
      type: 'text',
      text: tpl.title,
      x: Math.round(w * 0.06),
      y: Math.round(h * 0.25),
      fontSize: Math.round(h * 0.115),
      fontWeight: 800,
      color: tpl.textColor,
      fontFamily: tpl.font,
    },
    {
      id: 'el-subtitle',
      role: 'subtitle',
      type: 'text',
      text: tpl.subtitle,
      x: Math.round(w * 0.06),
      y: Math.round(h * 0.48),
      fontSize: Math.round(h * 0.052),
      fontWeight: 600,
      color: tpl.textColor,
      fontFamily: tpl.font,
    },
    {
      id: 'el-meta',
      role: 'meta',
      type: 'text',
      text: tpl.meta,
      x: Math.round(w * 0.06),
      y: Math.round(h * 0.74),
      fontSize: Math.round(h * 0.038),
      fontWeight: 500,
      color: tpl.textColor,
      fontFamily: tpl.font,
    },
  ];
}

function applyTemplate(index, recordHistory = true) {
  if (recordHistory && state.elements.length) saveHistory();
  const list = TEMPLATES[state.category];
  const tpl = list[index % list.length];

  state.templateIndex = index % list.length;
  state.bg1 = tpl.bg1;
  state.bg2 = tpl.bg2;
  state.textColor = tpl.textColor;
  state.font = tpl.font;

  const existingImage = state.elements.find((el) => el.type === 'image');
  state.elements = buildElementsFromTemplate(tpl);
  if (existingImage) {
    state.elements.push(existingImage);
  }
  state.selectedId = 'el-title';

  syncInputsFromState();
  renderTemplateGrid();
  renderAll();
}

function syncInputsFromState() {
  const badgeEl = state.elements.find((e) => e.role === 'badge');
  const titleEl = state.elements.find((e) => e.role === 'title');
  const subtitleEl = state.elements.find((e) => e.role === 'subtitle');
  const metaEl = state.elements.find((e) => e.role === 'meta');

  els.badgeInput.value = badgeEl ? badgeEl.text : '';
  els.titleInput.value = titleEl ? titleEl.text : '';
  els.subtitleInput.value = subtitleEl ? subtitleEl.text : '';
  els.metaInput.value = metaEl ? metaEl.text : '';
  els.fontSelect.value = state.font;
  els.textColorInput.value = state.textColor;
  els.bgColor1Input.value = state.bg1;
  els.bgColor2Input.value = state.bg2;
}

function renderTemplateGrid() {
  const list = TEMPLATES[state.category];
  els.templateGrid.innerHTML = '';

  list.forEach((tpl, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `tpl-card ${idx === state.templateIndex ? 'active' : ''}`;
    btn.innerHTML = `
      <div class="tpl-swatch" style="background: linear-gradient(135deg, ${tpl.bg1}, ${tpl.bg2});"></div>
      <span class="tpl-title">${tpl.name}</span>
    `;
    btn.addEventListener('click', () => applyTemplate(idx, true));
    els.templateGrid.appendChild(btn);
  });
}

function renderDecor() {
  const spec = CATEGORY_SPECS[state.category];
  els.canvasDecorLayer.innerHTML = `
    <svg viewBox="0 0 ${spec.width} ${spec.height}" width="100%" height="100%" preserveAspectRatio="none">
      <circle cx="${Math.round(spec.width * 0.88)}" cy="${Math.round(spec.height * 0.2)}" r="${Math.round(spec.height * 0.34)}" fill="rgba(255,255,255,0.06)" />
      <circle cx="${Math.round(spec.width * 0.78)}" cy="${Math.round(spec.height * 0.85)}" r="${Math.round(spec.height * 0.24)}" fill="rgba(255,255,255,0.05)" />
    </svg>
  `;
}

function renderAll() {
  const spec = CATEGORY_SPECS[state.category];
  const scale = getScaleFactor();
  const displayW = Math.round(spec.width * scale);
  const displayH = Math.round(spec.height * scale);

  els.activeCategoryLabel.textContent = spec.label;
  els.canvasDimensionLabel.textContent = `${spec.width} × ${spec.height} px`;

  els.designCanvas.style.width = `${displayW}px`;
  els.designCanvas.style.height = `${displayH}px`;
  els.canvasBgLayer.style.background = `linear-gradient(135deg, ${state.bg1}, ${state.bg2})`;

  renderDecor();
  els.canvasElementsLayer.innerHTML = '';

  state.elements.forEach((el) => {
    const node = document.createElement('div');
    node.className = `canvas-el ${el.type === 'image' ? 'el-image' : el.type === 'badge' ? 'el-badge' : 'el-text'} ${
      el.id === state.selectedId ? 'selected' : ''
    }`;
    node.dataset.id = el.id;
    node.style.left = `${el.x * scale}px`;
    node.style.top = `${el.y * scale}px`;

    if (el.type === 'image') {
      node.style.width = `${el.width * scale}px`;
      node.style.height = `${el.height * scale}px`;
      node.style.borderRadius = state.imageShape;
      node.innerHTML = `<img src="${el.src}" alt="Uploaded Asset" style="border-radius: ${state.imageShape};" />`;
    } else {
      node.style.fontFamily = el.fontFamily || state.font;
      node.style.color = el.color || state.textColor;
      node.style.fontSize = `${el.fontSize * scale}px`;
      node.style.fontWeight = el.fontWeight || 700;
      node.textContent = el.text;
    }

    const handle = document.createElement('span');
    handle.className = 'resize-handle';
    handle.dataset.action = 'resize';
    node.appendChild(handle);

    attachPointerHandlers(node, el);
    els.canvasElementsLayer.appendChild(node);
  });
}

function attachPointerHandlers(node, el) {
  node.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    state.selectedId = el.id;
    renderAll();

    const activeNode = els.canvasElementsLayer.querySelector(`[data-id="${el.id}"]`);
    if (!activeNode) return;

    const isResize = e.target.dataset.action === 'resize';
    const scale = getScaleFactor();
    const startX = e.clientX;
    const startY = e.clientY;
    const origX = el.x;
    const origY = el.y;
    const origFontSize = el.fontSize || 36;
    const origW = el.width || 240;
    const origH = el.height || 240;

    saveHistory();
    activeNode.setPointerCapture(e.pointerId);

    function onMove(moveEvent) {
      const dx = (moveEvent.clientX - startX) / scale;
      const dy = (moveEvent.clientY - startY) / scale;

      if (isResize) {
        if (el.type === 'image') {
          const ratio = origH / origW;
          el.width = Math.max(60, Math.round(origW + dx));
          el.height = Math.max(60, Math.round(el.width * ratio));
        } else {
          el.fontSize = Math.max(14, Math.min(220, Math.round(origFontSize + dy * 0.5)));
        }
      } else {
        el.x = Math.round(origX + dx);
        el.y = Math.round(origY + dy);
      }
      renderAll();
    }

    function onUp() {
      activeNode.removeEventListener('pointermove', onMove);
      activeNode.removeEventListener('pointerup', onUp);
    }

    activeNode.addEventListener('pointermove', onMove);
    activeNode.addEventListener('pointerup', onUp);
  });
}

function smartLayoutFix() {
  saveHistory();
  const spec = CATEGORY_SPECS[state.category];
  const w = spec.width;
  const h = spec.height;
  const leftMargin = Math.round(w * 0.06);

  state.elements.forEach((el) => {
    if (el.role === 'badge') {
      el.x = leftMargin;
      el.y = Math.round(h * 0.12);
      el.fontSize = Math.round(h * 0.036);
    } else if (el.role === 'title') {
      el.x = leftMargin;
      el.y = Math.round(h * 0.25);
      el.fontSize = Math.round(h * 0.115);
    } else if (el.role === 'subtitle') {
      el.x = leftMargin;
      el.y = Math.round(h * 0.48);
      el.fontSize = Math.round(h * 0.052);
    } else if (el.role === 'meta') {
      el.x = leftMargin;
      el.y = Math.round(h * 0.74);
      el.fontSize = Math.round(h * 0.038);
    } else if (el.type === 'image') {
      const size = Math.round(Math.min(w, h) * (state.imageScale / 100));
      el.width = size;
      el.height = size;
      el.x = w - size - Math.round(w * 0.06);
      el.y = Math.round((h - size) / 2);
    }
  });

  renderAll();
}

function autoDesignMagic() {
  saveHistory();
  const palettes = [
    ['#0f172a', '#2563eb', '#ffffff'],
    ['#18181b', '#d97706', '#fef3c7'],
    ['#090d16', '#06b6d4', '#ecfeff'],
    ['#1e1035', '#9333ea', '#f5f3ff'],
    ['#06281e', '#10b981', '#ecfdf5'],
  ];
  const pick = palettes[Math.floor(Math.random() * palettes.length)];
  state.bg1 = pick[0];
  state.bg2 = pick[1];
  state.textColor = pick[2];

  state.elements.forEach((el) => {
    if (el.type !== 'image') {
      el.color = state.textColor;
      el.fontFamily = state.font;
    }
  });

  smartLayoutFix();
  syncInputsFromState();
}

function updateRoleText(role, value) {
  const target = state.elements.find((e) => e.role === role);
  if (target) {
    target.text = value;
    renderAll();
  }
}

els.categoryTabs.addEventListener('click', (e) => {
  const btn = e.target.closest('.tab-btn');
  if (!btn) return;
  state.category = btn.dataset.category;
  document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');
  applyTemplate(0, true);
});

els.titleInput.addEventListener('input', (e) => updateRoleText('title', e.target.value));
els.subtitleInput.addEventListener('input', (e) => updateRoleText('subtitle', e.target.value));
els.metaInput.addEventListener('input', (e) => updateRoleText('meta', e.target.value));
els.badgeInput.addEventListener('input', (e) => updateRoleText('badge', e.target.value));

els.fontSelect.addEventListener('change', (e) => {
  saveHistory();
  state.font = e.target.value;
  state.elements.forEach((el) => {
    if (el.type !== 'image') el.fontFamily = state.font;
  });
  renderAll();
});

els.textColorInput.addEventListener('input', (e) => {
  state.textColor = e.target.value;
  state.elements.forEach((el) => {
    if (el.type !== 'image') el.color = state.textColor;
  });
  renderAll();
});

els.bgColor1Input.addEventListener('input', (e) => {
  state.bg1 = e.target.value;
  renderAll();
});

els.bgColor2Input.addEventListener('input', (e) => {
  state.bg2 = e.target.value;
  renderAll();
});

els.addTextBtn.addEventListener('click', () => {
  saveHistory();
  const spec = CATEGORY_SPECS[state.category];
  const id = `el-custom-${Date.now()}`;
  state.elements.push({
    id,
    role: 'custom',
    type: 'text',
    text: 'নতুন টেক্সট',
    x: Math.round(spec.width * 0.35),
    y: Math.round(spec.height * 0.45),
    fontSize: Math.round(spec.height * 0.05),
    fontWeight: 700,
    color: state.textColor,
    fontFamily: state.font,
  });
  state.selectedId = id;
  renderAll();
});

els.smartLayoutBtn.addEventListener('click', smartLayoutFix);
els.autoMagicBtn.addEventListener('click', autoDesignMagic);
els.undoBtn.addEventListener('click', undo);

els.quickRandomThemeBtn.addEventListener('click', () => {
  const nextIdx = (state.templateIndex + 1) % TEMPLATES[state.category].length;
  applyTemplate(nextIdx, true);
});

els.deleteSelectedBtn.addEventListener('click', () => {
  if (!state.selectedId) return;
  saveHistory();
  state.elements = state.elements.filter((el) => el.id !== state.selectedId);
  state.selectedId = state.elements[0]?.id || null;
  renderAll();
});

els.imageUploadInput.addEventListener('change', (e) => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;

  const reader = new FileReade