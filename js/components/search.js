import { icons } from '../icons.js';
import { getAllSections, glossary } from '../data/index.js';

function stripHtml(str) {
  return String(str || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function sectionToPlainText(sec) {
  const parts = [sec.title];
  for (const b of sec.blocks || []) {
    if (b.text) parts.push(stripHtml(b.text));
    if (b.title) parts.push(stripHtml(b.title));
    if (b.items) {
      for (const it of b.items) {
        if (typeof it === 'string') parts.push(stripHtml(it));
        else {
          if (it.title) parts.push(stripHtml(it.title));
          if (it.text) parts.push(stripHtml(it.text));
          if (it.year) parts.push(it.year);
        }
      }
    }
    if (b.rows) {
      for (const row of b.rows) {
        parts.push(row.map(stripHtml).join(' '));
      }
    }
    if (b.paragraphs) parts.push(b.paragraphs.map(stripHtml).join(' '));
  }
  return parts.join(' ');
}

export function initSearchModal(modalEl, onJump) {
  const allSections = getAllSections().map((s) => ({
    ...s,
    haystack: sectionToPlainText(s),
    lower: sectionToPlainText(s).toLowerCase(),
  }));

  modalEl.innerHTML = `
    <div class="search-dialog" role="dialog" aria-modal="true" aria-label="Tìm kiếm">
      <div class="search-input-row">
        ${icons.search('icon')}
        <input id="global-search-input" class="search-input" type="search" placeholder="Tìm kiếm..." autocomplete="off" />
        <button id="global-search-close" class="icon-btn icon-btn-only" aria-label="Đóng">${icons.close('icon icon-sm')}</button>
      </div>
      <div id="global-search-results" class="search-results"></div>
    </div>
  `;

  const input = modalEl.querySelector('#global-search-input');
  const resultsEl = modalEl.querySelector('#global-search-results');

  const renderResults = (query) => {
    const q = query.trim().toLowerCase();
    const hits = [];

    if (!q) {
      allSections.slice(0, 8).forEach((s) => {
        hits.push({
          chapterId: s.chapterId,
          sectionId: s.id,
          title: s.title,
          snippet: s.chapterTitle,
        });
      });
    } else {
      for (const s of allSections) {
        const pos = s.lower.indexOf(q);
        if (pos !== -1) {
          const start = Math.max(0, pos - 40);
          const snippet = s.haystack.slice(start, start + 150);
          hits.push({
            chapterId: s.chapterId,
            sectionId: s.id,
            title: s.title,
            snippet,
          });
        }
      }
      for (const g of glossary) {
        const text = `${g.term} ${g.sub} ${g.def}`.toLowerCase();
        if (text.includes(q)) {
          hits.push({
            route: 'flashcards',
            title: g.term,
            snippet: g.def,
          });
        }
      }
    }

    if (!hits.length) {
      resultsEl.innerHTML = `<div class="empty-state" style="padding:28px;">${icons.search('icon-lg')}<span>Không có kết quả</span></div>`;
      return;
    }

    resultsEl.innerHTML = hits.slice(0, 18).map((h, i) => `
      <button class="search-hit" data-hi="${i}">
        <span class="search-hit-title">${h.title}</span>
        <span class="search-hit-snippet">${h.snippet}</span>
      </button>
    `).join('');

    resultsEl.querySelectorAll('.search-hit').forEach((btn) => {
      const h = hits[Number(btn.dataset.hi)];
      btn.addEventListener('click', () => {
        close();
        onJump(h);
      });
    });
  };

  const open = () => {
    modalEl.classList.add('open');
    modalEl.setAttribute('aria-hidden', 'false');
    input.value = '';
    renderResults('');
    setTimeout(() => input.focus(), 40);
  };

  const close = () => {
    modalEl.classList.remove('open');
    modalEl.setAttribute('aria-hidden', 'true');
  };

  input.addEventListener('input', () => renderResults(input.value));
  modalEl.querySelector('#global-search-close').addEventListener('click', close);
  modalEl.addEventListener('click', (e) => {
    if (e.target === modalEl) close();
  });
  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      open();
    } else if (e.key === 'Escape' && modalEl.classList.contains('open')) {
      close();
    }
  });

  return { open, close };
}
