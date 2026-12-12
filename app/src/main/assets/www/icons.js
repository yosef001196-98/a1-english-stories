"use strict";
/* Bundled line icons. Every icon in the app is one of these inline SVGs —
   no emoji, no font glyphs, so nothing depends on what the phone has installed.
   Stroke uses currentColor, so an icon takes the colour of the text around it. */

const ICONS = {
  home: '<path d="M3.5 10.8 12 3.6l8.5 7.2"/><path d="M5.8 9.6V20h12.4V9.6"/>',
  rule: '<path d="M12 6.4C10 5 7.4 4.4 4 4.4v13.2c3.4 0 6 .6 8 2 2-1.4 4.6-2 8-2V4.4c-3.4 0-6 .6-8 2Z"/><path d="M12 6.4v13.2"/>',
  word: '<path d="M4.5 19 9.6 5.4 14.7 19"/><path d="M6.6 14.4h6"/><path d="M16.4 16.6l1.9 1.9 3.2-3.6"/>',
  story: '<path d="M6.5 4.2h10.8a1.6 1.6 0 0 1 1.6 1.6v14H8.1a1.6 1.6 0 0 1-1.6-1.6V4.2Z"/><path d="M6.5 4.2v14"/><path d="M10 8.4h5.4"/><path d="M10 11.8h5.4"/>',
  write: '<path d="M4.2 19.8l4.2-1 9.4-9.4a2 2 0 0 0-2.9-2.9L5.2 15.6l-1 4.2Z"/><path d="M13.6 7.4l3 3"/>',
  back: '<path d="M14.6 5.4 8 12l6.6 6.6"/>',
  forward: '<path d="M9.4 5.4 16 12l-6.6 6.6"/>',
  play: '<path d="M8.4 5.2 18.6 12 8.4 18.8V5.2Z" fill="currentColor" stroke="none"/>',
  pause: '<path d="M9.2 5.4v13.2M14.8 5.4v13.2" stroke-width="2.4"/>',
  prev: '<path d="M17.6 5.6v12.8L7.4 12l10.2-6.4Z"/><path d="M5.6 5.6v12.8"/>',
  next: '<path d="M6.4 5.6v12.8L16.6 12 6.4 5.6Z"/><path d="M18.4 5.6v12.8"/>',
  repeat: '<path d="M4.4 10.2a5.4 5.4 0 0 1 5.4-5.4h8.2"/><path d="M16.4 3.2l2.8 2.6-2.8 2.6"/><path d="M19.6 13.8a5.4 5.4 0 0 1-5.4 5.4H6"/><path d="M7.6 20.8 4.8 18.2 7.6 15.6"/>',
  speaker: '<path d="M4.4 9.8h3.2L12 6v12l-4.4-3.8H4.4Z"/><path d="M15.4 9.4a3.6 3.6 0 0 1 0 5.2"/><path d="M17.8 7a7 7 0 0 1 0 10"/>',
  check: '<path d="M5.2 12.8l4.4 4.4L18.8 7"/>',
  close: '<path d="M6.4 6.4l11.2 11.2M17.6 6.4 6.4 17.6"/>',
  tag: '<path d="M20 12.4 12.4 20 4 11.6V4h7.6L20 12.4Z"/><path d="M8.2 8.2h.02" stroke-width="2.4"/>',
  clock: '<circle cx="12" cy="12" r="8.2"/><path d="M12 7.4V12l3.4 2"/>',
  cup: '<path d="M5.4 7h11v5.6a5.5 5.5 0 0 1-11 0V7Z"/><path d="M16.4 8.6h1.8a2.4 2.4 0 0 1 0 4.8h-1.8"/><path d="M4.4 20.2h13"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3.4v2M12 18.6v2M3.4 12h2M18.6 12h2M6 6l1.4 1.4M16.6 16.6 18 18M18 6l-1.4 1.4M7.4 16.6 6 18"/>',
  person: '<circle cx="12" cy="8.4" r="3.6"/><path d="M5.2 20c0-3.4 3-5.6 6.8-5.6S18.8 16.6 18.8 20"/>',
  bag: '<path d="M5.4 8.4h13.2V20H5.4V8.4Z"/><path d="M9 8.4V6.6a3 3 0 0 1 6 0v1.8"/>',
  bolt: '<path d="M13.4 3.4 6 13.6h5l-.6 7 7.6-10.4h-5.2l.6-6.8Z"/>',
  star: '<path d="M12 4.2l2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4L4.2 9.9l5.4-.8L12 4.2Z"/>'
};

function icon(name, cls) {
  const body = ICONS[name] || ICONS.rule;
  return `<svg class="i${cls ? " " + cls : ""}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${body}</svg>`;
}
/* Icons for data-driven lists: a rule, a word topic, a story. */
function iconFor(kind) { return icon(kind === "word" ? "word" : kind === "story" ? "story" : "rule"); }

/* Fill any placeholder in the page that names an icon. */
document.querySelectorAll("[data-icon]").forEach(el => { el.innerHTML = icon(el.dataset.icon); });
