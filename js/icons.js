// Crisp inline SVG icon registry (zero emojis)
const S = (paths, cls = 'icon') =>
  `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;

export const icons = {
  sakura: (cls = 'icon') =>
    `<svg class="${cls}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.2c1.2 1.8 1.9 3.6 1.5 5.4 1.6-1 3.6-1.1 5.6-.4-.4 2-1.7 3.7-3.6 4.4 1.8.8 3 2.4 3.4 4.5-2 .6-3.9.4-5.4-.7.3 1.9-.2 3.8-1.5 5.4-1.3-1.6-1.8-3.5-1.5-5.4-1.5 1.1-3.4 1.3-5.4.7.4-2.1 1.6-3.7 3.4-4.5-1.9-.7-3.2-2.4-3.6-4.4 2-.7 4-.6 5.6.4-.4-1.8.3-3.6 1.5-5.4zm0 7.6a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4z"/></svg>`,
  home: (cls) => S('<path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M10 20v-6h4v6"/>', cls),
  book: (cls) => S('<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>', cls),
  cards: (cls) => S('<rect x="3" y="6" width="15" height="12" rx="2"/><path d="M7 6V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-1"/>', cls),
  diagram: (cls) => S('<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M10.8 7.2L6.2 16.8"/><path d="M13.2 7.2l4.6 9.6"/><path d="M7.5 19h9"/>', cls),
  search: (cls) => S('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', cls),
  bookmark: (cls) => S('<path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z"/>', cls),
  bookmarkFill: (cls = 'icon') =>
    `<svg class="${cls}" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z"/></svg>`,
  check: (cls) => S('<path d="M5 12.5l4.5 4.5L19 7.5"/>', cls),
  checkCircle: (cls) => S('<circle cx="12" cy="12" r="9"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/>', cls),
  chevDown: (cls) => S('<path d="M6 9l6 6 6-6"/>', cls),
  chevLeft: (cls) => S('<path d="M15 6l-6 6 6 6"/>', cls),
  chevRight: (cls) => S('<path d="M9 6l6 6-6 6"/>', cls),
  menu: (cls) => S('<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>', cls),
  close: (cls) => S('<path d="M6 6l12 12"/><path d="M18 6L6 18"/>', cls),
  scale: (cls) => S('<path d="M12 3v18"/><path d="M5 8h14"/><path d="M5 8l-2 6h4l-2-6z"/><path d="M19 8l-2 6h4l-2-6z"/><path d="M8 21h8"/>', cls),
  shield: (cls) => S('<path d="M12 3l8 3.5V12c0 4.8-3.3 8.2-8 9.5-4.7-1.3-8-4.7-8-9.5V6.5L12 3z"/><path d="M9 12l2 2 4-4"/>', cls),
  lock: (cls) => S('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>', cls),
  globe: (cls) => S('<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/>', cls),
  layers: (cls) => S('<path d="M12 3l9 4.5-9 4.5-9-4.5L12 3z"/><path d="M3 12l9 4.5 9-4.5"/><path d="M3 16.5L12 21l9-4.5"/>', cls),
  sparkles: (cls) => S('<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z"/>', cls),
  rotate: (cls) => S('<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>', cls),
  petalToggle: (cls) => S('<path d="M12 3c2.5 2.5 3.5 5.5 2 8.5-1.5 3-4 4.5-7 5 1-3 2-6 5-13.5z"/><path d="M12 14c2 0 4.5 1 6.5 3.5-2.5 1-5 .8-7.5-.5"/>', cls),
  alert: (cls) => S('<path d="M12 3l9.5 16.5h-19L12 3z"/><path d="M12 9.5v4.5"/><circle cx="12" cy="17" r=".7" fill="currentColor"/>', cls),
  lightbulb: (cls) => S('<path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.7.5 1.2 1.3 1.3 2.1h4.4c.1-.8.6-1.6 1.3-2.1A6 6 0 0 0 12 3z"/>', cls),
  creditCard: (cls) => S('<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19"/><path d="M6.5 15h4"/>', cls),
  shuffle: (cls) => S('<path d="M16 3h5v5"/><path d="M4 20L21 3"/><path d="M21 16v5h-5"/><path d="M15 15l6 6"/><path d="M4 4l5 5"/>', cls),
  arrowRight: (cls) => S('<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>', cls),
  arrowLeft: (cls) => S('<path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/>', cls),
};
