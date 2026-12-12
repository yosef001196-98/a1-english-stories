"use strict";
/* A1 English Stories — writing practice.
   Three exercise types built from the same content the other sections use:
     dictation    a sentence is read aloud, he types what he hears
     translation  an Arabic sentence, he writes the English
     word order   scrambled words he puts back into a sentence
   Every checked answer is compared word by word, the differences are shown,
   and mistakes are stored on the device so they come back more often. */

const WKEY = "a1write.v1";
let wstore = (() => {
  try { return JSON.parse(localStorage.getItem(WKEY) || "{}"); }
  catch (e) { return {}; }
})();
function wsave() { try { localStorage.setItem(WKEY, JSON.stringify(wstore)); } catch (e) {} }
function wRec(key) { return wstore[key] || { right: 0, wrong: 0 }; }
function wMistakes() { return Object.keys(wstore).filter(k => wstore[k].wrong > 0); }

/* ---------- Items built from the content files ---------- */
function itemsDictation() {
  const out = [];
  STORIES.forEach(s => (s.sentences || []).forEach((x, i) => out.push({ key: "d:" + s.id + ":" + i, en: x.en, ar: x.ar, src: s.title })));
  RULES.forEach(r => (r.examples || []).forEach((x, i) => out.push({ key: "d:" + r.id + ":" + i, en: x.en, ar: x.ar, src: r.title })));
  return out;
}
function itemsTranslation() {
  const out = [];
  RULES.forEach(r => (r.examples || []).forEach((x, i) => { if (x.ar) out.push({ key: "t:" + r.id + ":" + i, en: x.en, ar: x.ar, src: r.title }); }));
  TOPICS.forEach(t => (t.words || []).forEach(w => {
    if (w.example && w.example.ar) out.push({ key: "t:" + t.id + ":" + w.en, en: w.example.en, ar: w.example.ar, src: t.title });
  }));
  return out;
}
function itemsWordOrder() {
  const out = [];
  STORIES.forEach(s => (s.sentences || []).forEach((x, i) => {
    const n = x.en.split(/\s+/).length;
    if (n >= 4 && n <= 12) out.push({ key: "w:" + s.id + ":" + i, en: x.en, ar: x.ar, src: s.title });
  }));
  RULES.forEach(r => (r.examples || []).forEach((x, i) => {
    const n = x.en.split(/\s+/).length;
    if (n >= 4 && n <= 12) out.push({ key: "w:" + r.id + ":" + i, en: x.en, ar: x.ar, src: r.title });
  }));
  return out;
}
function poolFor(mode) {
  return mode === "dictation" ? itemsDictation() : mode === "translation" ? itemsTranslation() : itemsWordOrder();
}

/* Mistakes first, then the least practised: an item he keeps getting wrong
   returns more often than one he has never seen. */
function weightedPick(pool, used) {
  const free = pool.filter(x => !used.includes(x.key));
  if (!free.length) return null;
  const scored = free.map(x => {
    const r = wRec(x.key);
    return { x, score: r.wrong * 3 - r.right + Math.random() };
  }).sort((a, b) => b.score - a.score);
  return scored[0].x;
}

/* ---------- Answer comparison ---------- */
function normWords(s) {
  return String(s || "").toLowerCase().replace(/[’']/g, "'")
    .replace(/[.,!?;:"“”()\-–—]/g, " ").replace(/\s+/g, " ").trim().split(" ").filter(Boolean);
}
function levenshtein(a, b) {
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
}
function diffWords(expected, typed) {
  const a = normWords(expected), b = normWords(typed);
  const n = a.length, m = b.length;
  const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--)
    dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const out = []; let i = 0, j = 0;
  while (i < n && j < m) {
    if (a[i] === b[j]) { out.push({ t: "ok", w: a[i] }); i++; j++; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) { out.push({ t: "miss", w: a[i] }); i++; }
    else { out.push({ t: "extra", w: b[j] }); j++; }
  }
  while (i < n) out.push({ t: "miss", w: a[i++] });
  while (j < m) out.push({ t: "extra", w: b[j++] });
  return { tokens: out, a, b };
}
function answerReport(expected, typed) {
  const { tokens, a, b } = diffWords(expected, typed);
  const miss = tokens.filter(t => t.t === "miss").length;
  const extra = tokens.filter(t => t.t === "extra").length;
  const ok = a.length === b.length && miss === 0 && extra === 0;
  // Pair a missing word with the next extra one as a spelling slip.
  const spell = [];
  for (let i = 0; i < tokens.length - 1; i++) {
    if (tokens[i].t === "miss" && tokens[i + 1].t === "extra") {
      if (levenshtein(tokens[i].w, tokens[i + 1].w) <= 2) spell.push([tokens[i].w, tokens[i + 1].w]);
    }
  }
  return { ok, tokens, miss, extra, spell, words: a.length };
}
function tokenLine(tokens, side) {
  const keep = side === "expected" ? ["ok", "miss"] : ["ok", "extra"];
  return tokens.filter(t => keep.includes(t.t)).map(t => {
    if (t.t === "ok") return esc(t.w);
    return `<span class="${t.t === "miss" ? "d-miss" : "d-extra"}">${esc(t.w)}</span>`;
  }).join(" ");
}

/* ---------- Writing screens ---------- */
function writing() {
  const total = itemsDictation().length + itemsTranslation().length + itemsWordOrder().length;
  const practised = Object.keys(wstore).length, m = wMistakes().length;
  view.innerHTML = `<h2 class="section" style="margin-top:2px">Writing ✍️</h2>
  <p class="small">Reading and listening are going well; this is where the writing gets built. Every answer is checked word by word.</p>
  ${sampleNote()}
  <div class="grid">
    <div class="card tap" onclick="startWriting('dictation')"><div class="bigicon">🎧</div><h3>Dictation</h3>
      <p>Hear a sentence, type it, see what you missed.</p></div>
    <div class="card tap" onclick="startWriting('translation')"><div class="bigicon">🇪🇬</div><h3>Translate</h3>
      <p>An Arabic sentence, you write the English.</p></div>
    <div class="card tap" onclick="startWriting('wordorder')"><div class="bigicon">🧩</div><h3>Word order</h3>
      <p>Scattered words, put the sentence together.</p></div>
    <div class="card tap" onclick="startMistakes()"><div class="bigicon">🔁</div><h3>Your mistakes</h3>
      <p>${m ? m + " to review" : "Nothing yet"}</p></div>
  </div>
  <h2 class="section">Writing progress</h2>
  ${sectionProgress("Practice", "Sentences you got right at least once", Math.min(practised, total), total)}
  ${m ? `<h2 class="section">Mistakes coming back</h2><div class="list">${wMistakes().slice(0, 12).map(k => {
    const it = [...itemsDictation(), ...itemsTranslation(), ...itemsWordOrder()].find(x => x.key === k);
    if (!it) return "";
    return `<div class="rowcard"><div class="avatar">↻</div><div class="grow"><h3>${esc(it.en)}</h3>
      <p>${esc(it.ar || "")}</p></div><span class="badge">${wstore[k].wrong}×</span></div>`;
  }).join("")}</div>` : ""}`;
}
function startMistakes() {
  const all = [...itemsDictation(), ...itemsTranslation(), ...itemsWordOrder()];
  const keys = wMistakes();
  const items = all.filter(x => keys.includes(x.key));
  if (!items.length) { writing(); return; }
  const mode = items[0].key[0] === "w" ? "wordorder" : "dictation";
  session = { mode: "review", queue: items.slice(0, 8), i: 0, right: 0, items };
  showWritingItem();
}
let session = null;
function startWriting(mode) {
  const pool = poolFor(mode), used = [], queue = [];
  for (let i = 0; i < 8; i++) { const x = weightedPick(pool, used); if (!x) break; used.push(x.key); queue.push(x); }
  session = { mode, queue, i: 0, right: 0 };
  showWritingItem();
}
function showWritingItem() {
  if (!session) return;
  if (session.i >= session.queue.length) return writingSummary();
  const it = session.queue[session.i], mode = session.mode;
  const title = mode === "dictation" ? "Dictation" : mode === "translation" ? "Translate" : mode === "wordorder" ? "Word order" : "Your mistakes";
  const isOrder = mode === "wordorder" || (mode === "review" && it.key[0] === "w");
  go(() => {
    let body = "";
    if (isOrder) {
      session.tiles = shuffleWords(it.en.split(/\s+/));
      session.built = [];
      body = `<p class="small">Tap the words in order. Tap a word below to take it back.</p>
        <div class="built" id="builtLine"></div>
        <div class="tiles" id="tileLine">${session.tiles.map((w, i) => `<button class="tile" onclick="tapTile(${i})">${esc(w)}</button>`).join("")}</div>`;
    } else if (mode === "translation" || (mode === "review" && it.key[0] === "t")) {
      body = `<div class="card"><span class="ar-shade" style="text-align:right;font-size:19px">${esc(it.ar)}</span></div>
        <textarea class="answer" id="answerBox" rows="3" placeholder="Write the English sentence…" autocapitalize="sentences"></textarea>`;
    } else {
      body = `<div class="card tap" onclick="speakOne(${jsq(it.en)})">🔊 <b>Play again</b></div>
        <p class="small">Listen, then type the sentence exactly as you hear it. Tap the box to hear it again.</p>
        <textarea class="answer" id="answerBox" rows="3" placeholder="Type what you hear…" autocapitalize="sentences"></textarea>`;
    }
    view.innerHTML = `<p class="small">${title} · ${session.i + 1} / ${session.queue.length}${it.src ? " · " + esc(it.src) : ""}</p>
      ${bar(pct(session.i, session.queue.length))}
      ${body}
      <div style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap">
        <button class="btn" onclick="checkWriting()">Check</button>
        <button class="btn secondary" onclick="skipWriting()">Skip</button>
      </div>
      <div id="wFeed" class="feedback"></div>`;
    if (!isOrder && (mode === "dictation" || (mode === "review" && it.key[0] === "d"))) {
      setTimeout(() => speakOne(it.en), 400);
    }
  });
}
function shuffleWords(a) {
  const arr = a.slice();
  for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; }
  return arr;
}
function tapTile(i) {
  if (!session) return;
  session.built.push(i);
  paintTiles();
}
function untapTile(pos) {
  if (!session) return;
  session.built.splice(pos, 1);
  paintTiles();
}
function paintTiles() {
  const built = session.built.map((i, pos) => `<button class="tile on" onclick="untapTile(${pos})">${esc(session.tiles[i])}</button>`).join("");
  $("#builtLine").innerHTML = built || '<span class="small">…</span>';
  document.querySelectorAll("#tileLine .tile").forEach((b, i) => { b.disabled = session.built.includes(i); b.classList.toggle("used", session.built.includes(i)); });
}
function typedAnswer() {
  const box = $("#answerBox");
  if (box) return box.value;
  if (session && session.built) return session.built.map(i => session.tiles[i]).join(" ");
  return "";
}
function checkWriting() {
  const it = session.queue[session.i];
  const typed = typedAnswer();
  if (!String(typed).trim()) { $("#wFeed").innerHTML = "Write something first, even if you are not sure."; return; }
  const rep = answerReport(it.en, typed);
  const rec = wRec(it.key);
  if (rep.ok) { rec.right++; wstore[it.key] = rec; wsave(); session.right++; }
  else { rec.wrong++; wstore[it.key] = rec; wsave(); }
  const parts = [];
  if (rep.ok) parts.push('<span class="good">✓ Exactly right.</span>');
  else {
    parts.push('<span class="bad">Not quite. Here is the difference:</span>');
    parts.push(`<p class="small ar-shade" style="text-align:right;margin:8px 0 0">الجملة الصح</p><p dir="ltr" style="margin:2px 0 0"><b>${esc(it.en)}</b></p>`);
    parts.push(`<div class="diff"><div class="diff-row"><span class="diff-label">الصح</span><span class="diff-body">${tokenLine(rep.tokens, "expected")}</span></div>
      <div class="diff-row"><span class="diff-label">اللي كتبت</span><span class="diff-body">${tokenLine(rep.tokens, "typed")}</span></div></div>`);
    const notes = [];
    if (rep.miss) notes.push(`${rep.miss} word${rep.miss > 1 ? "s" : ""} missing`);
    if (rep.extra) notes.push(`${rep.extra} extra`);
    if (rep.spell.length) notes.push("spelling: " + rep.spell.map(p => `${esc(p[1])} → ${esc(p[0])}`).join(", "));
    if (notes.length) parts.push(`<p class="small">${notes.join(" · ")}</p>`);
  }
  $("#wFeed").innerHTML = parts.join("");
  $("#wFeed").innerHTML += `<div style="margin-top:14px"><button class="btn" onclick="nextWriting()">${session.i + 1 >= session.queue.length ? "Finish" : "Next →"}</button></div>`;
}
function skipWriting() { session.i++; showWritingItem(); }
function nextWriting() { session.i++; showWritingItem(); }
function writingSummary() {
  const s = session; session = null;
  view.innerHTML = `<div class="card" style="text-align:center;margin-top:20px"><div class="celebrate">✍️</div>
    <h2>${s.right} / ${s.queue.length} right</h2>
    <p class="small">${s.right === s.queue.length ? "Clean sheet. Those sentences are yours now." : "The ones you missed will come back in your next practice."}</p>
    <div style="margin-top:16px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
      <button class="btn" onclick="startWriting('${s.mode === "review" ? "dictation" : s.mode}')">🔁 Practice again</button>
      <button class="btn secondary" onclick="reset(writing,'writing')">✍️ Writing home</button></div></div>`;
}
