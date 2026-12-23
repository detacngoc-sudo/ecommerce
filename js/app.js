import { icons } from './icons.js';
import { images } from './images.js';
import { chapters, glossary, getChapter, getAllSections } from './data/index.js';
import { initPetals } from './components/petals.js';
import { renderSidebar } from './components/sidebar.js';
import { mountDiagram, getAllDiagramIds } from './components/diagrams.js';
import { renderFlashcards } from './components/flashcards.js';
import { initSearchModal } from './components/search.js';

const STORAGE_KEY = 'tmdt_sakura_state_v1';

const defaultState = {
  doneSections: [],
  bookmarks: [],
  memorizedCards: [],
  petalsOn: true,
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultState };
    return { ...defaultState, ...JSON.parse(raw) };
  } catch {
    return { ...defaultState };
  }
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors
  }
}

const state = loadState();
const route = { view: 'home', chapterId: 'ch1', sectionId: null };

const sidebarEl = document.getElementById('sidebar');
const overlayEl = document.getElementById('sidebar-overlay');
const topbarEl = document.getElementById('topbar');
const contentEl = document.getElementById('content');
const searchModalEl = document.getElementById('search-modal');
const petalController = initPetals(document.getElementById('petal-canvas'));
petalController.setEnabled(state.petalsOn);

const closeDrawer = () => {
  sidebarEl.classList.remove('open');
  overlayEl.classList.remove('open');
};

const openDrawer = () => {
  sidebarEl.classList.add('open');
  overlayEl.classList.add('open');
};

overlayEl.addEventListener('click', closeDrawer);

const actions = {
  goHome() {
    route.view = 'home';
    route.sectionId = null;
    closeDrawer();
    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },
  goView(view) {
    route.view = view;
    route.sectionId = null;
    closeDrawer();
    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },
  goChapter(chapterId, sectionId = null) {
    route.view = 'chapter';
    route.chapterId = chapterId;
    route.sectionId = sectionId;
    closeDrawer();
    renderAll();
    if (sectionId) {
      setTimeout(() => {
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          target.classList.remove('flash-highlight');
          void target.offsetWidth;
          target.classList.add('flash-highlight');
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  },
};

const searchModal = initSearchModal(searchModalEl, (hit) => {
  if (hit.route === 'flashcards') {
    actions.goView('flashcards');
  } else {
    actions.goChapter(hit.chapterId, hit.sectionId);
  }
});

function renderTopbar() {
  let title = 'Thương mại điện tử';
  if (route.view === 'chapter') {
    const ch = getChapter(route.chapterId);
    title = `Chương ${ch.number}: ${ch.title}`;
  } else if (route.view === 'flashcards') {
    title = 'Thẻ ghi nhớ';
  } else if (route.view === 'diagrams') {
    title = 'Sơ đồ tương tác';
  } else if (route.view === 'bookmarks') {
    title = 'Đã lưu';
  }

  topbarEl.innerHTML = `
    <div class="topbar-left">
      <button class="icon-btn icon-btn-only menu-toggle" id="btn-menu" aria-label="Mục lục">${icons.menu()}</button>
      <div class="topbar-title">${title}</div>
    </div>
    <div class="topbar-right">
      <button class="icon-btn" id="btn-search">${icons.search('icon icon-sm')}<span class="hide-sm">Tìm kiếm</span></button>
      <button class="icon-btn icon-btn-only ${state.petalsOn ? 'active' : ''}" id="btn-petals" aria-label="Hoa anh đào">${icons.petalToggle('icon icon-sm')}</button>
    </div>
  `;

  topbarEl.querySelector('#btn-menu').addEventListener('click', openDrawer);
  topbarEl.querySelector('#btn-search').addEventListener('click', () => searchModal.open());
  topbarEl.querySelector('#btn-petals').addEventListener('click', () => {
    state.petalsOn = !state.petalsOn;
    saveState(state);
    petalController.setEnabled(state.petalsOn);
    renderTopbar();
  });
}

function attachImgFallbacks(root) {
  root.querySelectorAll('img').forEach((img) => {
    img.addEventListener('error', () => {
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = '1';
      img.src = images.heroSakura;
    });
  });
}

function renderBlock(block, diagramSlots) {
  switch (block.type) {
    case 'prose':
      return `<p class="prose">${block.text}</p>`;
    case 'subHeading':
      return `<h3 class="sub-heading">${block.text}</h3>`;
    case 'list':
      return `<ul class="sakura-list">${block.items.map((it) => `<li>${it}</li>`).join('')}</ul>`;
    case 'steps':
      return `
        <div class="ordered-steps">
          ${block.items.map((it, i) => `
            <div class="step-row">
              <div class="step-num">${i + 1}</div>
              <div class="step-body">${it}</div>
            </div>
          `).join('')}
        </div>
      `;
    case 'chips':
      return `<div class="chip-cloud">${block.items.map((it) => `<span class="mini-chip gold">${it}</span>`).join('')}</div>`;
    case 'grid': {
      const cls = block.cols === 2 ? 'info-grid two-col' : 'info-grid';
      return `
        <div class="${cls}">
          ${block.items.map((it) => `
            <div class="info-tile">
              <div class="info-tile-title">${it.title}</div>
              <div class="info-tile-text">${it.text}</div>
            </div>
          `).join('')}
        </div>
      `;
    }
    case 'callout': {
      const v = block.variant === 'gold' ? 'callout-gold' : block.variant === 'jade' ? 'callout-jade' : '';
      const iconFn = icons[block.icon] || icons.sakura;
      return `
        <div class="callout ${v}">
          <div class="callout-title">${iconFn('icon icon-sm')}<span>${block.title}</span></div>
          <div>${block.text}</div>
        </div>
      `;
    }
    case 'case':
      return `
        <div class="case-card">
          <img src="${block.image}" alt="${block.title}" loading="lazy" />
          <div class="case-card-body">
            <h4>${block.title}</h4>
            <p>${block.text}</p>
          </div>
        </div>
      `;
    case 'photoPair':
      return `
        <div class="photo-pair">
          ${block.images.map((src) => `<div class="photo-frame"><img src="${src}" alt="" loading="lazy" /></div>`).join('')}
        </div>
      `;
    case 'table':
      return `
        <div class="table-wrap">
          <table class="sakura-table">
            <thead>
              <tr>${block.headers.map((h) => `<th>${h}</th>`).join('')}</tr>
            </thead>
            <tbody>
              ${block.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}
            </tbody>
          </table>
        </div>
      `;
    case 'timeline':
      return `
        <div class="timeline">
          ${block.items.map((it) => `
            <div class="timeline-item">
              <div class="timeline-year">${it.year}</div>
              <div class="prose" style="margin:0;">${it.text}</div>
            </div>
          `).join('')}
        </div>
      `;
    case 'deepDive':
      return `
        <div class="deep-dive">
          <button class="deep-dive-trigger" type="button">
            <span>${block.title}</span>
            <span class="chev">${icons.chevDown('icon icon-sm')}</span>
          </button>
          <div class="deep-dive-panel">
            ${block.paragraphs.map((p) => `<p>${p}</p>`).join('')}
          </div>
        </div>
      `;
    case 'diagram': {
      const slotId = `diag-${diagramSlots.length}`;
      diagramSlots.push({ slotId, diagramId: block.diagramId });
      return `<div class="diagram-box" id="${slotId}"></div>`;
    }
    default:
      return '';
  }
}

function renderHome() {
  const totalSections = chapters.reduce((sum, ch) => sum + ch.sections.length, 0);
  const doneSections = state.doneSections.length;
  const totalCards = glossary.length;
  const totalDiagrams = getAllDiagramIds().length;

  contentEl.innerHTML = `
    <section class="hero-card">
      <img class="hero-bg" src="${images.heroSakura}" alt="Hoa anh đào Nhật Bản" />
      <div class="hero-scrim"></div>
      <div class="hero-content">
        <h1>Thương mại điện tử</h1>
        <div class="hero-actions">
          <button class="btn-primary" id="hero-start">${icons.book('icon icon-sm')}<span>Bắt đầu</span></button>
          <button class="btn-glass" id="hero-cards">${icons.cards('icon icon-sm')}<span>Thẻ ghi nhớ</span></button>
          <button class="btn-glass" id="hero-diagrams">${icons.diagram('icon icon-sm')}<span>Sơ đồ</span></button>
        </div>
      </div>
    </section>

    <section class="stats-strip">
      <div class="stat-tile">
        <div class="stat-icon">${icons.layers()}</div>
        <div>
          <div class="stat-value">${chapters.length}</div>
          <div class="stat-label">Chương</div>
        </div>
      </div>
      <div class="stat-tile">
        <div class="stat-icon">${icons.checkCircle()}</div>
        <div>
          <div class="stat-value">${doneSections}/${totalSections}</div>
          <div class="stat-label">Mục đã nhớ</div>
        </div>
      </div>
      <div class="stat-tile">
        <div class="stat-icon">${icons.cards()}</div>
        <div>
          <div class="stat-value">${state.memorizedCards.length}/${totalCards}</div>
          <div class="stat-label">Thẻ ghi nhớ</div>
        </div>
      </div>
      <div class="stat-tile">
        <div class="stat-icon">${icons.diagram()}</div>
        <div>
          <div class="stat-value">${totalDiagrams}</div>
          <div class="stat-label">Sơ đồ</div>
        </div>
      </div>
    </section>

    <section class="chapter-grid">
      ${chapters.map((ch) => {
        const chDone = ch.sections.filter((s) => state.doneSections.includes(s.id)).length;
        const pct = Math.round((chDone / ch.sections.length) * 100);
        return `
          <article class="chapter-card" data-open-ch="${ch.id}">
            <div class="chapter-card-media">
              <img src="${ch.cover}" alt="${ch.title}" loading="lazy" />
              <div class="chapter-card-badge">${ch.number}</div>
            </div>
            <div class="chapter-card-body">
              <h3>${ch.title}</h3>
              <div class="chapter-card-stats">
                <span>${ch.sections.length} mục</span>
                <span>${pct}%</span>
              </div>
              <div class="progress-track">
                <div class="progress-fill" style="width:${pct}%"></div>
              </div>
            </div>
          </article>
        `;
      }).join('')}
    </section>
  `;

  contentEl.querySelector('#hero-start').addEventListener('click', () => actions.goChapter('ch1'));
  contentEl.querySelector('#hero-cards').addEventListener('click', () => actions.goView('flashcards'));
  contentEl.querySelector('#hero-diagrams').addEventListener('click', () => actions.goView('diagrams'));
  contentEl.querySelectorAll('[data-open-ch]').forEach((card) => {
    card.addEventListener('click', () => actions.goChapter(card.dataset.openCh));
  });
  attachImgFallbacks(contentEl);
}

function renderChapter() {
  const ch = getChapter(route.chapterId);
  const chIdx = chapters.findIndex((c) => c.id === ch.id);
  const prevCh = chIdx > 0 ? chapters[chIdx - 1] : null;
  const nextCh = chIdx < chapters.length - 1 ? chapters[chIdx + 1] : null;
  const diagramSlots = [];

  contentEl.innerHTML = `
    <section class="chapter-hero">
      <img src="${ch.cover}" alt="${ch.title}" />
      <div class="chapter-hero-scrim"></div>
      <div class="chapter-hero-inner">
        <h1>Chương ${ch.number}: ${ch.title}</h1>
      </div>
    </section>

    <div class="chapter-section-chips">
      ${ch.sections.map((s) => `
        <button class="section-chip ${route.sectionId === s.id ? 'active' : ''}" data-chip-sec="${s.id}">
          ${state.doneSections.includes(s.id) ? icons.check('icon icon-sm') : ''}
          <span>${s.title}</span>
        </button>
      `).join('')}
    </div>

    ${ch.sections.map((sec) => {
      const done = state.doneSections.includes(sec.id);
      const saved = state.bookmarks.includes(sec.id);
      return `
        <article class="section-card" id="${sec.id}">
          <div class="section-card-head">
            <h2>${sec.title}</h2>
            <div class="section-actions">
              <button class="btn-soft ${saved ? 'bookmarked' : ''}" data-bm="${sec.id}" aria-label="Lưu">
                ${saved ? icons.bookmarkFill('icon icon-sm') : icons.bookmark('icon icon-sm')}
                <span class="hide-sm">${saved ? 'Đã lưu' : 'Lưu'}</span>
              </button>
              <button class="btn-soft ${done ? 'active' : ''}" data-done="${sec.id}">
                ${icons.checkCircle('icon icon-sm')}
                <span>${done ? 'Đã nhớ' : 'Đánh dấu'}</span>
              </button>
            </div>
          </div>
          <div class="block-stack">
            ${sec.blocks.map((b) => renderBlock(b, diagramSlots)).join('')}
          </div>
        </article>
      `;
    }).join('')}

    <div class="chapter-pager">
      ${prevCh
        ? `<button class="btn-soft" id="pg-prev">${icons.arrowLeft('icon icon-sm')}<span>Chương ${prevCh.number}: ${prevCh.title}</span></button>`
        : `<span></span>`}
      ${nextCh
        ? `<button class="btn-primary" id="pg-next"><span>Chương ${nextCh.number}: ${nextCh.title}</span>${icons.arrowRight('icon icon-sm')}</button>`
        : `<span></span>`}
    </div>
  `;

  diagramSlots.forEach(({ slotId, diagramId }) => {
    const slot = document.getElementById(slotId);
    if (slot) mountDiagram(slot, diagramId);
  });

  contentEl.querySelectorAll('.deep-dive-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.closest('.deep-dive').classList.toggle('open');
    });
  });

  contentEl.querySelectorAll('[data-chip-sec]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.chipSec);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  contentEl.querySelectorAll('[data-done]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.done;
      if (state.doneSections.includes(id)) {
        state.doneSections = state.doneSections.filter((x) => x !== id);
      } else {
        state.doneSections.push(id);
      }
      saveState(state);
      renderAll();
    });
  });

  contentEl.querySelectorAll('[data-bm]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.bm;
      if (state.bookmarks.includes(id)) {
        state.bookmarks = state.bookmarks.filter((x) => x !== id);
      } else {
        state.bookmarks.push(id);
      }
      saveState(state);
      renderAll();
    });
  });

  const pgPrev = contentEl.querySelector('#pg-prev');
  if (pgPrev && prevCh) pgPrev.addEventListener('click', () => actions.goChapter(prevCh.id));
  const pgNext = contentEl.querySelector('#pg-next');
  if (pgNext && nextCh) pgNext.addEventListener('click', () => actions.goChapter(nextCh.id));

  attachImgFallbacks(contentEl);
}

function renderDiagramsHub() {
  const ids = getAllDiagramIds();
  contentEl.innerHTML = `<div class="diagrams-hub-grid" id="diagrams-hub"></div>`;
  const hub = contentEl.querySelector('#diagrams-hub');
  ids.forEach((id) => {
    const box = document.createElement('div');
    box.className = 'diagram-box';
    hub.appendChild(box);
    mountDiagram(box, id);
  });
}

function renderBookmarks() {
  const all = getAllSections().filter((s) => state.bookmarks.includes(s.id));
  if (!all.length) {
    contentEl.innerHTML = `
      <div class="empty-state">
        ${icons.bookmark('icon-lg')}
        <h2>Chưa có mục đã lưu</h2>
      </div>
    `;
    return;
  }
  contentEl.innerHTML = `
    <div class="bookmark-grid">
      ${all.map((s) => `
        <article class="bookmark-card" data-go-ch="${s.chapterId}" data-go-sec="${s.id}">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <span class="mini-chip gold">Chương ${s.chapterNumber}</span>
            ${icons.bookmarkFill('icon icon-sm')}
          </div>
          <h3>${s.title}</h3>
        </article>
      `).join('')}
    </div>
  `;
  contentEl.querySelectorAll('.bookmark-card').forEach((card) => {
    card.addEventListener('click', () => actions.goChapter(card.dataset.goCh, card.dataset.goSec));
  });
}

function renderAll() {
  renderTopbar();
  renderSidebar(sidebarEl, state, route, actions);
  if (route.view === 'home') renderHome();
  else if (route.view === 'chapter') renderChapter();
  else if (route.view === 'flashcards') {
    renderFlashcards(contentEl, state, () => {
      saveState(state);
      renderSidebar(sidebarEl, state, route, actions);
    });
  } else if (route.view === 'diagrams') renderDiagramsHub();
  else if (route.view === 'bookmarks') renderBookmarks();
}

renderAll();
