"use strict";
/* A1 English Stories — app shell.
   Content lives in three data files (data/grammar.js, data/words.js,
   data/stories.js); icons live in icons.js as bundled SVGs. Nothing visual
   depends on the phone's fonts. */
const G = window.A1_GRAMMAR || { rules: [] };
const W = window.A1_WORDS || { topics: [] };
const S = window.A1_STORIES || { stories: [] };
const RULES = (G.rules || []).slice().sort((a, b) => (a.order || 99) - (b.order || 99));
const TOPICS = W.topics || [];
const STORIES = S.stories || [];
const ALL_WORDS = TOPICS.flatMap(t => (t.words || []).map(w => Object.assign({ topic: t }, w)));
const LEVELS = [...new Set([...RULES, ...TOPICS, ...STORIES, ...ALL_WORDS].map(x => x.level).filter(Boolean))].sort();
const WRITE_TOTAL = itemsDictation().length + itemsTranslation().length + itemsWordOrder().length;

const $ = s => document.querySelector(s), view = $("#view");
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const jsq = s => esc(JSON.stringify(String(s == null ? "" : s)));

/* ---------- Progress on the device ---------- */
const PKEY = "a1progress.v2";
let progress = (() => {
  try { const p = JSON.parse(localStorage.getItem(PKEY) || "{}"); return Object.assign({ grammar: {}, stories: {}, words: {}, lastStory: null, lastRule: null, level: "all" }, p); }
  catch (e) { return { grammar: {}, stories: {}, words: {}, lastStory: null, lastRule: null, level: "all" }; }
})();
function save() { try { localStorage.setItem(PKEY, JSON.stringify(progress)); } catch (e) {} }
const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
const doneCount = o => Object.keys(o).filter(k => o[k]).length;

/* ---------- Navigation ---------- */
let nav = "home", stack = [];
function setTitle(t) { $("#screenTitle").textContent = t; }
function setNav(n) {
  nav = n;
  document.querySelectorAll("#bottomnav button").forEach(b => b.classList.toggle("on", b.dataset.nav === n));
}
function showPlayer(on) {
  $("#player").classList.toggle("hidden", !on);
  document.body.classList.toggle("playing", !!on);
  if (!on) speech.story = null;
}
function go(fn, navName, title) {
  stopSpeech(); stack.push(fn); fn(); if (navName) setNav(navName);
  if (title) setTitle(title);
  $("#backBtn").classList.toggle("hidden", stack.length <= 1);
  if (navName !== "stories") showPlayer(false);
  window.scrollTo(0, 0);
}
function reset(fn, navName, title) {
  stopSpeech(); stack = [fn]; fn(); setNav(navName);
  if (title) setTitle(title);
  $("#backBtn").classList.add("hidden"); showPlayer(false); window.scrollTo(0, 0);
}
$("#backBtn").onclick = () => {
  stopSpeech(); if (stack.length > 1) stack.pop();
  stack[stack.length - 1]();
  $("#backBtn").classList.toggle("hidden", stack.length <= 1); window.scrollTo(0, 0);
};
const SCREENS = { home: "A1 English", grammar: "Grammar", words: "Words", stories: "Stories", writing: "Writing" };
document.querySelectorAll("#bottomnav button").forEach(b => b.onclick = () => {
  const n = b.dataset.nav;
  reset({ home, grammar, words, stories, writing }[n], n, SCREENS[n]);
});
window.appBack = function () { if (stack.length > 1) { $("#backBtn").click(); return true; } return false; };

/* ---------- Speech (phone TTS with word highlighting) ---------- */
let speech = { playing: false, paused: false, story: null, idx: 0, utter: 0, rangeSeen: false, timer: null, wordIdx: -1 };
function rate() { return parseFloat($("#speed").value); }
$("#speed").oninput = e => { $("#speedVal").textContent = parseFloat(e.target.value).toFixed(2) + "×"; };
function speakRaw(text, id) {
  speech.rangeSeen = false;
  if (window.Android && Android.speak) { Android.speak(text, String(id), rate()); }
  else if (window.speechSynthesis) {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text); u.lang = "en-US"; u.rate = rate();
    const v = speechSynthesis.getVoices().filter(v => v.lang && v.lang.startsWith("en"))[0];
    if (v) u.voice = v;
    u.onboundary = e => { if (e.charIndex !== undefined) window.onTtsRange(String(id), e.charIndex, e.charIndex + (e.charLength || 1)); };
    u.onend = () => window.onTtsDone(String(id)); u.onerror = () => window.onTtsDone(String(id));
    speechSynthesis.speak(u);
  } else { setTimeout(() => window.onTtsDone(String(id)), 700); }
}
function setPlayIcon(playing) { $("#playBtn").innerHTML = icon(playing ? "pause" : "play", "lg"); }
function stopSpeech() {
  speech.playing = false; speech.paused = false; clearInterval(speech.timer);
  if (window.Android && Android.stop) Android.stop();
  if (window.speechSynthesis) speechSynthesis.cancel();
  setPlayIcon(false);
  document.querySelectorAll(".sentence.active").forEach(e => e.classList.remove("active"));
  document.querySelectorAll(".word.on").forEach(e => e.classList.remove("on"));
}
function speakOne(text) { stopSpeech(); speakRaw(text, ++speech.utter); }
function wordsOf(el) { return [...el.querySelectorAll(".word")]; }
function highlightWord(sentEl, charPos) {
  const ws = wordsOf(sentEl); let cur = -1;
  ws.forEach((w, i) => { if (charPos >= +w.dataset.start) cur = i; });
  if (cur !== speech.wordIdx) { speech.wordIdx = cur; ws.forEach((w, i) => w.classList.toggle("on", i === cur)); }
}
function playSentence(i) {
  const st = speech.story; if (!st) return;
  if (i >= st.sentences.length) { finishStory(); return; }
  speech.idx = i; speech.playing = true; speech.paused = false; speech.wordIdx = -1;
  setPlayIcon(true);
  $("#playerHint").textContent = "Tap any sentence to hear it from there.";
  document.querySelectorAll(".sentence").forEach((e, j) => e.classList.toggle("active", j === i));
  document.querySelectorAll(".word.on").forEach(e => e.classList.remove("on"));
  const el = document.querySelector(`.sentence[data-i="${i}"]`);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  const text = st.sentences[i].en, id = ++speech.utter;
  speakRaw(text, id);
  clearInterval(speech.timer);
  const estMs = Math.max(900, (text.length / (13.5 * rate())) * 1000), t0 = Date.now();
  speech.timer = setInterval(() => {
    if (speech.rangeSeen || !speech.playing) { clearInterval(speech.timer); return; }
    const p = Math.min(1, (Date.now() - t0) / estMs);
    if (el) highlightWord(el, Math.floor(p * text.length));
  }, 90);
}
window.onTtsRange = function (id, start) {
  if (+id !== speech.utter || !speech.playing) return;
  speech.rangeSeen = true;
  const el = document.querySelector(`.sentence[data-i="${speech.idx}"]`);
  if (el) highlightWord(el, start);
};
window.onTtsDone = function (id) {
  if (+id !== speech.utter || !speech.playing || speech.paused) return;
  clearInterval(speech.timer);
  setTimeout(() => { if (speech.playing && !speech.paused) playSentence(speech.idx + 1); }, 240);
};
window.onTtsError = function (id) {
  if (+id !== speech.utter) return;
  stopSpeech();
  $("#playerHint").textContent = "No English voice on this phone. Install English (US) voice data in Settings, then reopen the app.";
};
function finishStory() {
  const st = speech.story; stopSpeech();
  if (st) { progress.stories[st.id] = true; save(); }
  const q = document.querySelector("#storyQuestion"); if (q) q.scrollIntoView({ behavior: "smooth", block: "center" });
}
$("#playBtn").onclick = () => {
  if (!speech.story) return;
  if (speech.playing && !speech.paused) {
    speech.paused = true; speech.playing = false; clearInterval(speech.timer);
    if (window.Android && Android.stop) Android.stop(); if (window.speechSynthesis) speechSynthesis.cancel();
    setPlayIcon(false);
  } else { playSentence(speech.idx || 0); }
};
$("#repeatSent").onclick = () => { if (speech.story) playSentence(speech.idx || 0); };
$("#nextSent").onclick = () => { if (speech.story) playSentence(Math.min(speech.story.sentences.length - 1, (speech.idx || 0) + 1)); };
$("#prevSent").onclick = () => { if (speech.story) playSentence(Math.max(0, (speech.idx || 0) - 1)); };

/* Latin words inside an Arabic sentence need bidi isolation, otherwise the
   sentence punctuation jumps to the wrong end of the line. */
const LATIN_RUN = /([A-Za-z][A-Za-z0-9'\u2019\-]*(?:[ .,!?;:/&+]+[A-Za-z0-9'\u2019\-]+)*[.,!?;:]?)/g;
function bidi(t) { return String(t == null ? "" : t).replace(LATIN_RUN, "\u2066$1\u2069"); }
function arText(t) { return esc(bidi(t)); }

/* ---------- Small pieces ---------- */
function line(en, ar) { return `<div class="line"><span class="en">${esc(en)}</span>${ar ? `<span class="ar-shade">${arText(ar)}</span>` : ""}</div>`; }
function levelBadge(lv) { return lv ? `<span class="lvl">${esc(lv)}</span>` : ""; }
function bar(p) { return `<div class="bar"><i style="width:${p}%"></i></div>`; }
function row(kind, title, sub, tail, onclick) {
  return `<div class="row" onclick="${onclick}">
    <div class="glyph">${icon(kind)}</div>
    <div class="grow"><h3>${title}</h3>${sub ? `<p>${sub}</p>` : ""}</div>
    <div class="tail${tail === "ok" ? " ok" : ""}">${tail === "ok" ? icon("check", "sm") : icon("forward", "sm")}</div></div>`;
}
/* The Arabic explanation arrives as one long string. Split it into one
   sentence per paragraph, and lift every English example out of the sentence
   onto its own line, so the Arabic never has to wrap around it. A single
   English word inside a sentence (I, am, not) stays inline where it belongs. */
const LATIN_PHRASE = /[A-Za-z][A-Za-z0-9'\u2019\-]*(?:[ ,]+[A-Za-z0-9'\u2019\-]+)*/g;
function arabicParagraphs(text) {
  let out = "";
  const sentences = String(text || "").split(/(?<=[.!؟])\s+/).filter(s => s.trim());
  for (const s of sentences) {
    const parts = [];
    let last = 0, m;
    LATIN_PHRASE.lastIndex = 0;
    while ((m = LATIN_PHRASE.exec(s))) {
      if (m[0].trim().split(/\s+/).length < 2 || !/^[A-Z]/.test(m[0])) continue;
      let end = m.index + m[0].length;
      if (/[.!?]/.test(s[end] || "")) end++;
      parts.push({ ar: s.slice(last, m.index) });
      parts.push({ ex: s.slice(m.index, end) });
      last = end;
      LATIN_PHRASE.lastIndex = end;
    }
    parts.push({ ar: s.slice(last) });
    for (const p of parts) {
      if (p.ex) { out += `<p class="ar-ex">${esc(p.ex.trim())}</p>`; continue; }
      const t = p.ar.replace(/^[،,.\s]+/, "")
        .replace(/\s*[،,]?\s*(زي|مثل)\s*[،,]?\s*$/, " $1:").trim();
      if ((t.match(/[\u0600-\u06FF]/g) || []).length < 2) continue;
      out += `<p class="ar-p">${arText(t)}</p>`;
    }
  }
  return out;
}

/* ---------- Home ---------- */
function home() {
  const gDone = doneCount(progress.grammar), sDone = doneCount(progress.stories), wDone = doneCount(progress.words);
  const wWrite = Math.min(Object.keys(wstore).length, WRITE_TOTAL);
  const next = STORIES.find(s => s.id === progress.lastStory) || STORIES[0];
  const nextRule = RULES.find(r => !progress.grammar[r.id]) || RULES[0];
  view.innerHTML = `
  <section class="hero"><h1>Hello, Youssef</h1>
  <p>Four sections: the rules, the words, stories that use both, and writing practice.</p>
  <span class="ar-shade">أربع أقسام: القواعد، الكلمات، القصص اللي بتستخدمهم، والكتابة.</span></section>
  <div class="grid">
    <button class="tile" onclick="go(grammar,'grammar','Grammar')"><span class="glyph">${icon("rule")}</span>
      <h3>Grammar</h3><p>${gDone} of ${RULES.length} rules learned</p>${bar(pct(gDone, RULES.length))}</button>
    <button class="tile" onclick="go(words,'words','Words')"><span class="glyph">${icon("word")}</span>
      <h3>Words</h3><p>${wDone} of ${ALL_WORDS.length} words known</p>${bar(pct(wDone, ALL_WORDS.length))}</button>
    <button class="tile" onclick="go(stories,'stories','Stories')"><span class="glyph">${icon("story")}</span>
      <h3>Stories</h3><p>${sDone} of ${STORIES.length} stories read</p>${bar(pct(sDone, STORIES.length))}</button>
    <button class="tile" onclick="go(writing,'writing','Writing')"><span class="glyph">${icon("write")}</span>
      <h3>Writing</h3><p>${wWrite} of ${WRITE_TOTAL} sentences right</p>${bar(pct(wWrite, WRITE_TOTAL))}</button>
  </div>
  ${next ? `<h2 class="section">Continue reading</h2>
  <div class="panel">${row("story", `${esc(next.title)} ${levelBadge(next.level)}`, arText(next.titleAr), "", `openStory('${next.id}')`)}</div>` : ""}
  ${nextRule ? `<h2 class="section">Continue grammar</h2>
  <div class="panel">${row("rule", `${esc(nextRule.title)} ${levelBadge(nextRule.level)}`, arText(nextRule.titleAr), "", `openRule('${nextRule.id}')`)}</div>` : ""}
  <p class="footnote">Progress is saved on this phone.</p>`;
}

/* ---------- Grammar ---------- */
function grammar() {
  const done = doneCount(progress.grammar);
  view.innerHTML = `<p class="lede" style="margin-top:8px">${done} of ${RULES.length} rules learned. The explanation is in Arabic; the examples are English.</p>
  <div class="panel" style="margin-top:16px">${RULES.map(r =>
    row("rule", `${esc(r.title)} ${levelBadge(r.level)}`, arText(r.titleAr),
      progress.grammar[r.id] ? "ok" : "", `openRule('${r.id}')`)).join("")}</div>`;
}
function openRule(id) {
  const r = RULES.find(x => x.id === id); if (!r) return;
  progress.lastRule = id; save();
  const related = STORIES.filter(s => (s.grammarIds || []).includes(id));
  go(() => {
    view.innerHTML = `
    <div class="rulehead"><div class="meta">${icon("rule")}${levelBadge(r.level)}</div>
      <h1>${esc(r.title)}</h1><span class="ar-shade">${arText(r.titleAr)}</span></div>
    <h2 class="section ar-h" dir="rtl">الشرح</h2>
    ${arabicParagraphs(r.explanationAr)}
    <h2 class="section ar-h" dir="rtl">إمتى تستخدمه</h2>
    ${arabicParagraphs(r.whenAr)}
    <h2 class="section ar-h" dir="rtl">الشكل</h2>
    <div class="panel">${(r.form || []).map(f => `<div class="formrow"><span class="k">${esc(f.en)}</span><span class="v">${arText(f.ar)}</span></div>`).join("")}</div>
    <h2 class="section ar-h" dir="rtl">أمثلة</h2>
    <div class="panel">${(r.examples || []).map(e => `<div class="example" onclick="speakOne(${jsq(e.en)})">
      <span class="spk">${icon("speaker", "sm")}</span><div class="grow">${line(e.en, e.ar)}</div></div>`).join("")}</div>
    <h2 class="section ar-h" dir="rtl">أخطاء شائعة</h2>
    <div class="panel">${(r.mistakes || []).map(m => `<div class="mistake"><div class="wrong">${esc(m.wrong)}</div>
      <div class="right">${esc(m.right)}</div><span class="ar-shade">${arText(m.whyAr)}</span></div>`).join("")}</div>
    <div style="margin-top:22px"><button class="btn ${progress.grammar[id] ? "secondary" : ""}" onclick="toggleRule('${id}',this)">
      ${progress.grammar[id] ? "Learned" : "Mark as learned"}</button></div>
    ${related.length ? `<h2 class="section">Stories for this rule</h2><div class="panel">${related.map(storyRow).join("")}</div>` : ""}`;
  }, "grammar", "Grammar");
}
function toggleRule(id, btn) {
  progress.grammar[id] = !progress.grammar[id]; save();
  btn.className = "btn " + (progress.grammar[id] ? "secondary" : "");
  btn.textContent = progress.grammar[id] ? "Learned" : "Mark as learned";
}

/* ---------- Word bank ---------- */
function words() {
  const lv = progress.level || "all";
  const list = TOPICS.filter(t => lv === "all" || t.level === lv || (t.words || []).some(w => w.level === lv));
  view.innerHTML = `<p class="lede" style="margin-top:8px">${doneCount(progress.words)} of ${ALL_WORDS.length} words known. Tap a word to hear it, then mark it when it stays in your head.</p>
  <div class="chips" style="margin-top:16px"><button class="chip ${lv === "all" ? "on" : ""}" onclick="setLevel('all')">All levels</button>
  ${LEVELS.map(l => `<button class="chip ${lv === l ? "on" : ""}" onclick="setLevel('${l}')">${esc(l)}</button>`).join("")}</div>
  <div class="grid">${list.map(t => {
      const ws = (t.words || []).filter(w => lv === "all" || w.level === lv);
      const known = ws.filter(w => progress.words[t.id + "/" + w.en]).length;
      return `<button class="tile" onclick="openTopic('${t.id}')"><span class="glyph">${icon("word")}</span>
        <h3>${esc(t.title)} ${levelBadge(t.level)}</h3><p>${known} of ${ws.length} known</p>${bar(pct(known, ws.length))}</button>`;
    }).join("")}</div>`;
}
function setLevel(l) { progress.level = l; save(); words(); }
function openTopic(id) {
  const t = TOPICS.find(x => x.id === id); if (!t) return;
  const lv = progress.level || "all";
  const ws = (t.words || []).filter(w => lv === "all" || w.level === lv);
  go(() => {
    view.innerHTML = `<h2 class="section">${esc(t.title)} ${levelBadge(t.level)}</h2>
    <span class="ar-shade" style="text-align:right">${arText(t.titleAr)}</span>
    <p class="lede">${ws.length} words. Tap the word to hear it, tap the sentence to hear the example.</p>
    <div class="wordgrid" style="margin-top:16px">${ws.map(w => {
      const key = t.id + "/" + w.en, known = !!progress.words[key];
      return `<div class="wordcard">
        <div class="top"><span class="en">${esc(w.en)}</span>
          <button class="spk" onclick="speakOne(${jsq(w.en)})" aria-label="Listen">${icon("speaker", "sm")}</button></div>
        ${w.pos ? `<span class="pos">${esc(w.pos)}</span>` : ""}
        <span class="ar-shade">${arText(w.ar)}</span>
        ${w.example ? `<button class="ex" onclick="speakOne(${jsq(w.example.en)})">${esc(w.example.en)}<span class="ar-shade">${arText(w.example.ar)}</span></button>` : ""}
        <button class="know ${known ? "on" : ""}" onclick="toggleWord('${t.id}',${jsq(w.en)},this)">
          ${known ? icon("check", "sm") + "Known" : "Mark as known"}</button>
      </div>`;
    }).join("")}</div>
    <p class="footnote">Wrong spelling or meaning? Practice these words in Writing.</p>`;
  }, "words", "Words");
}
function toggleWord(topicId, en, btn) {
  const key = topicId + "/" + en, on = !progress.words[key];
  if (on) progress.words[key] = true; else delete progress.words[key];
  save();
  btn.classList.toggle("on", on);
  btn.innerHTML = on ? icon("check", "sm") + "Known" : "Mark as known";
}

/* ---------- Stories ---------- */
function storyRow(s) {
  return row("story", `${s.number ? s.number + ". " : ""}${esc(s.title)} ${levelBadge(s.level)}`,
    `<span dir="rtl">${arText(s.titleAr)}</span>` + (s.minutes ? ` <span dir="ltr">· ${s.minutes} min</span>` : ""),
    progress.stories[s.id] ? "ok" : "", `openStory('${s.id}')`);
}
let storyFilter = "all";
function stories() {
  view.innerHTML = `<p class="lede" style="margin-top:8px">${doneCount(progress.stories)} of ${STORIES.length} read. Press play and follow the highlight.</p>
  <div class="chips" style="margin-top:16px"><button class="chip ${storyFilter === "all" ? "on" : ""}" onclick="setStoryLevel('all')">All levels</button>
  ${LEVELS.map(l => `<button class="chip ${storyFilter === l ? "on" : ""}" onclick="setStoryLevel('${l}')">${esc(l)}</button>`).join("")}</div>
  <div class="panel">${STORIES.filter(s => storyFilter === "all" || s.level === storyFilter).map(storyRow).join("")}</div>`;
}
function setStoryLevel(l) { storyFilter = l; stories(); }
function sentenceHTML(s, i) {
  let pos = 0;
  const words = s.en.split(/(\s+)/).map(part => {
    const start = pos; pos += part.length;
    if (/^\s+$/.test(part) || part === "") return part;
    return `<span class="word" data-start="${start}">${esc(part)}</span>`;
  }).join("");
  return `<div class="sentence" data-i="${i}" onclick="tapSentence(${i})">
    <span class="en">${words}</span><span class="ar-shade">${arText(s.ar)}</span></div>`;
}
function tapSentence(i) { if (speech.story) playSentence(i); }
function openStory(id) {
  const s = STORIES.find(x => x.id === id); if (!s) return;
  const rules = (s.grammarIds || []).map(gid => RULES.find(r => r.id === gid)).filter(Boolean);
  progress.lastStory = id; save();
  go(() => {
    speech.story = s; speech.idx = 0;
    showPlayer(true); setPlayIcon(false);
    view.innerHTML = `
    <div class="rulehead"><div class="meta">${icon("story")}${levelBadge(s.level)}</div>
      <h1>${esc(s.title)}</h1><span class="ar-shade">${arText(s.titleAr)}</span>
      ${s.summaryAr ? `<p class="lede">${arText(s.summaryAr)}</p>` : ""}</div>
    <div id="sentences" style="margin-top:14px">${(s.sentences || []).map(sentenceHTML).join("")}</div>
    <h2 class="section">Key words</h2>
    <div>${(s.keyWords || []).map(k => `<button class="kw" onclick="speakOne(${jsq(k.en)})">${icon("speaker", "sm")}${esc(k.en)} <span class="ar">${arText(k.ar)}</span></button>`).join("")}</div>
    ${s.question ? `<h2 class="section" id="storyQuestion">Check your understanding</h2>
    <div class="panel" style="padding:16px">${line(s.question.q, s.question.qAr)}
      <div id="qOpts">${(s.question.options || []).map((o, i) => `<button class="opt" onclick="answerStory('${s.id}',${i},this)">${esc(o)}</button>`).join("")}</div>
      <div id="qFeed" class="feedback"></div></div>` : ""}
    ${rules.length ? `<h2 class="section">Grammar in this story</h2><div class="panel">${rules.map(r =>
      row("rule", esc(r.title), arText(r.titleAr), "", `openRule('${r.id}')`)).join("")}</div>` : ""}
    <div style="display:flex;gap:10px;margin-top:20px;flex-wrap:wrap">
      ${storyNeighbour(s, -1)}${storyNeighbour(s, 1)}
    </div>`;
  }, "stories", "Stories");
}
function storyNeighbour(s, d) {
  const i = STORIES.indexOf(s), t = STORIES[i + d];
  if (!t) return "";
  return d < 0
    ? `<button class="btn secondary" onclick="openStory('${t.id}')">${icon("back", "sm")}${esc(t.title)}</button>`
    : `<button class="btn" onclick="openStory('${t.id}')">${esc(t.title)}${icon("forward", "sm")}</button>`;
}
function answerStory(id, i, btn) {
  const s = STORIES.find(x => x.id === id), ok = i === s.question.answer;
  document.querySelectorAll("#qOpts .opt").forEach((b, j) => {
    b.classList.toggle("correct", j === s.question.answer);
    if (j === i && !ok) b.classList.add("wrong"); b.disabled = true;
  });
  $("#qFeed").innerHTML = ok ? "Correct. Well read." : "Not this one. Listen again and look at the green answer.";
  if (ok) { progress.stories[id] = true; save(); }
}

reset(home, "home", SCREENS.home);
