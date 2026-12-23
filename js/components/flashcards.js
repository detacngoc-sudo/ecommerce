import { icons } from '../icons.js';
import { chapters, glossary } from '../data/index.js';

export function renderFlashcards(container, state, onStateChange) {
  let filter = 'all';
  let index = 0;
  let flipped = false;
  let order = glossary.map((_, i) => i);

  const getFilteredIndices = () =>
    order.filter((i) => filter === 'all' || glossary[i].chapter === filter);

  const draw = () => {
    const list = getFilteredIndices();
    if (index >= list.length) index = 0;
    const realIdx = list[index];
    const item = glossary[realIdx];
    const key = `card:${realIdx}`;
    const memorized = state.memorizedCards.includes(key);

    container.innerHTML = `
      <div class="flash-toolbar">
        <div class="diagram-tabs" style="margin-bottom:0;">
          <button class="diagram-tab ${filter === 'all' ? 'active' : ''}" data-filter="all">Tất cả</button>
          ${chapters.map((c) => `
            <button class="diagram-tab ${filter === c.id ? 'active' : ''}" data-filter="${c.id}">Chương ${c.number}</button>
          `).join('')}
        </div>
        <button class="btn-soft" id="fc-shuffle">${icons.shuffle('icon icon-sm')} Xáo trộn</button>
      </div>

      <div class="flash-stage">
        <div class="flash-card ${flipped ? 'flipped' : ''}" id="fc-card" role="button" tabindex="0">
          <div class="flash-face flash-front">
            <h2>${item.term}</h2>
          </div>
          <div class="flash-face flash-back">
            <div class="term-sub">${item.sub}</div>
            <p>${item.def}</p>
          </div>
        </div>
      </div>

      <div class="flash-controls">
        <button class="icon-btn icon-btn-only" id="fc-prev" aria-label="Trước">${icons.chevLeft()}</button>
        <div class="flash-counter">${index + 1} / ${list.length}</div>
        <button class="icon-btn icon-btn-only" id="fc-next" aria-label="Sau">${icons.chevRight()}</button>
        <button class="btn-soft ${memorized ? 'active' : ''}" id="fc-mark">
          ${icons.checkCircle('icon icon-sm')} ${memorized ? 'Đã nhớ' : 'Đánh dấu đã nhớ'}
        </button>
      </div>
    `;

    container.querySelectorAll('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        filter = btn.dataset.filter;
        index = 0;
        flipped = false;
        draw();
      });
    });

    const flip = () => {
      flipped = !flipped;
      container.querySelector('#fc-card').classList.toggle('flipped', flipped);
    };

    container.querySelector('#fc-card').addEventListener('click', flip);
    container.querySelector('#fc-card').addEventListener('keydown', (e) => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        flip();
      }
    });

    container.querySelector('#fc-prev').addEventListener('click', () => {
      index = (index - 1 + list.length) % list.length;
      flipped = false;
      draw();
    });

    container.querySelector('#fc-next').addEventListener('click', () => {
      index = (index + 1) % list.length;
      flipped = false;
      draw();
    });

    container.querySelector('#fc-shuffle').addEventListener('click', () => {
      for (let i = order.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
      }
      index = 0;
      flipped = false;
      draw();
    });

    container.querySelector('#fc-mark').addEventListener('click', () => {
      if (memorized) {
        state.memorizedCards = state.memorizedCards.filter((k) => k !== key);
      } else {
        state.memorizedCards.push(key);
      }
      onStateChange();
      draw();
    });
  };

  draw();
}
