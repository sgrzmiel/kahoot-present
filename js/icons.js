/* UI glyphs only (plus, close, chevrons, arrow). Feature icons and logos are never drawn here:
   they come whole from the Figma export in present/svg/ (referenced from the data files). */
(function () {
  const s = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${d}</svg>`;
  window.PRESENT_ICONS = {
    plus: s('<path d="M12 5v14M5 12h14"/>'),
    full: s('<path d="M4.5 9.5v-5h5M19.5 9.5v-5h-5M4.5 14.5v5h5M19.5 14.5v5h-5"/>'),
    exit: s('<path d="M9.5 4.5v5h-5M14.5 4.5v5h5M9.5 19.5v-5h-5M14.5 19.5v-5h5"/>'),
    close: s('<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>'),
    prev: s('<path d="M14.5 5.5L8 12l6.5 6.5"/>'),
    next: s('<path d="M9.5 5.5L16 12l-6.5 6.5"/>'),
    back: s('<path d="M14.5 5.5L8 12l6.5 6.5"/>'),
    arrow: s('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    down: s('<path d="M5.5 9.5L12 16l6.5-6.5"/>')
  };
})();
