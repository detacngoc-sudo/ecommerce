import { icons } from '../icons.js';
import { chapters } from '../data/index.js';

export function renderSidebar(el, state, route, actions) {
  const totalSections = chapters.reduce((sum, ch) => sum + ch.sections.length, 0);
  const doneCount = state.doneSections.length;
  const pct = totalSections ? Math.round((doneCount / totalSections) * 100) : 0;

  el.innerHTML = `
    <div class="sidebar-brand" id="nav-brand">
      <div class="brand-crest">${icons.sakura('icon icon-lg')}</div>
      <div class="brand-title">Thương mại<br />điện tử</div>
    </div>

    <div class="sidebar-progress">
      <div class="progress-row">
        <span>Tiến độ</span>
        <span>${pct}%</span>
      </div>
      <div class="progress-track">
        <div class="progress-fill" style="width:${pct}%"></div>
      </div>
    </div>

    <nav class="sidebar-nav">
      <div class="nav-quick">
        <button class="nav-pill-btn ${route.view === 'home' ? 'active' : ''}" data-view="home">
          ${icons.home('icon icon-sm')}<span>Tổng quan</span>
        </button>
        <button class="nav-pill-btn ${route.view === 'flashcards' ? 'active' : ''}" data-view="flashcards">
          ${icons.cards('icon icon-sm')}<span>Ghi nhớ</span>
        </button>
        <button class="nav-pill-btn ${route.view === 'diagrams' ? 'active' : ''}" data-view="diagrams">
          ${icons.diagram('icon icon-sm')}<span>Sơ đồ</span>
        </button>
        <button class="nav-pill-btn ${route.view === 'bookmarks' ? 'active' : ''}" data-view="bookmarks">
          ${icons.bookmark('icon icon-sm')}<span>Đã lưu</span>
        </button>
      </div>

      ${chapters.map((ch) => {
        const chDone = ch.sections.filter((s) => state.doneSections.includes(s.id)).length;
        const chPct = Math.round((chDone / ch.sections.length) * 100);
        const isCurrent = route.view === 'chapter' && route.chapterId === ch.id;
        return `
          <div class="nav-chapter ${isCurrent ? 'expanded' : ''}">
            <button class="nav-chapter-btn ${isCurrent ? 'active' : ''}" data-ch="${ch.id}">
              <span class="nav-chapter-num">${ch.number}</span>
              <span class="nav-chapter-text">${ch.title}</span>
              <span class="nav-chapter-pct">${chPct}%</span>
            </button>
            <div class="nav-sections">
              ${ch.sections.map((sec) => {
                const isDone = state.doneSections.includes(sec.id);
                const isSecActive = isCurrent && route.sectionId === sec.id;
                return `
                  <button class="nav-section-link ${isDone ? 'done' : ''} ${isSecActive ? 'active' : ''}" data-jump-ch="${ch.id}" data-jump-sec="${sec.id}">
                    <span class="nav-section-dot"></span>
                    <span class="nav-section-label">${sec.title}</span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        `;
      }).join('')}
    </nav>
  `;

  el.querySelector('#nav-brand').addEventListener('click', () => actions.goHome());
  el.querySelectorAll('[data-view]').forEach((btn) => {
    btn.addEventListener('click', () => actions.goView(btn.dataset.view));
  });
  el.querySelectorAll('[data-ch]').forEach((btn) => {
    btn.addEventListener('click', () => actions.goChapter(btn.dataset.ch));
  });
  el.querySelectorAll('[data-jump-sec]').forEach((btn) => {
    btn.addEventListener('click', () => actions.goChapter(btn.dataset.jumpCh, btn.dataset.jumpSec));
  });
}
