"use strict";
const D=window.DATA, $=s=>document.querySelector(s), view=$("#view");
let progress=JSON.parse(localStorage.getItem("a1progress")||'{"stories":{},"lessons":{},"quizBest":0,"lastStory":1}');
function save(){localStorage.setItem("a1progress",JSON.stringify(progress));$("#starCount").textContent=Object.keys(progress.stories).length;}
function esc(s){return s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));}
function line(en,ar,cls){return `<div class="line ${cls||""}"><span class="en">${esc(en)}</span><span class="ar-shade">${esc(ar)}</span></div>`;}
let nav="home", stack=[];
function setNav(n){nav=n;document.querySelectorAll("#bottomnav button").forEach(b=>b.classList.toggle("on",b.dataset.nav===n));}
function go(fn,navName){stopSpeech();stack.push(fn);fn();if(navName)setNav(navName);$("#backBtn").classList.toggle("hidden",stack.length<=1);window.scrollTo(0,0);}
function reset(fn,navName){stopSpeech();stack=[fn];fn();setNav(navName);$("#backBtn").classList.add("hidden");window.scrollTo(0,0);}
$("#backBtn").onclick=()=>{stopSpeech();if(stack.length>1){stack.pop();stack[stack.length-1]();}$("#backBtn").classList.toggle("hidden",stack.length<=1);window.scrollTo(0,0);};
document.querySelectorAll("#bottomnav button").forEach(b=>b.onclick=()=>{const n=b.dataset.nav;reset({home:home,lessons:lessons,stories:stories,words:words,quiz:quizHome}[n],n);});
window.appBack=function(){if(stack.length>1){$("#backBtn").click();return true;}return false;};

/* ---------- Speech with synced highlighting ---------- */
let speech={playing:false,paused:false,story:null,idx:0,utter:0,rangeSeen:false,timer:null,wordIdx:-1};
function rate(){return parseFloat($("#speed").value);}
$("#speed").oninput=e=>{$("#speedVal").textContent=parseFloat(e.target.value).toFixed(2)+"×";};
function speakRaw(text,id){
  speech.rangeSeen=false;
  if(window.Android&&Android.speak){Android.speak(text,String(id),rate());}
  else if(window.speechSynthesis){
    speechSynthesis.cancel();
    const u=new SpeechSynthesisUtterance(text);u.lang="en-US";u.rate=rate();
    const v=speechSynthesis.getVoices().filter(v=>v.lang&&v.lang.startsWith("en")).sort((a,b)=>(b.name.includes("Natural")||b.name.includes("Neural"))-(a.name.includes("Natural")||a.name.includes("Neural")))[0];
    if(v)u.voice=v;
    u.onboundary=e=>{if(e.charIndex!==undefined)window.onTtsRange(String(id),e.charIndex,e.charIndex+(e.charLength||1));};
    u.onend=()=>window.onTtsDone(String(id));u.onerror=()=>window.onTtsDone(String(id));
    speechSynthesis.speak(u);
  } else { setTimeout(()=>window.onTtsDone(String(id)),600); }
}
function stopSpeech(){
  speech.playing=false;speech.paused=false;clearInterval(speech.timer);
  if(window.Android&&Android.stop)Android.stop();
  if(window.speechSynthesis)speechSynthesis.cancel();
  $("#playBtn").textContent="▶";document.body.classList.remove("playing");
  document.querySelectorAll(".sentence.active").forEach(e=>e.classList.remove("active"));
  document.querySelectorAll(".word.on").forEach(e=>e.classList.remove("on"));
}
function speakOne(text){stopSpeech();speakRaw(text,++speech.utter);}
function wordsOf(el){return [...el.querySelectorAll(".word")];}
function highlightWord(sentEl,charPos){
  const ws=wordsOf(sentEl);let cur=-1;
  ws.forEach((w,i)=>{const st=+w.dataset.start;if(charPos>=st)cur=i;});
  if(cur!==speech.wordIdx){speech.wordIdx=cur;ws.forEach((w,i)=>w.classList.toggle("on",i===cur));}
}
function playSentence(i){
  const st=speech.story;if(!st)return;
  if(i>=st.sentences.length){finishStory();return;}
  speech.idx=i;speech.playing=true;speech.paused=false;speech.wordIdx=-1;
  $("#playBtn").textContent="⏸";document.body.classList.add("playing");
  document.querySelectorAll(".sentence").forEach((e,j)=>e.classList.toggle("active",j===i));
  document.querySelectorAll(".word.on").forEach(e=>e.classList.remove("on"));
  const el=document.querySelector(`.sentence[data-i="${i}"]`);
  if(el)el.scrollIntoView({behavior:"smooth",block:"center"});
  const text=st.sentences[i].en, id=++speech.utter;
  speakRaw(text,id);
  // Timed karaoke fallback (used unless real range events arrive)
  clearInterval(speech.timer);
  const words=text.split(/\s+/).length, estMs=Math.max(900,(text.length/(13.5*rate()))*1000);
  const t0=Date.now();
  speech.timer=setInterval(()=>{
    if(speech.rangeSeen||!speech.playing){clearInterval(speech.timer);return;}
    const p=Math.min(1,(Date.now()-t0)/estMs);
    if(el)highlightWord(el,Math.floor(p*text.length));
  },90);
}
window.onTtsRange=function(id,start,end){
  if(+id!==speech.utter||!speech.playing)return;
  speech.rangeSeen=true;
  const el=document.querySelector(`.sentence[data-i="${speech.idx}"]`);
  if(el)highlightWord(el,start);
};
window.onTtsDone=function(id){
  if(+id!==speech.utter||!speech.playing||speech.paused)return;
  clearInterval(speech.timer);
  setTimeout(()=>{if(speech.playing&&!speech.paused)playSentence(speech.idx+1);},260);
};
function finishStory(){
  const st=speech.story;stopSpeech();
  if(st){progress.stories[st.id]=true;progress.lastStory=Math.min(100,st.id+1);save();}
  const q=document.querySelector("#storyQuestion");if(q)q.scrollIntoView({behavior:"smooth",block:"center"});
}
$("#playBtn").onclick=()=>{
  if(!speech.story)return;
  if(speech.playing&&!speech.paused){ // pause: stop voice, keep place
    speech.paused=true;speech.playing=false;clearInterval(speech.timer);
    if(window.Android&&Android.stop)Android.stop();if(window.speechSynthesis)speechSynthesis.cancel();
    $("#playBtn").textContent="▶";
  } else { playSentence(speech.idx||0); }
};
$("#repeatSent").onclick=()=>{if(speech.story)playSentence(speech.idx||0);};
$("#nextSent").onclick=()=>{if(speech.story)playSentence(Math.min(speech.story.sentences.length-1,(speech.idx||0)+1));};
$("#prevSent").onclick=()=>{if(speech.story)playSentence(Math.max(0,(speech.idx||0)-1));};

/* ---------- Screens ---------- */
function home(){
  const done=Object.keys(progress.stories).length, lessonsDone=Object.keys(progress.lessons).length;
  const pct=Math.round(done); // of 100 stories
  const next=D.stories.find(s=>s.id===progress.lastStory)||D.stories[0];
  view.innerHTML=`
  <section class="hero"><h1>Hello, Youssef! 👋</h1>
  <p>Your complete A1 English course: 20 grammar lessons, 100 stories, 288 words, phrases and quizzes.</p>
  <span class="ar-shade" style="background:rgba(255,255,255,.18);color:#fff">كورس A1 كامل: ٢٠ درس قواعد و١٠٠ قصة وكلمات ومحادثات واختبارات.</span></section>
  <div class="grid">
    <div class="card tap" onclick="go(stories,'stories')"><div class="bigicon">📖</div><h3>100 Stories</h3><p>Listen with highlighting, sentence by sentence.</p></div>
    <div class="card tap" onclick="go(lessons,'lessons')"><div class="bigicon">🎓</div><h3>Grammar Lessons</h3><p>All A1 rules, step by step.</p></div>
    <div class="card tap" onclick="go(words,'words')"><div class="bigicon">🔤</div><h3>Words</h3><p>288 words in 24 topics. Tap to listen.</p></div>
    <div class="card tap" onclick="go(quizHome,'quiz')"><div class="bigicon">🏆</div><h3>Quiz</h3><p>Best score: ${progress.quizBest}/10</p></div>
  </div>
  <h2 class="section">Your progress</h2>
  <div class="card progresswrap"><div class="ring" style="--p:${pct}"><div>${pct}%</div></div>
    <div style="flex:1"><b>${done} / 100 stories</b><p class="small">${lessonsDone} / 20 lessons finished. Keep going, one story a day!</p>
    <div class="bar"><i style="width:${pct}%"></i></div></div></div>
  <h2 class="section">Continue learning</h2>
  <div class="rowcard" onclick="openStory(${next.id})">
    <div class="avatar" style="background:${next.color}">${next.icon}</div>
    <div class="grow"><h3>Story ${next.id}: ${esc(next.title)}</h3><p>${esc(next.titleAr)}</p><span class="badge">Unit ${next.unit}: ${esc(next.unitTitle)}</span></div>
    <div style="font-size:24px">▶️</div></div>
  <h2 class="section">Learning path</h2>
  <div class="list">${D.units.map(u=>`
    <div class="rowcard" onclick="openLesson(${u.id})">
      <div class="avatar" style="background:${u.color}">${u.icon}</div>
      <div class="grow"><h3>Unit ${u.id}: ${esc(u.title)}</h3><p>Lesson + Stories ${(u.id-1)*5+1}–${u.id*5}</p></div>
      ${progress.lessons[u.id]?'<div class="done">✓</div>':''}</div>`).join("")}</div>`;
}
function lessons(){
  view.innerHTML=`<h2 class="section" style="margin-top:2px">Grammar Lessons 🎓</h2>
  <p class="small">Simple English first. Arabic help is shaded underneath.</p>
  <div class="list">${D.units.map(u=>`
    <div class="rowcard" onclick="openLesson(${u.id})">
      <div class="avatar" style="background:${u.color}">${u.icon}</div>
      <div class="grow"><h3>Unit ${u.id}: ${esc(u.title)}</h3><p>${esc(u.rule)}</p></div>
      ${progress.lessons[u.id]?'<div class="done">✓</div>':'<div>›</div>'}</div>`).join("")}</div>`;
}
function openLesson(id){
  const u=D.units[id-1];
  go(()=>{view.innerHTML=`
  <div class="rulebox"><div class="bigicon">${u.icon}</div>
    <h2 style="margin:6px 0">Unit ${u.id}: ${esc(u.title)}</h2>
    ${line(u.rule,u.ruleAr)}</div>
  <h2 class="section">The form</h2>
  ${u.form.map(f=>`<div class="formline">${line(f.en,f.ar)}</div>`).join("")}
  <h2 class="section">Examples 🔊</h2>
  ${u.examples.map(e=>`<div class="card tap" style="margin-bottom:10px" onclick="speakOne(${JSON.stringify(e.en)})">${line(e.en,e.ar)}</div>`).join("")}
  <h2 class="section">Careful! ⚠️</h2>
  <div class="mistake">${line(u.mistake.en,u.mistake.ar)}</div>
  <h2 class="section">Mini exercise</h2>
  <div class="card">${line(u.exercise.q,u.exercise.qAr)}
    <div id="exOpts">${u.exercise.options.map((o,i)=>`<button class="opt" onclick="answerExercise(${u.id},${i},this)">${esc(o)}</button>`).join("")}</div>
    <div id="exFeed" class="feedback"></div></div>
  <h2 class="section">Stories for this rule 📖</h2>
  <div class="list">${D.stories.filter(s=>s.unit===u.id).map(storyRow).join("")}</div>`;});
}
function answerExercise(unitId,i,btn){
  const u=D.units[unitId-1], ok=i===u.exercise.answer;
  document.querySelectorAll("#exOpts .opt").forEach((b,j)=>{b.classList.toggle("correct",j===u.exercise.answer);if(j===i&&!ok)b.classList.add("wrong");b.disabled=true;});
  $("#exFeed").innerHTML=(ok?"🎉 Correct! Well done.":"💪 Good try! The correct answer is green.")+line(u.exercise.why,u.exercise.whyAr);
  if(ok){progress.lessons[unitId]=true;save();}
}
function storyRow(s){
  return `<div class="rowcard" onclick="openStory(${s.id})">
    <div class="avatar" style="background:${s.color}">${s.icon}</div>
    <div class="grow"><h3>${s.id}. ${esc(s.title)}</h3><p>${esc(s.titleAr)}</p>
    <span class="badge">Unit ${s.unit}: ${esc(s.unitTitle)}</span></div>
    ${progress.stories[s.id]?'<div class="done">✓</div>':'<div>›</div>'}</div>`;
}
let storyFilter=0;
function stories(){
  view.innerHTML=`<h2 class="section" style="margin-top:2px">100 Stories 📖</h2>
  <input class="search" id="storySearch" type="search" placeholder="Search stories…">
  <div class="chips"><button class="chip ${storyFilter===0?'on':''}" onclick="storyFilter=0;stories()">All units</button>
  ${D.units.map(u=>`<button class="chip ${storyFilter===u.id?'on':''}" onclick="storyFilter=${u.id};stories()">Unit ${u.id}</button>`).join("")}</div>
  <div class="list" id="storyList"></div>`;
  const render=q=>{
    const list=D.stories.filter(s=>(!storyFilter||s.unit===storyFilter)&&(!q||(s.title+" "+s.titleAr+" "+s.unitTitle).toLowerCase().includes(q)));
    $("#storyList").innerHTML=list.length?list.map(storyRow).join(""):'<p class="small">No stories found. Try another word.</p>';
  };
  render("");
  $("#storySearch").oninput=e=>render(e.target.value.trim().toLowerCase());
}
function sentenceHTML(s,i,focus){
  let pos=0;const words=s.en.split(/(\s+)/).map(part=>{
    const start=pos;pos+=part.length;
    if(/^\s+$/.test(part)||part==="")return part;
    return `<span class="word" data-start="${start}">${esc(part)}</span>`;
  }).join("");
  return `<div class="sentence ${focus?'focus':''}" data-i="${i}" onclick="tapSentence(${i})">
    ${focus?'<div class="grammartag">⭐ Grammar example</div>':''}
    <span class="en">${words}</span>
    <span class="ar-shade">${esc(s.ar)}</span></div>`;
}
function tapSentence(i){if(speech.story)playSentence(i);}
function openStory(id){
  const s=D.stories[id-1], u=D.units[s.unit-1];
  go(()=>{
    speech.story=s;speech.idx=0;
    $("#player").classList.remove("hidden");document.body.classList.add("playing");
    view.innerHTML=`
    <div class="hero" style="background:linear-gradient(135deg,${s.color},#7c5cff)">
      <div class="bigicon">${s.icon}</div>
      <h1 style="font-size:25px">Story ${s.id}: ${esc(s.title)}</h1>
      <span class="ar-shade" style="background:rgba(255,255,255,.18);color:#fff">${esc(s.titleAr)}</span>
      <p style="margin-top:10px"><b>Grammar:</b> Unit ${s.unit} — ${esc(s.unitTitle)}</p>
    </div>
    <div class="rulebox" style="margin-top:14px"><b>🎓 Remember the rule</b>${line(u.rule,u.ruleAr)}
      <button class="btn secondary" onclick="openLesson(${u.id})">Open the lesson</button></div>
    <p class="small">▶ Press play and follow the highlight. Arabic help is shaded under every sentence.</p>
    <div id="sentences">${s.sentences.map((x,i)=>sentenceHTML(x,i,s.focus.includes(i))).join("")}</div>
    <h2 class="section">Key words 🔊</h2>
    <div>${s.keyWords.map(k=>`<button class="kw" onclick="speakOne(${JSON.stringify(k.en)})">🔊 ${esc(k.en)} <span class="ar">${esc(k.ar)}</span></button>`).join("")}</div>
    <h2 class="section" id="storyQuestion">Check your understanding ✅</h2>
    <div class="card">${line(s.question.q,s.question.qAr)}
      <div id="qOpts">${s.question.options.map((o,i)=>`<button class="opt" onclick="answerStory(${s.id},${i},this)">${esc(o)}</button>`).join("")}</div>
      <div id="qFeed" class="feedback"></div></div>
    <div style="display:flex;gap:10px;margin-top:18px;flex-wrap:wrap">
      ${s.id>1?`<button class="btn secondary" onclick="openStory(${s.id-1})">← Story ${s.id-1}</button>`:''}
      ${s.id<100?`<button class="btn" onclick="openStory(${s.id+1})">Story ${s.id+1} →</button>`:'<button class="btn" onclick="go(quizHome,\'quiz\')">🏆 Final quiz</button>'}
    </div>`;
  });
}
function answerStory(id,i,btn){
  const s=D.stories[id-1], ok=i===s.question.answer;
  document.querySelectorAll("#qOpts .opt").forEach((b,j)=>{b.classList.toggle("correct",j===s.question.answer);if(j===i&&!ok)b.classList.add("wrong");b.disabled=true;});
  $("#qFeed").innerHTML=ok?"🎉 Correct! Great listening and reading.":"💪 Good try! Listen to the story again and look at the green answer.";
  if(ok){progress.stories[id]=true;save();}
}
function words(){
  view.innerHTML=`<h2 class="section" style="margin-top:2px">Words 🔤</h2>
  <p class="small">288 A1 words in 24 topics. Tap a topic, then tap a word to listen.</p>
  <div class="grid">${D.vocab.map((v,i)=>`
    <div class="card tap" onclick="openTopic(${i})"><div class="bigicon">${v.icon}</div><h3>${esc(v.title)}</h3><p>${v.words.length} words</p></div>`).join("")}</div>
  <h2 class="section">Everyday phrases 💬</h2>
  <div class="list">${D.phrases.map((p,i)=>`
    <div class="rowcard" onclick="openDialogue('phrases',${i})"><div class="avatar" style="background:#7c5cff">${p.icon}</div>
    <div class="grow"><h3>${esc(p.title)}</h3><p>${p.lines.length} lines • tap a line to listen</p></div><div>›</div></div>`).join("")}</div>
  <h2 class="section">Pronunciation 🎵</h2>
  <div class="list">${D.pron.map((p,i)=>`
    <div class="rowcard" onclick="openDialogue('pron',${i})"><div class="avatar" style="background:#ff7a59">${p.icon}</div>
    <div class="grow"><h3>${esc(p.title)}</h3><p>Listen and repeat</p></div><div>›</div></div>`).join("")}</div>`;
}
function openTopic(i){
  const v=D.vocab[i];
  go(()=>{view.innerHTML=`<h2 class="section" style="margin-top:2px">${v.icon} ${esc(v.title)}</h2>
  <p class="small">Tap a word to hear it. Say it out loud after the voice.</p>
  <div class="wordgrid">${v.words.map(w=>`
    <button class="wordcard" onclick="speakOne(${JSON.stringify(w.en)})">
      <span class="speaker">🔊</span><span class="en">${esc(w.en)}</span>
      <span class="ar-shade">${esc(w.ar)}</span></button>`).join("")}</div>`;});
}
function openDialogue(kind,i){
  const p=D[kind][i];
  go(()=>{view.innerHTML=`<h2 class="section" style="margin-top:2px">${p.icon} ${esc(p.title)}</h2>
  <p class="small">Tap any line to listen. Arabic help is shaded underneath.</p>
  ${p.lines.map(l=>`<div class="card tap" style="margin-bottom:10px" onclick="speakOne(${JSON.stringify(l.en)})">🔊 ${line(l.en,l.ar)}</div>`).join("")}`;});
}
/* ---------- Quiz ---------- */
let quiz={qs:[],i:0,score:0};
function quizHome(){
  view.innerHTML=`<div class="hero"><h1>Quiz Time 🏆</h1><p>10 questions from all A1 lessons, words and stories.</p>
  <span class="ar-shade" style="background:rgba(255,255,255,.18);color:#fff">١٠ أسئلة من كل دروس وكلمات وقصص A1.</span></div>
  <div class="card" style="margin-top:14px"><div class="celebrate">🎯</div>
  <p style="text-align:center" class="small">Your best score: <b>${progress.quizBest}/10</b></p>
  <div style="text-align:center"><button class="btn" onclick="startQuiz()">▶ Start quiz</button></div></div>`;
}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function startQuiz(){
  const fromUnits=shuffle(D.units).slice(0,5).map(u=>({q:u.exercise.q,qAr:u.exercise.qAr,options:u.exercise.options,answer:u.exercise.answer,tag:"Unit "+u.id+": "+u.title}));
  const fromStories=shuffle(D.stories).slice(0,3).map(s=>({q:s.question.q+" (Story "+s.id+": "+s.title+")",qAr:s.question.qAr,options:s.question.options,answer:s.question.answer,tag:"Story "+s.id}));
  const wordsAll=D.vocab.flatMap(v=>v.words);
  const fromWords=shuffle(wordsAll).slice(0,2).map(w=>{
    const opts=shuffle([w.ar,...shuffle(wordsAll.filter(x=>x.ar!==w.ar)).slice(0,2).map(x=>x.ar)]);
    return {q:"What does \""+w.en+"\" mean?",qAr:"ما معنى هذه الكلمة؟",options:opts,answer:opts.indexOf(w.ar),tag:"Words"};
  });
  quiz={qs:shuffle([...fromUnits,...fromStories,...fromWords]),i:0,score:0};
  showQuiz();
}
function showQuiz(){
  if(quiz.i>=quiz.qs.length){
    if(quiz.score>progress.quizBest){progress.quizBest=quiz.score;save();}
    view.innerHTML=`<div class="card" style="text-align:center;margin-top:20px">
      <div class="celebrate">${quiz.score>=8?"🏆":quiz.score>=5?"🎉":"💪"}</div>
      <h2>Your score: ${quiz.score}/10</h2>
      <p class="small">${quiz.score>=8?"Excellent! You are an A1 star.":quiz.score>=5?"Very good! Keep practising.":"Good start! Read a story and try again."}</p>
      <span class="ar-shade">نتيجتك: ${quiz.score} من ١٠. استمر في التدريب!</span>
      <div style="margin-top:16px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
      <button class="btn" onclick="startQuiz()">🔁 Play again</button>
      <button class="btn secondary" onclick="reset(home,'home')">🏠 Home</button></div></div>`;
    return;
  }
  const q=quiz.qs[quiz.i];
  view.innerHTML=`<p class="small">Question ${quiz.i+1} / 10 • Score ${quiz.score}</p>
  <div class="bar"><i style="width:${quiz.i*10}%"></i></div>
  <div class="card" style="margin-top:14px"><span class="badge">${esc(q.tag)}</span>
  <div style="margin-top:10px">${line(q.q,q.qAr)}</div>
  <div id="quizOpts">${q.options.map((o,i)=>`<button class="opt" onclick="answerQuiz(${i},this)">${esc(o)}</button>`).join("")}</div>
  <div id="quizFeed" class="feedback"></div></div>`;
}
function answerQuiz(i,btn){
  const q=quiz.qs[quiz.i], ok=i===q.answer;
  if(ok)quiz.score++;
  document.querySelectorAll("#quizOpts .opt").forEach((b,j)=>{b.classList.toggle("correct",j===q.answer);if(j===i&&!ok)b.classList.add("wrong");b.disabled=true;});
  $("#quizFeed").innerHTML=(ok?"🎉 Correct!":"💪 The correct answer is green.")+
    `<div style="margin-top:12px"><button class="btn" onclick="quiz.i++;showQuiz()">${quiz.i===9?"See my score 🏆":"Next question →"}</button></div>`;
}
// Hide player when leaving reader screens
const _reset=reset;
reset=function(fn,n){$("#player").classList.add("hidden");speech.story=null;_reset(fn,n);};
const _go=go;
go=function(fn,n){if(fn!==undefined&&!String(fn).includes("speech.story")){$("#player").classList.add("hidden");} _go(fn,n);};
save();reset(home,"home");
