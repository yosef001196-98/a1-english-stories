"use strict";
/* A1 English Stories — app shell.
   Reads three data files (data/grammar.js, data/words.js, data/stories.js).
   No content lives in this file: adding a rule, word or story means editing
   those files only. */
const G = window.A1_GRAMMAR || { rules: [] };
const W = window.A1_WORDS || { topics: [] };
const S = window.A1_STORIES || { stories: [] };
const RULES = (G.rules || []).slice().sort((a, b) => (a.order || 99) - (b.order || 99));
const TOPICS = W.topics || [];
const STORIES = S.stories || [];
const ALL_WORDS = TOPICS.flatMap(t => (t.words || []).map(w => Object.assign({ topic: t }, w)));
const LEVELS = [...new Set([...RULES, ...TOPICS, ...STORIES, ...ALL_WORDS].map(x => x.level).filter(Boolean))].sort();

const $ = s => document.querySelector(s), view = $("#view");
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
/* A JS string safe to drop inside a double-quoted onclick attribute. */
const jsq = s => esc(JSON.stringify(String(s == null ? "" : s)));

/* ---------- Progress on the device ---------- */
const PKEY = "a1progress.v2";
let progress = (() => {
  try { const p = JSON.parse(localStorage.getItem(PKEY) || "{}"); return Object.assign({ grammar: {}, stories: {}, words: {}, lastStory: null, lastRule: null, level: "all" }, p); }
  catch (e) { return { grammar: {}, stories: {}, words: {}, lastStory: null, lastRule: null, level: "all" }; }
})();
function save() { try { localStorage.setItem(PKEY, JSON.stringify(progress)); } catch (e) {} paintStars(); }
function paintStars() {
  const n = Object.keys(progress.stories).length + Object.keys(progress.grammar).length + Object.keys(progress.words).length;
  $("#starCount").textContent = n;
}
const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
const doneCount = o => Object.keys(o).filter(k => o[k]).length;

/* ---------- Navigation ---------- */
let nav = "home", stack = [];
function setNav(n) { nav = n; document.querySelectorAll("#bottomnav button").forEach(b => b.classList.toggle("on", b.dataset.nav === n)); }
function showPlayer(on) {
  $("#player").classList.toggle("hidden", !on);
  document.body.classList.toggle("playing", !!on);
  if (!on) speech.story = null;
}
function go(fn, navName) {
  stopSpeech(); stack.push(fn); fn(); if (navName) setNav(navName);
  $("#backBtn").classList.toggle("hidden", stack.length <= 1);
  if (navName !== "stories") showPlayer(false);
  window.scrollTo(0, 0);
}
function reset(fn, navName) {
  stopSpeech(); stack = [fn]; fn(); setNav(navName);
  $("#backBtn").classList.add("hidden"); showPlayer(false); window.scrollTo(0, 0);
}
$("#backBtn").onclick = () => {
  stopSpeech(); if (stack.length > 1) stack.pop(); stack[stack.length - 1]();
  $("#backBtn").classList.toggle("hidden", stack.length <= 1); window.scrollTo(0, 0);
};
document.querySelectorAll("#bottomnav button").forEach(b => b.onclick = () => {
  const n = b.dataset.nav; reset({ home, grammar, words, stories, writing }[n], n);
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
function stopSpeech() {
  speech.playing = false; speech.paused = false; clearInterval(speech.timer);
  if (window.Android && Android.stop) Android.stop();
  if (window.speechSynthesis) speechSynthesis.cancel();
  $("#playBtn").textContent = "▶";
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
  $("#playBtn").textContent = "⏸";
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
  setTimeout(() => { if (speech.playing && !speech.paused) playSentence(speech.idx + 1); }, 260);
};
window.onTtsError = function (id) {
  if (+id !== speech.utter) return;
  stopSpeech();
  $("#playerHint").textContent = "No English voice found on this phone. Install English (US) voice data in Settings, then reopen the app.";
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
    $("#playBtn").textContent = "▶";
  } else { playSentence(speech.idx || 0); }
};
$("#repeatSent").onclick = () => { if (speech.story) playSentence(speech.idx || 0); };
$("#nextSent").onclick = () => { if (speech.story) playSentence(Math.min(speech.story.sentences.length - 1, (speech.idx || 0) + 1)); };
$("#prevSent").onclick = () => { if (speech.story) playSentence(Math.max(0, (speech.idx || 0) - 1)); };

/* ---------- Small pieces ---------- */
function line(en, ar) { return `<div class="line"><span class="en">${esc(en)}</span><span class="ar-shade">${esc(ar)}</span></div>`; }
function levelBadge(lv) { return lv ? `<span class="lvl">${esc(lv)}</span>` : ""; }
function sampleMark(o) { return o && o.sample ? '<span class="sample">sample</span>' : ""; }
function bar(p) { return `<div class="bar"><i style="width:${p}%"></i></div>`; }
function isSample() { return !!(G.meta && G.meta.sample) || !!(W.meta && W.meta.sample) || !!(S.meta && S.meta.sample); }
function sampleNote() {
  return isSample() ? '<p class="sample-note">Sample content is loaded. The full A1 set goes into the three data files.</p>' : "";
}
function sectionProgress(title, sub, done, total) {
  const p = pct(done, total);
  return `<div class="card"><div class="progresswrap">
    <div class="ring" style="--p:${p}"><div>${p}%</div></div>
    <div style="flex:1"><b>${esc(title)}</b><p class="small">${esc(sub)}</p>${bar(p)}
    <p class="small">${done} of ${total} done</p></div></div></div>`;
}

/* ---------- Home ---------- */
function home() {
  const gDone = doneCount(progress.grammar), sDone = doneCount(progress.stories), wDone = doneCount(progress.words);
  const next = STORIES.find(s => s.id === progress.lastStory) || STORIES[0];
  const nextRule = RULES.find(r => !progress.grammar[r.id]) || RULES[0];
  view.innerHTML = `
  <section class="hero"><h1>Hello, Youssef 👋</h1>
  <p>A1 English, in three parts: the rules, the words, and stories that use both.</p>
  <span class="ar-shade">إنجليزي مستوى A1 في تلات حاجات: القواعد، الكلمات، والقصص اللي بتستخدمهم.</span></section>
  ${sampleNote()}
  <div class="grid">
    <div class="card tap" onclick="go(grammar,'grammar')"><div class="bigicon">🎓</div><h3>Grammar</h3>
      <p>${gDone} / ${RULES.length} rules learned</p>${bar(pct(gDone, RULES.length))}</div>
    <div class="card tap" onclick="go(words,'words')"><div class="bigicon">🔤</div><h3>Words</h3>
      <p>${wDone} / ${ALL_WORDS.length} words known</p>${bar(pct(wDone, ALL_WORDS.length))}</div>
    <div class="card tap" onclick="go(stories,'stories')"><div class="bigicon">📖</div><h3>Stories</h3>
      <p>${sDone} / ${STORIES.length} stories read</p>${bar(pct(sDone, STORIES.length))}</div>
    <div class="card tap" onclick="go(writing,'writing')"><div class="bigicon">✍️</div><h3>Writing</h3>
      <p>Dictation, translation and word order</p></div>
    <div class="card tap" onclick="go(grammar,'grammar')"><div class="bigicon">🧭</div><h3>Where to start</h3>
      <p>${nextRule ? "Next rule: " + esc(nextRule.title) : "All rules done"}</p></div>
  </div>
  ${next ? `<h2 class="section">Continue reading</h2>
  <div class="rowcard" onclick="openStory('${next.id}')">
    <div class="avatar">${next.icon || "📖"}</div>
    <div class="grow"><h3>${esc(next.title)} ${levelBadge(next.level)}</h3><p>${esc(next.titleAr)}</p></div>
    <div class="continue-arrow">›</div></div>` : ""}
  <h2 class="section">Your progress</h2>
  ${sectionProgress("Grammar", "Rules you marked as learned", gDone, RULES.length)}
  <div style="height:12px"></div>
  ${sectionProgress("Words", "Words you marked as known", wDone, ALL_WORDS.length)}
  <div style="height:12px"></div>
  ${sectionProgress("Stories", "Stories you finished", sDone, STORIES.length)}
  <div style="height:12px"></div>
  ${sectionProgress("Writing", "Sentences you got right at least once", Math.min(Object.keys(wstore).length, itemsDictation().length + itemsTranslation().length + itemsWordOrder().length), itemsDictation().length + itemsTranslation().length + itemsWordOrder().length)}`;
}

/* ---------- Grammar ---------- */
function grammar() {
  const done = doneCount(progress.grammar);
  view.innerHTML = `<h2 class="section" style="margin-top:2px">Grammar 🎓</h2>
  <p class="small">${done} of ${RULES.length} rules learned. The explanation is in Arabic; the examples are English.</p>
  ${sampleNote()}
  <div class="list">${RULES.map(r => `
    <div class="rowcard" onclick="openRule('${r.id}')">
      <div class="avatar">${progress.grammar[r.id] ? "✓" : "🎓"}</div>
      <div class="grow"><h3>${esc(r.title)} ${levelBadge(r.level)}</h3><p>${esc(r.titleAr)}</p></div>
      <div class="${progress.grammar[r.id] ? "done" : ""}">${progress.grammar[r.id] ? "✓" : "›"}</div></div>`).join("")}</div>`;
}
function openRule(id) {
  const r = RULES.find(x => x.id === id); if (!r) return;
  progress.lastRule = id; save();
  const related = STORIES.filter(s => (s.grammarIds || []).includes(id));
  go(() => {
    view.innerHTML = `
    <div class="rulebox"><div class="bigicon">🎓</div>
      <h2 style="margin:6px 0">${esc(r.title)} ${levelBadge(r.level)}</h2>
      <p class="small" style="margin:0">${esc(r.titleAr)}</p>${sampleMark(r)}</div>
    <h2 class="section ar-h" dir="rtl">الشرح</h2>
    <div class="card"><p class="ar-explain">${esc(r.explanationAr)}</p></div>
    <h2 class="section ar-h" dir="rtl">إمتى تستخدمه</h2>
    <div class="card"><p class="ar-explain">${esc(r.whenAr)}</p></div>
    <h2 class="section ar-h" dir="rtl">الشكل</h2>
    <div class="card">${(r.form || []).map(f => `<div class="formline">${line(f.en, f.ar)}</div>`).join("")}</div>
    <h2 class="section ar-h" dir="rtl">أمثلة 🔊</h2>
    ${(r.examples || []).map(e => `<div class="card tap" style="margin-bottom:10px" onclick="speakOne(${jsq(e.en)})">${line(e.en, e.ar)}</div>`).join("")}
    <h2 class="section ar-h" dir="rtl">أخطاء شائعة ⚠️</h2>
    ${(r.mistakes || []).map(m => `<div class="mistake">${line(m.wrong + "  ✗", "")}${line(m.right + "  ✓", m.whyAr)}</div>`).join("")}
    <div style="margin-top:24px"><button class="btn ${progress.grammar[id] ? "secondary" : ""}" onclick="toggleRule('${id}',this)">
      ${progress.grammar[id] ? "✓ Learned" : "Mark as learned"}</button></div>
    ${related.length ? `<h2 class="section">Stories for this rule 📖</h2><div class="list">${related.map(storyRow).join("")}</div>` : ""}`;
  }, "grammar");
}
function toggleRule(id, btn) {
  progress.grammar[id] = !progress.grammar[id]; save();
  btn.className = "btn " + (progress.grammar[id] ? "secondary" : "");
  btn.textContent = progress.grammar[id] ? "✓ Learned" : "Mark as learned";
}

/* ---------- Word bank ---------- */
function words() {
  const lv = progress.level || "all";
  const list = TOPICS.filter(t => lv === "all" || t.level === lv || (t.words || []).some(w => w.level === lv));
  view.innerHTML = `<h2 class="section" style="margin-top:2px">Word bank 🔤</h2>
  <p class="small">${doneCount(progress.words)} of ${ALL_WORDS.length} words known. Tap a word to hear it, then mark it when it stays in your head.</p>
  ${sampleNote()}
  <div class="chips"><button class="chip ${lv === "all" ? "on" : ""}" onclick="setLevel('all')">All levels</button>
  ${LEVELS.map(l => `<button class="chip ${lv === l ? "on" : ""}" onclick="setLevel('${l}')">${esc(l)}</button>`).join("")}</div>
  <div class="grid">${list.map(t => {
      const ws = (t.words || []).filter(w => lv === "all" || w.level === lv);
      const known = ws.filter(w => progress.words[t.id + "/" + w.en]).length;
      return `<div class="card tap" onclick="openTopic('${t.id}')"><div class="bigicon">${t.icon || "🔤"}</div>
        <h3>${esc(t.title)} ${levelBadge(t.level)}</h3><p>${known} / ${ws.length} known</p>${bar(pct(known, ws.length))}</div>`;
    }).join("")}</div>`;
}
function setLevel(l) { progress.level = l; save(); words(); }
function openTopic(id) {
  const t = TOPICS.find(x => x.id === id); if (!t) return;
  const lv = progress.level || "all";
  const ws = (t.words || []).filter(w => lv === "all" || w.level === lv);
  go(() => {
    view.innerHTML = `<h2 class="section" style="margin-top:2px">${t.icon || "🔤"} ${esc(t.title)} ${levelBadge(t.level)}</h2>
    <span class="ar-shade" style="text-align:right">${esc(t.titleAr)}</span>
    <p class="small">${ws.length} words. Tap the word to hear it, tap the sentence to hear the example.</p>
    <div class="wordgrid">${ws.map(w => {
      const key = t.id + "/" + w.en, known = !!progress.words[key];
      return `<div class="wordcard">
        <button class="speaker" onclick="speakOne(${jsq(w.en)})" aria-label="Listen">🔊</button>
        <div class="en">${esc(w.en)} ${known ? '<span class="done">✓</span>' : ""}</div>
        <span class="ar-shade">${esc(w.ar)}${w.pos ? " · " + esc(w.pos) : ""}</span>
        ${w.example ? `<button class="ex" onclick="speakOne(${jsq(w.example.en)})">${esc(w.example.en)}<span class="ar-shade">${esc(w.example.ar)}</span></button>` : ""}
        <button class="know ${known ? "on" : ""}" onclick="toggleWord('${t.id}',${jsq(w.en)},this)">${known ? "✓ Known" : "Mark as known"}</button>
      </div>`;
    }).join("")}</div>`;
  }, "words");
}
function toggleWord(topicId, en, btn) {
  const key = topicId + "/" + en, on = !progress.words[key];
  progress.words[key] = on; if (!on) delete progress.words[key];
  save(); btn.classList.toggle("on", on); btn.textContent = on ? "✓ Known" : "Mark as known";
  const card = btn.closest(".wordcard"), en_el = card && card.querySelector(".en");
  if (en_el) en_el.innerHTML = esc(en) + (on ? ' <span class="done">✓</span>' : "");
}

/* ---------- Stories ---------- */
function storyRow(s) {
  return `<div class="rowcard" onclick="openStory('${s.id}')">
    <div class="avatar">${s.icon || "📖"}</div>
    <div class="grow"><h3>${s.number ? s.number + ". " : ""}${esc(s.title)} ${levelBadge(s.level)}</h3><p>${esc(s.titleAr)}</p>
    ${s.minutes ? `<span class="badge">${s.minutes} min</span>` : ""}</div>
    <div class="${progress.stories[s.id] ? "done" : ""}">${progress.stories[s.id] ? "✓" : "›"}</div></div>`;
}
let storyFilter = "all";
function stories() {
  view.innerHTML = `<h2 class="section" style="margin-top:2px">Stories 📖</h2>
  <p class="small">${doneCount(progress.stories)} of ${STORIES.length} read. Press play and follow the highlight.</p>
  ${sampleNote()}
  <div class="chips"><button class="chip ${storyFilter === "all" ? "on" : ""}" onclick="setStoryLevel('all')">All levels</button>
  ${LEVELS.map(l => `<button class="chip ${storyFilter === l ? "on" : ""}" onclick="setStoryLevel('${l}')">${esc(l)}</button>`).join("")}</div>
  <div class="list">${STORIES.filter(s => storyFilter === "all" || s.level === storyFilter).map(storyRow).join("")}</div>`;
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
    <span class="en">${words}</span><span class="ar-shade">${esc(s.ar)}</span></div>`;
}
function tapSentence(i) { if (speech.story) playSentence(i); }
function openStory(id) {
  const s = STORIES.find(x => x.id === id); if (!s) return;
  const rules = (s.grammarIds || []).map(gid => RULES.find(r => r.id === gid)).filter(Boolean);
  progress.lastStory = id; save();
  go(() => {
    speech.story = s; speech.idx = 0;
    showPlayer(true);
    view.innerHTML = `
    <div class="hero"><div class="bigicon">${s.icon || "📖"}</div>
      <h1>${esc(s.title)} ${levelBadge(s.level)}</h1>
      <span class="ar-shade">${esc(s.titleAr)}</span>
      <p style="margin-top:10px">${esc(s.summaryAr || "")}</p>${sampleMark(s)}</div>
    ${rules.length ? `<div class="rulebox" style="margin-top:14px"><b>🎓 Rules in this story</b>
      ${rules.map(r => `<div class="formline" style="cursor:pointer" onclick="openRule('${r.id}')">${line(r.title, r.titleAr)}</div>`).join("")}</div>` : ""}
    <p class="small">▶ Press play, or tap any sentence to hear it from there.</p>
    <div id="sentences">${(s.sentences || []).map(sentenceHTML).join("")}</div>
    <h2 class="section">Key words 🔊</h2>
    <div>${(s.keyWords || []).map(k => `<button class="kw" onclick="speakOne(${jsq(k.en)})">🔊 ${esc(k.en)} <span class="ar">${esc(k.ar)}</span></button>`).join("")}</div>
    ${s.question ? `<h2 class="section" id="storyQuestion">Check your understanding ✅</h2>
    <div class="card">${line(s.question.q, s.question.qAr)}
      <div id="qOpts">${(s.question.options || []).map((o, i) => `<button class="opt" onclick="answerStory('${s.id}',${i},this)">${esc(o)}</button>`).join("")}</div>
      <div id="qFeed" class="feedback"></div></div>` : ""}
    <div style="display:flex;gap:10px;margin-top:18px;flex-wrap:wrap">
      ${storyNeighbour(s, -1)}${storyNeighbour(s, 1)}
    </div>`;
  }, "stories");
}
function storyNeighbour(s, d) {
  const i = STORIES.indexOf(s), t = STORIES[i + d];
  if (!t) return "";
  return d < 0
    ? `<button class="btn secondary" onclick="openStory('${t.id}')">← ${esc(t.title)}</button>`
    : `<button class="btn" onclick="openStory('${t.id}')">${esc(t.title)} →</button>`;
}
function answerStory(id, i, btn) {
  const s = STORIES.find(x => x.id === id), ok = i === s.question.answer;
  document.querySelectorAll("#qOpts .opt").forEach((b, j) => {
    b.classList.toggle("correct", j === s.question.answer);
    if (j === i && !ok) b.classList.add("wrong"); b.disabled = true;
  });
  $("#qFeed").innerHTML = ok ? "🎉 Correct! Great reading." : "💪 Good try! Listen again and look at the green answer.";
  if (ok) { progress.stories[id] = true; save(); }
}

paintStars();
reset(home, "home");
