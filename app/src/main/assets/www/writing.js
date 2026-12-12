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
  const spell = [];
  for (let i = 0; i < tokens.length - 1; i++) {
    if (tokens[i].t === "miss" && tokens[i + 1].t === "extra" && levenshtein(tokens[i].w, tokens[i + 1].w) <= 2) {
      spell.push([tokens[i].w, tokens[i + 1].w]);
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
function stepsHTML(done, total) {
  let out = "";
  for (let i = 0; i < total; i++) out += `<i class="${i < done ? "on" : i === done ? "now" : ""}"></i>`;
  return `<div class="steps">${out}</div>`;
}
function writing() {
  const practised = Math.min(Object.keys(wstore).length, WRITE_TOTAL), m = wMistakes().length;
  view.innerHTML = `<p class="lede" style="margin-top:8px">Reading and listening are going well; this is where the writing gets built. Every answer is checked word by word.</p>
  <div class="grid">
    <button class="tile" onclick="startWriting('dictation')"><span class="glyph">${icon("speaker")}</span>
      <h3>Dictation</h3><p>Hear a sentence, type it</p></button>
    <button class="tile" onclick="startWriting('translation')"><span class="glyph">${icon("forward")}</span>
      <h3>Translate</h3><p>Arabic in, English out</p></button>
    <button class="tile" onclick="startWriting('wordorder')"><span class="glyph">${icon("word")}</span>
      <h3>Word order</h3><p>Put the sentence together</p></button>
    <button class="tile" onclick="startMistakes()"><span class="glyph">${icon("repeat")}</span>
      <h3>Your mistakes</h3><p>${m ? m + " to review" : "Nothing yet"}</p></button>
  </div>
  <h2 class="section">Progress</h2>
  <div class="panel" style="padding:16px"><div class="progresswrap">
    <div class="ring" style="--p:${pct(practised, WRITE_TOTAL)}"><div>${pct(practised, WRITE_TOTAL)}%</div></div>
    <div style="flex:1"><b>${practised} of ${WRITE_TOTAL}</b><p class="small" style="margin-top:2px">Sentences you got right at least once</p>
    ${bar(pct(practised, WRITE_TOTAL))}</div></div></div>
  ${m ? `<h2 class="section">Mistakes coming back</h2><div class="panel">${wMistakes().slice(0, 8).map(k => {
    const it = [...itemsDictation(), ...itemsTranslation(), ...itemsWordOrder()].find(x => x.key === k);
    if (!it) return "";
    return `<div class="row"><div class="glyph">${icon("repeat")}</div>
      <div class="grow"><h3>${esc(it.en)}</h3><p>${esc(it.ar || "")}</p></div>
      <div class="tail">${wstore[k].wrong}×</div></div>`;
  }).join("")}</div>` : ""}`;
}
function startMistakes() {
  const all = [...itemsDictation(), ...itemsTranslation(), ...itemsWordOrder()];
  const keys = wMistakes();
  const items = all.filter(x => keys.includes(x.key));
  if (!items.length) { writing(); return; }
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
  const isOrder = mode === "wordorder" || (mode === "review" && it.key[0] === "w");
  const isDictation = mode === "dictation" || (mode === "review" && it.key[0] === "d");
  const title = isOrder ? "Word order" : isDictation ? "Dictation" : "Translate";
  let body = "";
  if (isOrder) {
    session.tiles = shuffleWords(it.en.split(/\s+/));
    session.built = [];
    body = `<div class="built" id="builtLine"><span class="small" style="margin:0;color:var(--muted)">Tap the words in order</span></div>
      <div class="tiles" id="tileLine">${session.tiles.map((w, i) => `<button class="tileword" onclick="tapTile(${i})">${esc(w)}</button>`).join("")}</div>
      <p class="small" style="margin:0">Tap a word above to take it back.</p>`;
  } else if (isDictation) {
    body = `<button class="replay" style="align-self:flex-start" onclick="speakOne(${jsq(it.en)})">${icon("speaker", "sm")}Play again</button>
      <p class="small" style="margin:0">Listen, then type the sentence exactly as you hear it.</p>
      <textarea class="answer" id="answerBox" rows="4" placeholder="Type what you hear" autocapitalize="sentences"></textarea>`;
  } else {
    body = `<div class="prompt"><span class="ar-shade" style="text-align:right;font-size:17px">${esc(it.ar)}</span></div>
      <textarea class="answer" id="answerBox" rows="4" placeholder="Write the English sentence" autocapitalize="sentences"></textarea>`;
  }
  go(() => {
    view.innerHTML = `${stepsHTML(session.i, session.queue.length)}
    <p class="lede" style="margin-top:0">${session.i + 1} of ${session.queue.length}${it.src ? " · " + esc(it.src) : ""}</p>
    <div class="exbody" style="margin-top:16px">${body}</div>
    <div style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap">
      <button class="btn" onclick="checkWriting()">Check</button>
      <button class="btn secondary" onclick="skipWriting()">Skip</button>
    </div>
    <div id="wFeed"></div>`;
    if (isDictation) setTimeout(() => speakOne(it.en), 350);
  }, "writing", title);
}
function shuffleWords(a) {
  const arr = a.slice();
  for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; }
  return arr;
}
function tapTile(i) { if (!session) return; session.built.push(i); paintTiles(); }
function untapTile(pos) { if (!session) return; session.built.splice(pos, 1); paintTiles(); }
function paintTiles() {
  const built = session.built.map((i, pos) => `<button class="tileword on" onclick="untapTile(${pos})">${esc(session.tiles[i])}</button>`).join("");
  $("#builtLine").innerHTML = built || '<span class="small" style="margin:0">Tap the words in order</span>';
  document.querySelectorAll("#tileLine .tileword").forEach((b, i) => {
    b.disabled = session.built.includes(i);
    b.classList.toggle("used", session.built.includes(i));
  });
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
  if (!String(typed).trim()) {
    $("#wFeed").innerHTML = `<div class="state bad">${icon("check")}<div class="body"><b>Nothing written yet</b>Write something first, even if you are not sure.</div></div>`;
    return;
  }
  const rep = answerReport(it.en, typed);
  const rec = wRec(it.key);
  if (rep.ok) { rec.right++; wstore[it.key] = rec; wsave(); session.right++; }
  else { rec.wrong++; wstore[it.key] = rec; wsave(); }
  const nextLabel = session.i + 1 >= session.queue.length ? "Finish" : "Next";
  let html;
  if (rep.ok) {
    html = `<div class="state ok">${icon("check")}<div class="body"><b>Exactly right</b>
      <span class="answerline" style="color:var(--ink)">${esc(it.en)}</span></div></div>`;
  } else {
    const notes = [];
    if (rep.miss) notes.push(`${rep.miss} word${rep.miss > 1 ? "s" : ""} missing`);
    if (rep.extra) notes.push(`${rep.extra} extra`);
    if (rep.spell.length) notes.push("spelling: wrote " + rep.spell.map(p => `"${esc(p[1])}" instead of "${esc(p[0])}"`).join(", "));
    html = `<div class="state bad">${icon("close")}<div class="body"><b>Not quite</b>
      <span class="answerline" style="color:var(--ink)">${esc(it.en)}</span>
      <div class="diff">
        <div class="diff-row"><span class="diff-label">الصح</span><span class="diff-body">${tokenLine(rep.tokens, "expected")}</span></div>
        <div class="diff-row"><span class="diff-label">اللي كتبت</span><span class="diff-body">${tokenLine(rep.tokens, "typed")}</span></div>
      </div>
      ${notes.length ? `<p class="small">${notes.join(" · ")}</p>` : ""}</div></div>`;
  }
  $("#wFeed").innerHTML = html +
    `<div style="margin-top:14px"><button class="btn" onclick="nextWriting()">${nextLabel}${icon("forward", "sm")}</button></div>`;
  document.querySelectorAll(".answer").forEach(a => a.classList.add("compact"));
  document.querySelectorAll(".exbody").forEach(e => e.classList.add("compact"));
  const f = $("#wFeed");
  if (f && f.scrollIntoView && f.getBoundingClientRect().top > innerHeight - 160) f.scrollIntoView({ block: "start" });
}
function skipWriting() { session.i++; showWritingItem(); }
function nextWriting() { session.i++; showWritingItem(); }
function writingSummary() {
  const s = session; session = null;
  go(() => {
    view.innerHTML = `<div class="panel" style="padding:24px;text-align:center;margin-top:10px">
      <div class="celebrate">${icon("check", "lg")}</div>
      <h2 class="section" style="margin:6px 0 4px">${s.right} of ${s.queue.length} right</h2>
      <p class="small">${s.right === s.queue.length ? "Clean sheet. Those sentences are yours now." : "The ones you missed come back in your next practice."}</p>
      <div style="margin-top:18px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
        <button class="btn" onclick="startWriting('${s.mode === "review" ? "dictation" : s.mode}')">Practice again</button>
        <button class="btn secondary" onclick="reset(writing,'writing','Writing')">Writing home</button></div></div>`;
  }, "writing", "Writing");
}
