/* PSY 101 Study Buddy — a small RAG chatbot.
   Retrieval: BM25 over the lecture slides (slides.js) + all site content (data.js, scenarios.js), entirely in the browser.
   Generation: Groq chat completions (OpenAI-compatible), streamed. The API key is kept in this browser's localStorage only. */
(function(){
const MODELS = ['openai/gpt-oss-120b','openai/gpt-oss-20b','qwen/qwen3.8-27b'];
const KEY_STORE = 'psy101groq';
const CHAT_STORE = 'psy101chat';
const TOP_K = 7, CTX_BUDGET = 7000;

/* ---------- small utils ---------- */
const lsGet = k => { try{ return localStorage.getItem(k) }catch(e){ return null } };
const lsSet = (k,v) => { try{ v==null ? localStorage.removeItem(k) : localStorage.setItem(k,v) }catch(e){} };
const esc = s => String(s).replace(/[&<>"]/g, m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const clean = h => String(h||'').replace(/<br\s*\/?>/gi,'\n').replace(/<\/(li|p|div|h\d)>/gi,'\n').replace(/<li>/gi,'• ').replace(/<[^>]+>/g,'')
  .replace(/\{\{([^|}]+)\|[^}]+\}\}/g,'$1').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/[ \t]+/g,' ').replace(/\n\s*\n+/g,'\n').trim();
const chName = id => { const c=(typeof CHAPTERS!=='undefined' ? CHAPTERS : []).find(c=>c.id===id); return c ? `${c.num}. ${c.title}` : id; };

/* ---------- 1. build the knowledge base ---------- */
const docs = [];
function add(title, text, link, kind){
  text = clean(text);
  if(text.length < 20) return;
  // split long text into ~900-char chunks on sentence/line boundaries, with a little overlap
  const parts = []; let cur = '';
  for(const piece of text.split(/(?<=[.!?\n])\s+/)){
    if((cur+' '+piece).length > 900 && cur){ parts.push(cur); cur = cur.split(/(?<=[.!?])\s+/).slice(-1)[0] + ' ' + piece; }
    else cur = cur ? cur+' '+piece : piece;
  }
  if(cur) parts.push(cur);
  parts.forEach((p,i)=>docs.push({ title: parts.length>1 ? `${title} (part ${i+1})` : title, text:p, link, kind }));
}
function buildKB(){
  (typeof CHAPTERS!=='undefined' ? CHAPTERS : []).forEach(c=>{
    add(`${c.title}: overview`, c.oneLiner, `#/topics/${c.id}`, 'Topic');
    (c.sections||[]).forEach(s=>{
      let t = s.body||'';
      if(s.table) t += '\n' + s.table.map(r=>r.map(clean).join(' | ')).join('\n');
      if(s.example) t += '\nExample: ' + s.example;
      add(`${c.title} › ${clean(s.h)}`, t, `#/topics/${c.id}`, 'Topic');
    });
    (c.keyTerms||[]).forEach(k=>add(`Key term (${c.title}): ${clean(k[0])}`, `${k[0]}: ${k[1]}`, `#/topics/${c.id}`, 'Key term'));
    if(c.current) add(`${c.title} › Current connections`, c.current.join('\n'), `#/topics/${c.id}`, 'Topic');
    if(c.essayTip) add(`${c.title} › Exam tip`, c.essayTip, `#/topics/${c.id}`, 'Exam tip');
  });
  (typeof SLIDES!=='undefined' ? SLIDES : []).forEach(s=>add(`${s.lec}, slide ${s.slide} (${chName(s.ch)})`, s.t, `#/topics/${s.ch}`, 'Slide'));
  (typeof ESSAYS!=='undefined' ? ESSAYS : []).forEach(e=>add(`Essay question (${chName(e.ch)}): ${clean(e.q)}`,
    `Question: ${e.q}\nOutline: ${(e.outline||[]).join(' ')}${e.sample ? '\nModel answer: '+e.sample : ''}`, `#/essays/${e.ch}`, 'Essay'));
  (typeof SCENARIOS!=='undefined' ? SCENARIOS : []).forEach(x=>add(`Scenario: ${clean(x.title)}`,
    `Scenario: ${x.s}\nQuestions: ${(x.q||[]).join(' ')}\nConcepts: ${(x.concepts||[]).join(', ')}\nOutline: ${(x.outline||[]).join(' ')}${x.sample ? '\nModel answer: '+x.sample : ''}`, `#/scenarios/${x.ch[0]}`, 'Scenario'));
  Object.entries(typeof QUIZ!=='undefined' ? QUIZ : {}).forEach(([ch,qs])=>qs.forEach(q=>add(`Quiz (${chName(ch)}): ${clean(q[0])}`,
    `Q: ${q[0]} Answer: ${q[1][q[2]]}. ${q[3]||''}`, `#/quiz/${ch}`, 'Quiz')));
}

/* ---------- 2. BM25 index ---------- */
const STOP = new Set('a an the and or but if of to in on at by for with from as is are was were be been being it its this that these those i me my we our you your he she they them their what which who whom how why when where do does did can could would should will shall may might must not no so than then there here about into over under also just very more most some any each such only own same too s t don explain tell describe give define please example examples between vs versus difference'.split(' '));
const stem = w => w.length>4 ? w.replace(/(ational|ization|ness|ments?|ings?|edly|edly|ies|ied|ed|ly|es|s)$/,'') : w;
const tokens = s => (String(s).toLowerCase().normalize('NFKD').match(/[a-z0-9]+/g)||[]).filter(w=>w.length>1 && !STOP.has(w)).map(stem);
let idx = null;
function buildIndex(){
  buildKB();
  const df = new Map(); let total = 0;
  const tf = docs.map(d=>{
    const m = new Map();
    for(const t of tokens(d.text)) m.set(t,(m.get(t)||0)+1);
    for(const t of tokens(d.title)) m.set(t,(m.get(t)||0)+2);   // title words count extra
    let len = 0; m.forEach(v=>len+=v); total += len; d.len = len;
    m.forEach((_,t)=>df.set(t,(df.get(t)||0)+1));
    return m;
  });
  idx = { tf, df, N:docs.length, avg: total/docs.length };
}
function search(query, k=TOP_K){
  if(!idx) buildIndex();
  const q = [...new Set(tokens(query))];
  if(!q.length) return [];
  const K1=1.4, B=0.7, kindBoost={Slide:1.15,Topic:1.15,'Key term':1.1,Scenario:1,Essay:1,'Exam tip':1,Quiz:0.85};
  const scored = [];
  idx.tf.forEach((m,i)=>{
    let s = 0;
    for(const t of q){
      const f = m.get(t); if(!f) continue;
      const n = idx.df.get(t), idf = Math.log(1 + (idx.N - n + .5)/(n + .5));
      s += idf * f*(K1+1)/(f + K1*(1-B+B*docs[i].len/idx.avg));
    }
    if(s>0) scored.push([s*(kindBoost[docs[i].kind]||1), i]);
  });
  scored.sort((a,b)=>b[0]-a[0]);
  // keep variety: at most 3 quiz items
  const out = []; let quiz = 0, used = 0;
  for(const [s,i] of scored){
    const d = docs[i];
    if(d.kind==='Quiz' && ++quiz>3) continue;
    if(used + d.text.length > CTX_BUDGET && out.length) break;
    out.push({...d, score:s}); used += d.text.length;
    if(out.length>=k) break;
  }
  return out;
}

/* ---------- 3. chat state ---------- */
let chat = [];   // {role, content, sources?}
try{ chat = JSON.parse(sessionStorage.getItem(CHAT_STORE)||'[]') }catch(e){ chat = [] }
const saveHist = () => { try{ sessionStorage.setItem(CHAT_STORE, JSON.stringify(chat.slice(-30))) }catch(e){} };

// one-time setup link support: …/#key=gsk_xxx  (saved, then removed from the address bar)
function takeKeyFromUrl(){
  const m = location.hash.match(/[#&?]key=(gsk_[A-Za-z0-9]+)/);
  if(m){ lsSet(KEY_STORE, m[1]); window.history.replaceState(null,'',location.pathname+location.search+'#/'); if(typeof route==='function') route(); }
}
takeKeyFromUrl();
addEventListener('hashchange', takeKeyFromUrl);
const getKey = () => lsGet(KEY_STORE);

const SYSTEM = `You are "Study Buddy", a friendly tutor for PSY 101 (Introduction to Psychology) at BRAC University, Bangladesh. The course covers Lectures 1–7: Introduction to Psychology, Research Methods, Biology of Mind, Sensation & Perception, Consciousness & Attention, Memory, and Learning.

The exam: reflective, scenario-based essay questions (answer 5 of 6, 5 marks each, 200–300 words). Students must define the concept, explain it (with the key researcher/study), give a personal or real-life example with the concept labelled, link it to current information, and conclude.

How to answer:
- Base your answer on the numbered COURSE MATERIAL provided. Cite the sources you use with plain square brackets like [1] or [2][4] (not 【】), right after the sentence they support.
- Prefer the definitions and examples exactly as the lectures give them. If the slides and general textbooks disagree, mention both briefly.
- If the material doesn't cover the question, say "This isn't in your lecture material, but…" and give a short, accurate general-psychology answer without citations.
- Explain in simple, clear English, like a helpful senior student. Use short paragraphs, **bold** key terms, and bullet lists where helpful. Be concise: about 100–220 words for most answers. Go longer only if the student asks for an essay, a full plan or more detail. Avoid big tables unless asked.
- Use relatable Bangladeshi examples (Dhaka traffic, HSC/admission exams, coaching centres, rickshaws, cha, cricket, Eid, load-shedding, Facebook) when they help.
- If asked to write or check an essay answer, follow the 5-part formula and the 200–300 word limit, and point out which concepts are labelled.
- For a scenario, identify each concept hiding in the story, then apply it.
- If the question has nothing to do with psychology or studying, politely steer back to PSY 101.`;

/* ---------- 4. UI ---------- */
const css = `
#sb-fab{position:fixed;right:18px;bottom:18px;z-index:90;border:none;background:var(--accent);color:#fff;border-radius:999px;padding:12px 18px 12px 14px;font-weight:600;font-size:15px;box-shadow:0 6px 24px rgba(0,0,0,.18);display:flex;align-items:center;gap:8px}
#sb-fab:hover{filter:brightness(1.08)}
#sb-fab .dot{width:28px;height:28px;border-radius:50%;background:rgba(255,255,255,.2);display:grid;place-items:center;font-family:Fraunces,serif;font-size:16px}
#sb-panel{position:fixed;right:18px;bottom:18px;z-index:95;width:420px;max-width:calc(100vw - 24px);height:min(640px,calc(100vh - 36px));background:var(--surface);color:var(--text);border:1px solid var(--line);border-radius:18px;box-shadow:0 12px 48px rgba(0,0,0,.25);display:none;flex-direction:column;overflow:hidden}
#sb-panel.open{display:flex}
#sb-panel header{position:static;display:flex;align-items:center;gap:10px;padding:12px 14px;border-bottom:1px solid var(--line);background:var(--surface);backdrop-filter:none}
#sb-panel header b{font-family:Fraunces,serif;font-size:17px}
#sb-panel header .sp{flex:1}
#sb-panel header button{border:1px solid var(--line);background:var(--surface);color:var(--muted);border-radius:8px;padding:4px 9px;font-size:13px}
#sb-panel header button:hover{color:var(--text)}
.sb-log{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:12px;overscroll-behavior:contain}
.sb-msg{max-width:92%;font-size:14.5px;line-height:1.55;overflow-wrap:anywhere}
.sb-msg.user{align-self:flex-end;background:var(--accent);color:#fff;padding:9px 13px;border-radius:14px 14px 4px 14px;white-space:pre-wrap}
.sb-msg.bot{align-self:flex-start;background:var(--surface2);padding:10px 14px;border-radius:14px 14px 14px 4px}
.sb-msg.bot p{margin:0 0 .55em}.sb-msg.bot p:last-child{margin-bottom:0}
.sb-msg.bot ul,.sb-msg.bot ol{margin:.2em 0 .6em;padding-left:1.25em}
.sb-msg.bot li{margin:.15em 0}
.sb-msg.bot h4{font-family:Fraunces,serif;font-size:15.5px;margin:.6em 0 .3em}
.sb-msg.bot code{background:var(--surface);padding:0 4px;border-radius:4px;font-size:13px}
.sb-msg.bot table{border-collapse:collapse;font-size:13px;margin:.4em 0;display:block;overflow-x:auto}
.sb-msg.bot td,.sb-msg.bot th{overflow-wrap:normal;min-width:70px;border:1px solid var(--line);padding:3px 6px;text-align:left}
.sb-msg.err{align-self:stretch;background:var(--badbg);color:var(--bad);padding:9px 13px;border-radius:12px;font-size:14px}
.sb-cite{font-size:11px;font-weight:700;vertical-align:super;line-height:0;color:var(--accent);text-decoration:none;padding:0 1px}
.sb-src{display:flex;flex-wrap:wrap;gap:5px;margin-top:9px;padding-top:8px;border-top:1px dashed var(--line)}
.sb-src a{font-size:11.5px;text-decoration:none;color:var(--muted);background:var(--surface);border:1px solid var(--line);border-radius:999px;padding:2px 9px;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sb-src a:hover{color:var(--text);border-color:var(--accent)}
.sb-src a b{color:var(--accent);margin-right:3px}
.sb-typing span{display:inline-block;width:6px;height:6px;margin:0 2px;border-radius:50%;background:var(--muted);animation:sbb 1s infinite}
.sb-typing span:nth-child(2){animation-delay:.15s}.sb-typing span:nth-child(3){animation-delay:.3s}
@keyframes sbb{0%,80%,100%{opacity:.25}40%{opacity:1}}
.sb-sugg{display:flex;flex-wrap:wrap;gap:6px}
.sb-sugg button{border:1px solid var(--line);background:var(--surface);color:var(--text);border-radius:999px;padding:6px 12px;font-size:13px;text-align:left}
.sb-sugg button:hover{border-color:var(--accent);background:var(--accent2)}
.sb-form{display:flex;align-items:flex-end;gap:8px;padding:10px;border-top:1px solid var(--line);background:var(--surface)}
.sb-form textarea{flex:1;resize:none;width:auto;min-height:0;height:42px;margin:0;box-shadow:none;border:1px solid var(--line);background:var(--bg);color:var(--text);border-radius:12px;padding:9px 12px;font:inherit;font-size:16px;line-height:1.4;max-height:120px}
.sb-form textarea:focus{outline:2px solid var(--accent);outline-offset:-1px}
.sb-form button{height:42px;border:none;background:var(--accent);color:#fff;border-radius:12px;padding:0 16px;font-weight:600}
.sb-form button:disabled{opacity:.5}
.sb-key{padding:16px;display:flex;flex-direction:column;gap:10px;font-size:14px}
.sb-key input{border:1px solid var(--line);background:var(--bg);color:var(--text);border-radius:10px;padding:9px 12px;font:inherit;font-size:16px}
.sb-key button{align-self:flex-start;border:none;background:var(--accent);color:#fff;border-radius:10px;padding:8px 16px;font-weight:600}
@media (max-width:520px){
  #sb-panel{right:0;bottom:0;width:100vw;max-width:100vw;height:100dvh;border-radius:0;border:none}
  #sb-fab{right:12px;bottom:12px;padding:11px 14px 11px 12px}
  #sb-fab .lbl{display:none}
}
@media print{#sb-fab,#sb-panel{display:none!important}}
`;
document.head.insertAdjacentHTML('beforeend', `<style>${css}</style>`);
document.body.insertAdjacentHTML('beforeend', `
<button id="sb-fab" aria-label="Ask Study Buddy"><span class="dot">Ψ</span><span class="lbl">Ask Study Buddy</span></button>
<div id="sb-panel" role="dialog" aria-label="Study Buddy chat">
  <header><span style="font-size:20px">🤖</span><div><b>Study Buddy</b><div class="muted" style="font-size:12px">Answers from your PSY 101 lectures</div></div><span class="sp"></span>
    <button id="sb-new" title="Start a new chat">New</button><button id="sb-keybtn" title="API key settings">🔑</button><button id="sb-close" aria-label="Close">✕</button></header>
  <div class="sb-log" id="sb-log"></div>
  <form class="sb-form" id="sb-form"><textarea id="sb-in" rows="1" placeholder="Ask anything about Lectures 1–7…" aria-label="Your question"></textarea><button id="sb-send" type="submit">Send</button></form>
</div>`);

const panel = document.getElementById('sb-panel'), log = document.getElementById('sb-log'),
      input = document.getElementById('sb-in'), form = document.getElementById('sb-form'), sendBtn = document.getElementById('sb-send');
const fab = document.getElementById('sb-fab');
const open = (q) => { panel.classList.add('open'); fab.style.display='none'; render(); if(q){ input.value=q; ask(); } else if(window.innerWidth>520) input.focus(); };
const close = () => { panel.classList.remove('open'); fab.style.display=''; };
fab.onclick = () => open();
document.getElementById('sb-close').onclick = close;
document.getElementById('sb-new').onclick = () => { if(busy) return; chat=[]; saveHist(); render(); };
document.getElementById('sb-keybtn').onclick = () => showKeyForm(true);
addEventListener('keydown', e=>{ if(e.key==='Escape' && panel.classList.contains('open')) close(); });
window.StudyBuddy = { open, search };

input.addEventListener('input', ()=>{ input.style.height='42px'; input.style.height=Math.min(Math.max(input.scrollHeight,42),120)+'px'; });
input.addEventListener('keydown', e=>{ if(e.key==='Enter' && !e.shiftKey){ e.preventDefault(); form.requestSubmit ? form.requestSubmit() : ask(); } });
form.addEventListener('submit', e=>{ e.preventDefault(); ask(); });

const SUGGEST = [
  'Explain classical vs operant conditioning with a Bangladeshi example',
  'What is the difference between sensation and perception?',
  'Why do I forget things I crammed the night before an exam?',
  'Explain Siegel\'s hand model of the brain simply',
  'What are the stages of sleep and what happens in REM?',
  'Correlation vs causation: give me a student-life example'
];

function showKeyForm(manage){
  const has = !!getKey();
  log.innerHTML = `<div class="sb-key">
    <div><b>Connect the AI</b></div>
    <div class="muted">Study Buddy uses a free <a href="https://console.groq.com/keys" target="_blank" rel="noopener">Groq API key</a>. Paste it once and it's saved <b>only in this browser</b>. It is never put into the website's code.</div>
    <input id="sb-keyin" type="password" placeholder="gsk_…" autocomplete="off" value="">
    <div style="display:flex;gap:8px;flex-wrap:wrap"><button id="sb-keysave">Save key</button>
    ${has ? `<button id="sb-keyclear" style="background:var(--surface2);color:var(--text)">Remove saved key</button>` : ''}
    ${manage && has ? `<button id="sb-keyback" style="background:var(--surface2);color:var(--text)">Back to chat</button>` : ''}</div>
    ${has ? `<div class="muted" style="font-size:12.5px">A key is saved (ends in …${esc(getKey().slice(-4))}).</div>` : ''}
  </div>`;
  const kin = document.getElementById('sb-keyin');
  document.getElementById('sb-keysave').onclick = () => {
    const v = kin.value.trim();
    if(!/^gsk_[A-Za-z0-9]{20,}$/.test(v)){ kin.style.outline='2px solid var(--bad)'; return; }
    lsSet(KEY_STORE, v); render();
  };
  kin.addEventListener('keydown', e=>{ if(e.key==='Enter') document.getElementById('sb-keysave').click(); });
  const c = document.getElementById('sb-keyclear'); if(c) c.onclick = () => { lsSet(KEY_STORE,null); showKeyForm(false); };
  const b = document.getElementById('sb-keyback'); if(b) b.onclick = render;
  form.style.display='none';
}

function render(){
  if(!getKey()) return showKeyForm(false);
  form.style.display='';
  if(!chat.length){
    log.innerHTML = `<div class="sb-msg bot"><p>Hi! 👋 I'm your PSY 101 Study Buddy. Ask me anything from Lectures 1–7 and I'll answer from your slides and notes, with sources you can click.</p><p>I can also help you plan or check an exam answer.</p></div>
      <div class="sb-sugg">${SUGGEST.map(s=>`<button type="button">${esc(s)}</button>`).join('')}</div>`;
    log.querySelectorAll('.sb-sugg button').forEach(b=>b.onclick=()=>{ input.value=b.textContent; ask(); });
    return;
  }
  log.innerHTML = chat.map(m=>bubble(m)).join('');
  log.scrollTop = log.scrollHeight;
}
function bubble(m){
  if(m.role==='user') return `<div class="sb-msg user">${esc(m.content)}</div>`;
  if(m.role==='error') return `<div class="sb-msg err">${esc(m.content)}</div>`;
  return `<div class="sb-msg bot">${md(m.content, m.sources)}${srcList(m.sources, m.content)}</div>`;
}
function srcList(src, text){
  if(!src || !src.length) return '';
  const used = new Set((String(text).match(/\[(\d+)\]/g)||[]).map(x=>+x.slice(1,-1)));
  const show = src.map((s,i)=>({...s,n:i+1})).filter(s=>used.has(s.n));
  if(!show.length) return '';
  return `<div class="sb-src">${show.map(s=>`<a href="${s.link}" title="${esc(s.title)}"><b>${s.n}</b>${esc(s.kind)}: ${esc(s.title.replace(/^(Key term|Quiz|Essay question|Scenario) ?(\([^)]*\))?: ?/,''))}</a>`).join('')}</div>`;
}

/* tiny, safe markdown renderer (input is escaped first) */
function md(src, sources){
  const inline = s => s
    .replace(/`([^`]+)`/g,'<code>$1</code>')
    .replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')
    .replace(/(^|[^*])\*([^*\n]+)\*/g,'$1<i>$2</i>')
    .replace(/((?:\[\d+\])+)/g, g => g.match(/\d+/g).map(n=>{
      const s = sources && sources[n-1];
      return s ? `<a class="sb-cite" href="${s.link}" title="${esc(s.title)}">[${n}]</a>` : '';
    }).join(''));
  const lines = esc(src).split('\n');
  let html = '', list = null, para = [], table = [];
  const flushP = () => { if(para.length){ html += `<p>${inline(para.join('<br>'))}</p>`; para=[]; } };
  const flushL = () => { if(list){ html += `</${list}>`; list=null; } };
  const flushT = () => { if(table.length){
    const rows = table.filter(r=>!/^\|?\s*:?-{2,}/.test(r)).map(r=>r.replace(/^\||\|$/g,'').split('|').map(c=>inline(c.trim())));
    html += `<table>${rows.map((r,i)=>`<tr>${r.map(c=>i?`<td>${c}</td>`:`<th>${c}</th>`).join('')}</tr>`).join('')}</table>`; table=[]; } };
  for(const raw of lines){
    const l = raw.trimEnd();
    let m;
    if(/^\s*\|.*\|\s*$/.test(l)){ flushP(); flushL(); table.push(l.trim()); continue; } else flushT();
    if(!l.trim()){ flushP(); flushL(); continue; }
    if(/^\s*([-*_])\1{2,}\s*$/.test(l)){ flushP(); flushL(); continue; }
    if((m = l.match(/^#{1,4}\s+(.*)/))){ flushP(); flushL(); html += `<h4>${inline(m[1])}</h4>`; continue; }
    if((m = l.match(/^\s*[-*•]\s+(.*)/))){ flushP(); if(list!=='ul'){ flushL(); html+='<ul>'; list='ul'; } html += `<li>${inline(m[1])}</li>`; continue; }
    if((m = l.match(/^\s*\d+[.)]\s+(.*)/))){ flushP(); if(list!=='ol'){ flushL(); html+='<ol>'; list='ol'; } html += `<li>${inline(m[1])}</li>`; continue; }
    flushL(); para.push(l);
  }
  flushP(); flushL(); flushT();
  return html;
}

/* ---------- 5. ask: retrieve → prompt → stream ---------- */
let busy = false;
async function ask(){
  const q = input.value.trim();
  if(!q || busy) return;
  const key = getKey(); if(!key) return showKeyForm(false);
  busy = true; sendBtn.disabled = true;
  input.value=''; input.style.height='42px';

  // retrieval query: this question, plus the previous question for short follow-ups ("explain more", "give an example")
  const prevUser = [...chat].reverse().find(m=>m.role==='user');
  const rq = tokens(q).length < 5 && prevUser ? q + ' ' + prevUser.content : q;
  const sources = search(rq).map(({title,text,link,kind})=>({title,text,link,kind}));

  chat.push({role:'user', content:q});
  const msg = {role:'assistant', content:'', sources:sources.map(({title,link,kind})=>({title,link,kind}))};
  chat.push(msg);
  render();
  const el = log.lastElementChild;
  el.innerHTML = '<span class="sb-typing"><span></span><span></span><span></span></span>';

  const context = sources.length
    ? sources.map((s,i)=>`[${i+1}] (${s.kind}) ${s.title}\n${s.text}`).join('\n\n')
    : '(No matching course material was found.)';
  const past = chat.slice(0,-2).filter(m=>m.role==='user'||m.role==='assistant').slice(-6)
    .map(m=>({role:m.role, content:m.role==='assistant' ? m.content.replace(/\[\d+\]/g,'') : m.content}));
  const messages = [
    {role:'system', content:SYSTEM},
    ...past,
    {role:'user', content:`COURSE MATERIAL (numbered sources):\n\n${context}\n\n---\nSTUDENT'S QUESTION: ${q}`}
  ];

  let lastErr = null;
  for(const model of MODELS){
    try{
      await stream(model, key, messages, txt=>{
        msg.content = txt;
        el.innerHTML = md(txt, msg.sources) || '<span class="sb-typing"><span></span><span></span><span></span></span>';
        const nearBottom = log.scrollHeight - log.scrollTop - log.clientHeight < 120;
        if(nearBottom) log.scrollTop = log.scrollHeight;
      });
      lastErr = null; break;
    }catch(e){
      lastErr = e;
      if(e.status===401 || msg.content) break;          // bad key, or failed mid-answer: don't retry
    }
  }
  if(lastErr && !msg.content){
    chat.pop();
    chat.push({role:'error', content: lastErr.status===401 ? 'Your Groq API key was rejected. Tap 🔑 to update it.'
      : lastErr.status===429 ? 'Too many requests right now (Groq rate limit). Wait a minute and try again.'
      : 'Could not reach the AI: ' + (lastErr.message||'network error') + '. Check your connection and try again.'});
  }
  if(!msg.content.trim() && !lastErr) msg.content = "Sorry, I couldn't come up with an answer. Try rephrasing your question.";
  saveHist(); render();
  busy = false; sendBtn.disabled = false;
  if(window.innerWidth>520) input.focus();
}

// models write citations many ways: 【4】, 【4†source】, [1, 3], [1][3] → normalise to [1][3]
const normCites = t => t.replace(/【\s*(\d+)[^】]*】/g,'[$1]')
  .replace(/\[(\d+(?:\s*[,;–-]\s*\d+)+)\]/g, (_,g)=>g.split(/\s*[,;–-]\s*/).map(n=>`[${n}]`).join(''))
  .replace(/\[(?:source|Source|src)\s*(\d+)\]/g,'[$1]');
async function stream(model, key, messages, onText){
  const body = {model, messages, stream:true, temperature:0.4, max_completion_tokens:2048};
  if(model.startsWith('openai/gpt-oss')){ body.reasoning_effort='low'; body.include_reasoning=false; }
  else if(model.startsWith('qwen')) body.reasoning_format='hidden';
  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method:'POST', headers:{'Content-Type':'application/json', Authorization:'Bearer '+key}, body:JSON.stringify(body)
  });
  if(!res.ok){
    let m = res.statusText; try{ m = (await res.json()).error.message || m }catch(e){}
    const err = new Error(m); err.status = res.status; throw err;
  }
  const reader = res.body.getReader(), dec = new TextDecoder();
  let buf = '', txt = '';
  for(;;){
    const {done, value} = await reader.read();
    if(done) break;
    buf += dec.decode(value, {stream:true});
    const lines = buf.split('\n'); buf = lines.pop();
    for(const line of lines){
      const l = line.trim();
      if(!l.startsWith('data:')) continue;
      const data = l.slice(5).trim();
      if(data==='[DONE]') continue;
      try{
        const j = JSON.parse(data);
        if(j.error){ const err=new Error(j.error.message||'stream error'); err.status=500; throw err; }
        const d = j.choices && j.choices[0] && j.choices[0].delta;
        if(d && d.content){ txt += d.content; onText(normCites(txt)); }
      }catch(e){ if(e.status) throw e; }
    }
  }
  txt = normCites(txt);
  if(!txt) { const err = new Error('empty response'); err.status = 0; throw err; }
}
})();
