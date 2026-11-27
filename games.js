/* PSY 101 — mini games & interactive labs */
(function(){
const css = `
.gbox{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);box-shadow:var(--shadow);padding:22px}
.center{text-align:center}
kbd{display:inline-block;border:1px solid var(--line);border-bottom-width:3px;border-radius:6px;padding:0 7px;font:600 13px Inter,sans-serif;background:var(--surface2)}
.stroop-word{font:800 clamp(44px,9vw,72px)/1.1 Inter,sans-serif;letter-spacing:.04em;margin:26px 0;min-height:84px}
.stroop-btns{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;max-width:520px;margin:0 auto}
.stroop-btns .btn{justify-content:center;padding:14px 6px;font-size:16px}
@keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
.shake{animation:shake .25s 2}
@keyframes pop{0%{transform:scale(.6);opacity:0}100%{transform:scale(1);opacity:1}}
.pop{animation:pop .25s ease-out}
.hbar{display:flex;align-items:center;gap:10px;margin:8px 0;font-size:14px}
.hbar .hl{width:120px;flex:none;text-align:right}
.hbar .tr{flex:1;background:var(--surface2);border-radius:8px;height:26px;overflow:hidden}
.hbar .tr i{display:flex;align-items:center;justify-content:flex-end;padding-right:8px;height:100%;border-radius:8px;color:#fff;font-style:normal;font-weight:600;font-size:13px;transition:width .6s}
.bigword{font:800 clamp(36px,8vw,60px)/1 Inter,sans-serif;letter-spacing:.06em;min-height:90px;display:flex;align-items:center;justify-content:center}
.sdt-canvas{width:min(320px,100%);aspect-ratio:1;image-rendering:pixelated;border-radius:12px;border:4px solid var(--line);transition:border-color .1s}
.sdt-canvas.on{border-color:var(--accent)}
.grid2x2{display:grid;grid-template-columns:auto 1fr 1fr;gap:8px;max-width:560px;margin:14px auto 0;align-items:stretch}
.grid2x2 .hd{font-size:12.5px;font-weight:700;color:var(--muted);display:flex;align-items:center;justify-content:center;text-align:center}
.grid2x2 button{border:1.5px solid var(--line);background:var(--surface);color:var(--text);border-radius:12px;padding:14px 8px;font-weight:600;font-size:14.5px}
.grid2x2 button:hover:not(:disabled){border-color:var(--accent)}
.grid2x2 button.right{background:var(--okbg);border-color:var(--ok)} .grid2x2 button.wrong{background:var(--badbg);border-color:var(--bad)}
.scen{font-size:19px;font-weight:600;margin:6px 0 4px;min-height:58px}
.slots{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin:14px 0}
.slot{border:2px dashed var(--line);border-radius:12px;padding:10px;min-height:76px;cursor:pointer}
.slot .sl{font-size:12px;font-weight:700;color:var(--muted)}
.slot.ok{border-style:solid;border-color:var(--ok);background:var(--okbg)} .slot.no{border-style:solid;border-color:var(--bad);background:var(--badbg)}
.tok{display:inline-block;border:1.5px solid var(--accent);background:var(--accent2);color:var(--text);border-radius:10px;padding:7px 11px;margin:4px;font-size:14px;font-weight:500;cursor:pointer}
.tok.sel{background:var(--accent);color:#fff}
.pairs{display:grid;grid-template-columns:1fr 1.6fr;gap:10px}
.pairs .col{display:flex;flex-direction:column;gap:8px}
.pairs button{border:1.5px solid var(--line);background:var(--surface);color:var(--text);border-radius:10px;padding:10px 12px;text-align:left;font-size:14px;min-height:48px}
.pairs button.sel{border-color:var(--accent);background:var(--accent2)}
.pairs button.done{border-color:var(--ok);background:var(--okbg);opacity:.55}
.pairs button.wrong{border-color:var(--bad);background:var(--badbg)}
@media (max-width:520px){.pairs{grid-template-columns:1fr 1.3fr}.pairs button{font-size:12.5px;padding:8px}}
.rt-box{height:260px;border-radius:18px;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;font:700 26px Inter,sans-serif;cursor:pointer;user-select:none;text-align:center;padding:16px;-webkit-tap-highlight-color:transparent}
.lab{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:20px;align-items:start}
@media (max-width:760px){.lab{grid-template-columns:1fr}}
.lab svg{width:100%;height:auto;display:block}
.panel{background:var(--surface2);border-radius:12px;padding:14px 16px;font-size:15px}
.panel h4{margin:0 0 4px;font:700 17px Fraunces,serif}
input[type=range]{width:100%;accent-color:var(--accent)}
.meter{height:12px;background:var(--surface2);border-radius:8px;overflow:hidden;margin:4px 0 10px}
.meter i{display:block;height:100%;border-radius:8px;transition:width .2s,background .2s}
.lobe{cursor:pointer;transition:opacity .15s;stroke:var(--bg);stroke-width:2}
.lobe:hover{opacity:1!important}
.lobe.selp{stroke:var(--text);stroke-width:3}
.svgt{font:600 12px Inter,sans-serif;fill:var(--text);pointer-events:none}
.svgm{font:500 11px Inter,sans-serif;fill:var(--muted);pointer-events:none}
.widget{margin:0 0 16px;border:2px solid var(--accent);background:linear-gradient(var(--surface),var(--surface)) padding-box}
.widget .wtag{display:inline-block;font-size:11.5px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--accent);margin-bottom:4px}
.cta{display:flex;align-items:center;gap:14px;text-decoration:none;color:var(--text);margin:0 0 16px;border:2px dashed var(--accent)}
.cta .ic{font-size:32px}
.gcard{display:flex;flex-direction:column;text-decoration:none;color:inherit;transition:transform .15s,border-color .15s;border-top:4px solid var(--c)}
.gcard:hover{transform:translateY(-2px);border-color:var(--c)}
.gcard .ic{font-size:34px}
.gcard h3{margin:8px 0 4px;font-size:19px}
.drop{position:absolute;font-size:18px;animation:fall 1s ease-in forwards}
@keyframes fall{0%{transform:translateY(0);opacity:1}100%{transform:translateY(70px);opacity:0}}
.breath{width:90px;height:90px;border-radius:50%;background:radial-gradient(circle,#7dd3fc,#3b82f6);margin:10px auto;transition:transform 3s ease-in-out}
.legend{display:flex;gap:14px;flex-wrap:wrap;font-size:13px;color:var(--muted)}
.legend span::before{content:"";display:inline-block;width:10px;height:10px;border-radius:3px;background:var(--lc);margin-right:5px}
`;
document.head.insertAdjacentHTML('beforeend', `<style>${css}</style>`);
})();

/* ---------- helpers ---------- */
window.__cleanups = [];
function onCleanup(fn){ window.__cleanups.push(fn); }
function runCleanups(){ const c=window.__cleanups; window.__cleanups=[]; c.forEach(f=>{ try{f()}catch(e){} }); }
function later(ms,fn){ const t=setTimeout(fn,ms); onCleanup(()=>clearTimeout(t)); return t; }
function every(ms,fn){ const t=setInterval(fn,ms); onCleanup(()=>clearInterval(t)); return t; }
function onKey(fn){ document.addEventListener('keydown',fn); onCleanup(()=>document.removeEventListener('keydown',fn)); }
function loop(fn){ let id, alive=true; const f=t=>{ if(!alive) return; if(fn(t)!==false) id=requestAnimationFrame(f); }; id=requestAnimationFrame(f); const stop=()=>{alive=false;cancelAnimationFrame(id)}; onCleanup(stop); return stop; }
function gbest(id){ return (store.get().games||{})[id]; }
function gsave(id,val,lowerBetter){ let nb=false; store.upd(s=>{ s.games=s.games||{}; const o=s.games[id]; if(o==null||(lowerBetter?val<o:val>o)){ s.games[id]=val; nb=true; } }); return nb; }
const avg = a => a.length ? a.reduce((x,y)=>x+y,0)/a.length : 0;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
let __uid=0; const uid=p=>p+(++__uid);

/* =========================================================
   GAMES
   ========================================================= */

/* ---- Stroop Challenge ---- */
function stroopGame(el){
  const C=[{n:'RED',c:'#e63946',k:'r'},{n:'BLUE',c:'#3a86ff',k:'b'},{n:'GREEN',c:'#16a34a',k:'g'},{n:'YELLOW',c:'#e5a800',k:'y'}];
  let gen=0;
  function intro(){
    gen++;
    const last=gbest('stroop_last');
    el.innerHTML=`<div class="gbox center">
      <p style="font-size:17px">Click the <b>INK COLOUR</b> of each word, <u>not</u> what the word says. Be fast <i>and</i> accurate.<br><span class="muted">Keyboard: <kbd>R</kbd> <kbd>B</kbd> <kbd>G</kbd> <kbd>Y</kbd></span></p>
      <div class="stroop-word" style="color:${C[1].c}">RED</div>
      <p class="muted">↑ Here the correct answer is <b>Blue</b>.</p>
      <button class="btn primary" id="go">Start (24 words)</button>
      ${last!=null?`<p class="muted" style="margin-top:12px">Your last Stroop effect: <b>${last} ms</b></p>`:''}
    </div>`;
    el.querySelector('#go').onclick=start;
  }
  function start(){
    const my=++gen;
    const trials=shuffle([...Array(24)].map((_,i)=>{ const ink=C[i%4]; const word=i<12?ink:C[(i%4+1+Math.floor(Math.random()*3))%4]; return {ink,word,cong:i<12}; }));
    let t=0,t0=0,res=[],ready=false;
    el.innerHTML=`<div class="gbox center"><div class="muted" id="cnt"></div><div class="stroop-word" id="w">+</div>
      <div class="stroop-btns">${C.map(c=>`<button class="btn" data-k="${c.k}">${c.n[0]+c.n.slice(1).toLowerCase()}</button>`).join('')}</div></div>`;
    const w=el.querySelector('#w'), cnt=el.querySelector('#cnt');
    const show=()=>{ if(my!==gen) return; if(t>=trials.length) return finish(res);
      ready=false; w.textContent='+'; w.style.color='var(--muted)'; cnt.textContent=`${t+1} / ${trials.length}`;
      later(350+Math.random()*300,()=>{ if(my!==gen) return; const tr=trials[t]; w.textContent=tr.word.n; w.style.color=tr.ink.c; t0=performance.now(); ready=true; }); };
    const answer=k=>{ if(!ready||my!==gen) return; ready=false; const tr=trials[t]; const ok=k===tr.ink.k;
      res.push({rt:performance.now()-t0,ok,cong:tr.cong});
      if(!ok){ w.classList.remove('shake'); void w.offsetWidth; w.classList.add('shake'); }
      t++; later(ok?0:350,show); };
    el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>answer(b.dataset.k));
    onKey(e=>{ const k=e.key.toLowerCase(); if(k.length===1&&'rbgy'.includes(k)) answer(k); });
    show();
  }
  function finish(res){
    gen++;
    const con=Math.round(avg(res.filter(r=>r.ok&&r.cong).map(r=>r.rt))), inc=Math.round(avg(res.filter(r=>r.ok&&!r.cong).map(r=>r.rt)));
    const acc=Math.round(100*res.filter(r=>r.ok).length/res.length), eff=inc-con, mx=Math.max(con,inc,1);
    store.upd(s=>{ s.games=s.games||{}; s.games.stroop_last=eff; });
    el.innerHTML=`<div class="gbox">
      <h2 style="text-align:center">Your Stroop effect: ${eff>0?'+':''}${eff} ms</h2>
      <div class="hbar"><span class="hl">Word = ink colour</span><span class="tr"><i style="width:${100*con/mx}%;background:#16a34a">${con} ms</i></span></div>
      <div class="hbar"><span class="hl">Word ≠ ink colour</span><span class="tr"><i style="width:${100*inc/mx}%;background:#e63946">${inc} ms</i></span></div>
      <p style="text-align:center" class="muted">Accuracy: ${acc}%</p>
      <div class="panel">${eff>20?`Your brain took <b>${eff} ms longer</b> when the word and the ink didn't match.`:`Impressive. You showed very little interference (most people are 50–150 ms slower on mismatched words).`}
      This is the <b>Stroop effect</b>: <b>reading is automatic</b>, so it interferes with the <b>controlled</b> task of naming the colour, and your reaction time goes up.
      <br><br><b>Use it in an essay:</b> "When I played a Stroop test, I was ${Math.max(eff,0)} ms slower on mismatched words, which shows…"</div>
      <div class="row" style="justify-content:center;margin-top:14px"><button class="btn primary" id="again">Play again</button></div></div>`;
    el.querySelector('#again').onclick=intro;
  }
  intro();
}

/* ---- Serial Position Experiment ---- */
function serialGame(el){
  const POOL='APPLE TIGER CANDLE RIVER PENCIL MIRROR GARDEN ROCKET BASKET WINDOW PILLOW HAMMER LEMON CAMERA BRIDGE JACKET TURTLE PIANO CASTLE BUTTON FOREST BOTTLE PLANET WALLET CARPET ROBOT ISLAND MONKEY BALLOON DOCTOR SPOON TICKET ORANGE KETTLE HELMET PARROT LADDER TOWEL ENGINE FEATHER'.split(' ');
  const N=12; let gen=0, delay=false;
  function chart(){
    const g=store.get().games||{}; const a=g.sp, b=g.spd;
    if(!a&&!b) return '<p class="muted">Your results across all your runs will appear here as a chart.</p>';
    const W=520,H=200,P=34, bw=(W-P-10)/N;
    const bars=(d,off,col)=> d? d.hits.map((h,i)=>{ const v=h/d.runs; const x=P+i*bw+off*bw/2+3, hh=v*(H-50); return `<rect x="${x}" y="${H-24-hh}" width="${bw/2-4}" height="${hh}" rx="3" style="fill:${col}"/>`; }).join(''):'';
    return `<svg viewBox="0 0 ${W} ${H}" style="max-width:560px;width:100%">
      ${[0,50,100].map(v=>`<line x1="${P}" x2="${W-10}" y1="${H-24-v/100*(H-50)}" y2="${H-24-v/100*(H-50)}" style="stroke:var(--line)"/><text class="svgm" x="${P-5}" y="${H-20-v/100*(H-50)}" text-anchor="end">${v}%</text>`).join('')}
      ${bars(a,0,'#10b981')}${bars(b,1,'#f59e0b')}
      ${[...Array(N)].map((_,i)=>`<text class="svgm" x="${P+i*bw+bw/2}" y="${H-8}" text-anchor="middle">${i+1}</text>`).join('')}
    </svg>
    <div class="legend">${a?`<span style="--lc:#10b981">Immediate recall (${a.runs} run${a.runs>1?'s':''})</span>`:''}${b?`<span style="--lc:#f59e0b">After 15 s delay (${b.runs} run${b.runs>1?'s':''})</span>`:''}<span>x-axis = position in the list</span></div>`;
  }
  function intro(){
    gen++;
    el.innerHTML=`<div class="gbox">
      <p style="font-size:17px">You'll see <b>${N} words</b>, one at a time. Then type as many as you can remember, <b>in any order</b>. Do it a few times and watch the U-shaped curve appear.</p>
      <label style="display:block;margin:10px 0"><input type="checkbox" id="dl" ${delay?'checked':''}> Add a 15-second distraction before recall <span class="muted">(like Glanzer & Cunitz, 1966). Watch what happens to the last words!</span></label>
      <button class="btn primary" id="go">Start</button>
      <h3 style="margin-top:22px;font-size:18px">Your serial position curve</h3>${chart()}
      <button class="btn sm" id="rs" style="margin-top:8px">Reset chart</button>
    </div>`;
    el.querySelector('#dl').onchange=e=>delay=e.target.checked;
    el.querySelector('#go').onclick=run;
    el.querySelector('#rs').onclick=()=>{ store.upd(s=>{ if(s.games){ delete s.games.sp; delete s.games.spd; } }); intro(); };
  }
  function run(){
    const my=++gen; const list=shuffle(POOL).slice(0,N); let i=0;
    el.innerHTML=`<div class="gbox center"><div class="muted" id="c">Get ready…</div><div class="bigword" id="w"></div></div>`;
    const w=el.querySelector('#w'), c=el.querySelector('#c');
    const next=()=>{ if(my!==gen) return; if(i>=N){ w.textContent=''; return delay?distract():recall(); }
      c.textContent=`Word ${i+1} of ${N}`; w.textContent=list[i]; w.classList.remove('pop'); void w.offsetWidth; w.classList.add('pop'); i++;
      later(1100,()=>{ if(my!==gen) return; w.textContent=''; later(250,next); }); };
    later(900,next);
    const distract=()=>{ let n=15; const start=300+Math.floor(Math.random()*600);
      c.innerHTML=`<b>Distraction task:</b> count backwards by 3 from <b>${start}</b> out loud`; w.textContent=n;
      every(1000,()=>{ if(my!==gen) return; n--; if(n>0) w.textContent=n; else if(n===0) recall(); }); };
    const recall=()=>{ if(my!==gen) return; gen++; const my2=gen;
      el.innerHTML=`<div class="gbox"><p><b>Type every word you remember</b> (any order, separated by spaces):</p>
        <textarea id="ta" style="min-height:110px" placeholder="e.g. apple river…"></textarea>
        <div class="row" style="margin-top:10px"><button class="btn primary" id="done">Check my answers</button></div></div>`;
      const ta=el.querySelector('#ta'); ta.focus();
      el.querySelector('#done').onclick=()=>{ if(my2!==gen) return; score(list, ta.value); }; };
  }
  function score(list,txt){
    const typed=new Set(txt.toUpperCase().split(/[^A-Z]+/).filter(Boolean).flatMap(w=>[w,w.replace(/S$/,'')]));
    const hit=list.map(w=>typed.has(w));
    const key=delay?'spd':'sp';
    store.upd(s=>{ s.games=s.games||{}; const d=s.games[key]||{runs:0,hits:Array(N).fill(0)}; d.runs++; hit.forEach((h,i)=>{ if(h) d.hits[i]++; }); s.games[key]=d; });
    const first=hit.slice(0,3).filter(Boolean).length, mid=hit.slice(4,8).filter(Boolean).length, last=hit.slice(-3).filter(Boolean).length;
    el.innerHTML=`<div class="gbox">
      <h2>You recalled ${hit.filter(Boolean).length} / ${N}</h2>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin:10px 0">${list.map((w,i)=>`<span class="pill" style="font-size:13px;padding:5px 10px;background:${hit[i]?'var(--okbg)':'var(--badbg)'};color:${hit[i]?'var(--ok)':'var(--bad)'}">${i+1}. ${w}</span>`).join('')}</div>
      <div class="panel">First 3 words: <b>${first}/3</b> · Middle 4: <b>${mid}/4</b> · Last 3: <b>${last}/3</b><br><br>
      <b>Primacy effect:</b> the first words got the most rehearsal, so they reached <b>long-term memory</b>.<br>
      <b>Recency effect:</b> the last words were still in <b>short-term memory</b> when you started typing.
      ${delay?'<br><b>With the delay</b>, the distraction pushed the last words out of short-term memory, so the recency effect usually <b>disappears</b>. That is evidence that STM and LTM are separate stores (Glanzer & Cunitz, 1966).':'<br>The <b>middle</b> words get neither advantage, so they are forgotten most.'}</div>
      <h3 style="margin-top:18px;font-size:18px">Your curve so far</h3>${chart()}
      <div class="row" style="margin-top:12px"><button class="btn primary" id="again">Run again</button></div></div>`;
    el.querySelector('#again').onclick=intro;
  }
  intro();
}

/* ---- Signal Detection ---- */
function sdtGame(el){
  let gen=0, amp=38;
  function intro(){
    gen++;
    const b=gbest('sdt');
    el.innerHTML=`<div class="gbox center">
      <p style="font-size:17px">Watch the TV static. When the border <b style="color:var(--accent)">lights up</b>, a faint bright blob <i>might</i> flash somewhere in the noise. Then answer: <b>did you see it?</b><br><span class="muted">Keyboard: <kbd>Y</kbd> yes, <kbd>N</kbd> no</span></p>
      <div class="chips" style="justify-content:center;margin:12px 0">${[['Easy',60],['Normal',38],['Hard',24]].map(([n,a])=>`<button class="chip ${amp===a?'on':''}" data-a="${a}">${n}</button>`).join('')}</div>
      <button class="btn primary" id="go">Start (20 trials)</button>${b!=null?`<p class="muted">Best accuracy: ${b}%</p>`:''}</div>`;
    el.querySelectorAll('[data-a]').forEach(x=>x.onclick=()=>{ amp=+x.dataset.a; intro(); });
    el.querySelector('#go').onclick=run;
  }
  function run(){
    const my=++gen, S=120;
    const trials=shuffle([...Array(20)].map((_,i)=>i<10));
    let t=0, phase='wait', target=null; const R={hit:0,miss:0,fa:0,cr:0};
    el.innerHTML=`<div class="gbox center"><div class="muted" id="c"></div>
      <canvas class="sdt-canvas" id="cv" width="${S}" height="${S}"></canvas>
      <div id="q" style="min-height:64px;margin-top:12px"></div></div>`;
    const cv=el.querySelector('#cv'), ctx=cv.getContext('2d'), q=el.querySelector('#q'), c=el.querySelector('#c');
    const img=ctx.createImageData(S,S);
    every(55,()=>{ if(my!==gen) return; const d=img.data;
      for(let y=0;y<S;y++) for(let x=0;x<S;x++){ let v=128+(Math.random()+Math.random()+Math.random()-1.5)*70;
        if(target&&phase==='stim'){ const dx=x-target[0],dy=y-target[1]; v+=amp*Math.exp(-(dx*dx+dy*dy)/32); }
        const k=(y*S+x)*4; d[k]=d[k+1]=d[k+2]=v; d[k+3]=255; }
      ctx.putImageData(img,0,0); });
    const next=()=>{ if(my!==gen) return; if(t>=trials.length) return done(R);
      phase='wait'; target=null; q.innerHTML=''; c.textContent=`Trial ${t+1} / ${trials.length}`; cv.classList.remove('on');
      later(800+Math.random()*500,()=>{ if(my!==gen) return; phase='stim'; cv.classList.add('on'); target=trials[t]?[15+Math.random()*90,15+Math.random()*90]:null;
        later(450,()=>{ if(my!==gen) return; phase='ask'; cv.classList.remove('on');
          q.innerHTML=`<div class="row" style="justify-content:center"><button class="btn got" id="y">Yes, I saw it</button><button class="btn again" id="n">No</button></div>`;
          q.querySelector('#y').onclick=()=>ans(true); q.querySelector('#n').onclick=()=>ans(false); }); }); };
    const ans=yes=>{ if(phase!=='ask'||my!==gen) return; phase='fb'; const present=trials[t];
      const o=present?(yes?'hit':'miss'):(yes?'fa':'cr'); R[o]++;
      const lab={hit:['✅ Hit','var(--ok)'],miss:['❌ Miss','var(--bad)'],fa:['❌ False alarm','var(--bad)'],cr:['✅ Correct rejection','var(--ok)']}[o];
      q.innerHTML=`<div style="font-weight:700;font-size:18px;color:${lab[1]}">${lab[0]}</div><div class="muted" style="font-size:13px">${present?'There was a blob.':'There was no blob.'}</div>`;
      t++; later(800,next); };
    onKey(e=>{ const k=e.key.toLowerCase(); if(k==='y') ans(true); if(k==='n') ans(false); });
    next();
  }
  function done(R){
    gen++;
    const acc=Math.round(100*(R.hit+R.cr)/20); const nb=gsave('sdt',acc);
    const bias = R.fa>R.miss+1?`You were <b>liberal</b>: quick to say "yes", so you had more false alarms. This is like a smoke alarm that goes off when you make toast. It's a good strategy when missing something is dangerous (a doctor screening for cancer).`
      : R.miss>R.fa+1?`You were <b>conservative</b>: you only said "yes" when sure, so you missed more signals. It's like a sleepy security guard. This is a good strategy when false alarms are costly.`
      : `You were fairly <b>balanced</b> between misses and false alarms.`;
    el.innerHTML=`<div class="gbox"><h2 style="text-align:center">Accuracy: ${acc}% ${nb?'🏆':''}</h2>
      <table class="mini" style="max-width:420px;margin:10px auto"><tr><th></th><th>You said YES</th><th>You said NO</th></tr>
      <tr><th>Blob present</th><td class="ok">Hit: <b>${R.hit}</b></td><td class="bad">Miss: <b>${R.miss}</b></td></tr>
      <tr><th>Blob absent</th><td class="bad">False alarm: <b>${R.fa}</b></td><td class="ok">Correct rejection: <b>${R.cr}</b></td></tr></table>
      <div class="panel">${bias}<br><br><b>Signal detection theory:</b> detecting a stimulus depends not only on your senses but also on your <b>expectations, motivation and alertness</b>. Try again and deliberately say "yes" whenever you're unsure. Your false alarms will go up!</div>
      <div class="row" style="justify-content:center;margin-top:14px"><button class="btn primary" id="again">Play again</button></div></div>`;
    el.querySelector('#again').onclick=intro;
  }
  intro();
}

/* ---- Reinforcement Sorter ---- */
const SORT=[
 ["A child gets a sticker for cleaning their room, and starts cleaning more often.",0],
 ["You post a photo, get 200 likes, and post more often.",0],
 ["Your boss gives you a bonus for hitting targets, so you work harder.",0],
 ["A dog gets a treat every time it sits, so it sits more.",0],
 ["You fasten your seatbelt to make the annoying beeping stop.",1],
 ["You take a painkiller, your headache disappears, and you take one again next time.",1],
 ["You finish homework early so your mom stops nagging you.",1],
 ["You put on headphones to block out construction noise, and now you always study with them.",1],
 ["A student gets detention for talking in class, and talks less.",2],
 ["You touch a hot stove, get burned, and never touch it again.",2],
 ["You get a speeding fine and start driving slower.",2],
 ["A teacher gives extra homework to latecomers, and lateness drops.",2],
 ["Your phone is taken away for breaking curfew, so you stop breaking curfew.",3],
 ["A teen loses driving privileges for coming home late.",3],
 ["A child loses TV time for hitting their sibling, and hits less.",3],
 ["A gamer is banned from the game for cheating, so they stop cheating.",3]
];
const SORTN=['Positive reinforcement','Negative reinforcement','Positive punishment','Negative punishment'];
const SORTX=['Something pleasant was <b>added</b>, so the behavior <b>increases</b>.','Something unpleasant was <b>removed</b>, so the behavior <b>increases</b>.','Something unpleasant was <b>added</b>, so the behavior <b>decreases</b>.','Something pleasant was <b>removed</b>, so the behavior <b>decreases</b>.'];
function sorterGame(el){
  function start(){
    const qs=shuffle(SORT).slice(0,12); let i=0,score=0,streak=0,bestStreak=0;
    const render=()=>{ if(i>=qs.length) return done();
      const [s,ans]=qs[i];
      el.innerHTML=`<div class="gbox"><div class="row muted" style="font-size:13px"><span>Scenario ${i+1} / ${qs.length}</span><span class="sp"></span><span>Score ${score} · 🔥 Streak ${streak}</span></div>
        <div class="qprog"><i style="width:${100*i/qs.length}%"></i></div>
        <p class="scen">${s}</p>
        <div class="grid2x2"><span></span><span class="hd">REINFORCEMENT<br>(behavior ↑)</span><span class="hd">PUNISHMENT<br>(behavior ↓)</span>
          <span class="hd">POSITIVE<br>(+ add)</span><button data-v="0">+ Reinforcement</button><button data-v="2">+ Punishment</button>
          <span class="hd">NEGATIVE<br>(− remove)</span><button data-v="1">− Reinforcement</button><button data-v="3">− Punishment</button></div>
        <div id="fb"></div></div>`;
      el.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{
        const v=+b.dataset.v, ok=v===ans; if(ok){score++;streak++;bestStreak=Math.max(bestStreak,streak);} else streak=0;
        el.querySelectorAll('[data-v]').forEach(x=>{ x.disabled=true; if(+x.dataset.v===ans) x.classList.add('right'); else if(x===b) x.classList.add('wrong'); });
        el.querySelector('#fb').innerHTML=`<div class="expl"><b>${ok?'✅ Correct!':'❌ It\'s '+SORTN[ans]+'.'}</b> ${SORTX[ans]}</div><div class="row" style="justify-content:flex-end;margin-top:10px"><button class="btn primary" id="nx">Next →</button></div>`;
        el.querySelector('#nx').onclick=()=>{ i++; render(); };
      }); };
    const done=()=>{ const pct=Math.round(100*score/qs.length), nb=gsave('sorter',pct);
      el.innerHTML=`<div class="gbox center"><div class="score">${pct}%</div><p>${score}/${qs.length} correct · best streak 🔥 ${bestStreak} ${nb?'· 🏆 New best!':''}</p>
        <div class="panel" style="text-align:left"><b>Remember:</b> <i>positive/negative</i> = <b>add/remove</b> (not good/bad). <i>Reinforcement/punishment</i> = behavior goes <b>up/down</b>. Negative reinforcement is <b>not</b> punishment!</div>
        <button class="btn primary" id="again" style="margin-top:14px">Play again</button></div>`;
      el.querySelector('#again').onclick=start; };
    render();
  }
  start();
}

/* ---- Conditioning Labeler ---- */
const COND=[
 {t:"Pavlov's dogs",UCS:"Food",UCR:"Salivating when food is given",CS:"The bell",CR:"Salivating when the bell rings"},
 {t:"The flu shot",UCS:"Pain from the needle",UCR:"Crying from the pain",CS:"Sight of the needle",CR:"Crying as soon as the needle appears"},
 {t:"Little Albert",UCS:"A loud, frightening noise",UCR:"Fear and crying at the noise",CS:"The white rat",CR:"Fear of the white rat"},
 {t:"Food poisoning",UCS:"Bacteria from bad food",UCR:"Feeling sick from the food poisoning",CS:"The smell of that restaurant's biryani",CR:"Feeling nauseous at the smell of that biryani"},
 {t:"The dentist",UCS:"Pain from the drilling",UCR:"Fear and tensing up from the pain",CS:"Sound of the dentist's drill",CR:"Feeling scared when you hear a drill sound"},
 {t:"Exam hall",UCS:"A stressful, high-stakes exam",UCR:"Anxiety during the exam",CS:"The exam-hall bell",CR:"Anxiety when hearing a similar bell"},
 {t:"Your phone",UCS:"A funny message from your best friend",UCR:"Happiness from reading the message",CS:"Your notification sound",CR:"Excitement the moment you hear the notification"}
];
function labelGame(el){
  const SL=[['UCS','Unconditioned stimulus (natural trigger)'],['UCR','Unconditioned response (natural reaction)'],['CS','Conditioned stimulus (learned trigger)'],['CR','Conditioned response (learned reaction)']];
  function start(){
    const qs=shuffle(COND).slice(0,5); let i=0,score=0;
    const render=()=>{ if(i>=qs.length) return done();
      const s=qs[i]; const place={UCS:null,UCR:null,CS:null,CR:null}; let sel=null, checked=false;
      const toks=shuffle(SL.map(x=>x[0]));
      const draw=()=>{
        const free=toks.filter(k=>!Object.values(place).includes(k));
        el.innerHTML=`<div class="gbox"><div class="row muted" style="font-size:13px"><span>Scenario ${i+1} / ${qs.length}: <b>${s.t}</b></span><span class="sp"></span><span>Score ${score}</span></div>
          <p style="margin:10px 0 4px">Tap a card, then tap the box it belongs in.</p>
          <div style="min-height:52px">${free.map(k=>`<span class="tok ${sel===k?'sel':''}" data-t="${k}">${s[k]}</span>`).join('')}</div>
          <div class="slots">${SL.map(([k,l])=>`<div class="slot ${checked?(place[k]===k?'ok':'no'):''}" data-s="${k}"><div class="sl">${k}: ${l}</div>${place[k]?`<span class="tok" data-back="${k}">${s[place[k]]}</span>`:''}${checked&&place[k]!==k?`<div style="font-size:13px;margin-top:4px">✔ ${s[k]}</div>`:''}</div>`).join('')}</div>
          <div class="row" style="justify-content:flex-end">${checked?`<button class="btn primary" id="nx">Next →</button>`:`<button class="btn primary" id="ck" ${free.length?'disabled style="opacity:.5"':''}>Check</button>`}</div></div>`;
        el.querySelectorAll('[data-t]').forEach(x=>x.onclick=()=>{ sel=x.dataset.t; draw(); });
        el.querySelectorAll('[data-s]').forEach(x=>x.onclick=e=>{ if(checked) return; const k=x.dataset.s;
          if(e.target.dataset.back){ place[k]=null; draw(); return; }
          if(sel){ place[k]=sel; sel=null; draw(); } });
        const ck=el.querySelector('#ck'); if(ck) ck.onclick=()=>{ checked=true; score+=SL.filter(([k])=>place[k]===k).length; draw(); };
        const nx=el.querySelector('#nx'); if(nx) nx.onclick=()=>{ i++; render(); };
      };
      draw(); };
    const done=()=>{ const pct=Math.round(100*score/(qs.length*4)), nb=gsave('label',pct);
      el.innerHTML=`<div class="gbox center"><div class="score">${pct}%</div><p>${score}/${qs.length*4} labels correct ${nb?'· 🏆 New best!':''}</p>
        <div class="panel" style="text-align:left"><b>Trick:</b> "Unconditioned" = <b>natural, no learning needed</b>. "Conditioned" = <b>learned</b>. The stimulus is the <i>trigger</i>; the response is the <i>reaction</i>. The UCR and the CR are usually the <b>same behavior</b> (salivating), just triggered by different things.</div>
        <button class="btn primary" id="again" style="margin-top:14px">Play again</button></div>`;
      el.querySelector('#again').onclick=start; };
    render();
  }
  start();
}

/* ---- Term Match ---- */
function matchGame(el){
  let ch='all';
  function start(){
    const pool=(ch==='all'?CHAPTERS:[byId[ch]]).flatMap(c=>c.keyTerms);
    const pick=shuffle(pool).slice(0,6); const left=shuffle(pick.map((p,i)=>i)), right=shuffle(pick.map((p,i)=>i));
    let selL=null, selR=null, done=0, miss=0; const t0=performance.now(); const my=Symbol(); el._g=my;
    const b=gbest('match_'+ch);
    el.innerHTML=`<div class="gbox">
      <div class="chips" style="margin-bottom:12px"><button class="chip ${ch==='all'?'on':''}" data-c="all">All chapters</button>${CHAPTERS.map(c=>`<button class="chip ${ch===c.id?'on':''}" data-c="${c.id}">${c.icon} ${c.title}</button>`).join('')}</div>
      <div class="row muted" style="font-size:14px;margin-bottom:10px"><span>Match each term to its definition</span><span class="sp"></span><span>⏱ <b id="tm">0.0</b>s · ❌ <b id="ms">0</b>${b!=null?` · Best ${b}s`:''}</span></div>
      <div class="pairs"><div class="col">${left.map(i=>`<button data-l="${i}"><b>${pick[i][0]}</b></button>`).join('')}</div>
      <div class="col">${right.map(i=>`<button data-r="${i}">${pick[i][1]}</button>`).join('')}</div></div><div id="res"></div></div>`;
    el.querySelectorAll('[data-c]').forEach(x=>x.onclick=()=>{ ch=x.dataset.c; start(); });
    const tm=el.querySelector('#tm');
    const timer=every(100,()=>{ if(el._g===my && done<6) tm.textContent=((performance.now()-t0)/1000).toFixed(1); });
    const tryMatch=()=>{ if(selL==null||selR==null) return;
      const L=el.querySelector(`[data-l="${selL}"]`), R=el.querySelector(`[data-r="${selR}"]`);
      if(selL===selR){ [L,R].forEach(x=>{x.classList.remove('sel');x.classList.add('done');x.disabled=true;}); done++;
        if(done===6){ clearInterval(timer); const secs=+((performance.now()-t0)/1000+miss*2).toFixed(1); const nb=gsave('match_'+ch,secs,true);
          el.querySelector('#res').innerHTML=`<div class="panel" style="margin-top:14px;text-align:center"><b style="font-size:20px">Done in ${secs}s</b> ${miss?`(including +2s × ${miss} mistakes)`:'with no mistakes!'} ${nb?'🏆 New best!':''}<br><button class="btn primary" id="again" style="margin-top:10px">New round</button></div>`;
          el.querySelector('#again').onclick=start; } }
      else { miss++; el.querySelector('#ms').textContent=miss; [L,R].forEach(x=>{x.classList.remove('sel');x.classList.add('wrong');}); setTimeout(()=>[L,R].forEach(x=>x.classList.remove('wrong')),450); }
      selL=selR=null; };
    el.querySelectorAll('[data-l]').forEach(x=>x.onclick=()=>{ el.querySelectorAll('[data-l]').forEach(y=>y.classList.remove('sel')); x.classList.add('sel'); selL=+x.dataset.l; tryMatch(); });
    el.querySelectorAll('[data-r]').forEach(x=>x.onclick=()=>{ el.querySelectorAll('[data-r]').forEach(y=>y.classList.remove('sel')); x.classList.add('sel'); selR=+x.dataset.r; tryMatch(); });
  }
  start();
}

/* ---- Reaction Time ---- */
function reactionGame(el){
  let gen=0;
  function start(){
    const my=++gen; let round=0, times=[], state='idle', t0=0;
    el.innerHTML=`<div class="rt-box" id="bx"></div><div class="row muted" style="justify-content:center;margin-top:10px;font-size:14px" id="info"></div>`;
    const bx=el.querySelector('#bx'), info=el.querySelector('#info');
    const set=(bg,txt)=>{ bx.style.background=bg; bx.innerHTML=txt; };
    const idle=()=>{ state='idle'; const b=gbest('rt'); set('#5b4bdb',`Tap to start<br><span style="font-size:15px;font-weight:500">Tap as soon as the box turns green · 5 rounds</span>`); info.innerHTML=b!=null?`Best average: <b>${b} ms</b>`:''; };
    const wait=()=>{ state='wait'; set('#dc2626','Wait for green…'); later(1200+Math.random()*2500,()=>{ if(my!==gen||state!=='wait') return; state='go'; set('#16a34a','TAP!'); t0=performance.now(); }); };
    const hit=()=>{ if(my!==gen) return;
      if(state==='idle'||state==='result'){ round=0; times=[]; wait(); }
      else if(state==='wait'){ state='early'; set('#f59e0b','Too soon! 😅<br><span style="font-size:15px">Tap to try this round again</span>'); }
      else if(state==='early'){ wait(); }
      else if(state==='go'){ const rt=Math.round(performance.now()-t0); times.push(rt); round++;
        if(round<5){ state='between'; set('#0ea5e9',`${rt} ms<br><span style="font-size:15px">Round ${round}/5 · tap for next</span>`); }
        else { state='result'; const a=Math.round(avg(times)); const nb=gsave('rt',a,true);
          set('#0f766e',`Average: ${a} ms ${nb?'🏆':''}<br><span style="font-size:15px">${times.join(' · ')} ms · tap to play again</span>`);
          info.innerHTML=`Typical human reaction time ≈ 200–300 ms`; } }
      else if(state==='between'){ wait(); } };
    bx.addEventListener('pointerdown',hit);
    onKey(e=>{ if(e.code==='Space'){ e.preventDefault(); hit(); } });
    idle();
  }
  start();
  el.insertAdjacentHTML('beforeend',`<div class="panel" style="margin-top:16px"><b>What just happened in your nervous system?</b>
   <ol style="margin:.4em 0 0;padding-left:20px"><li><b>Eyes</b>: light hits your <b>cones</b> (colour!), and <b>sensory neurons</b> fire.</li>
   <li>The signal travels to the <b>occipital lobe</b> (visual cortex): "It's green!"</li><li>The <b>frontal lobe</b> decides to act, and the motor cortex sends the command.</li>
   <li><b>Motor neurons</b> carry it down the spinal cord to your finger muscles.</li></ol>
   All of that takes only about a quarter of a second, because neurons fire at up to <b>430 km/h</b>. A reflex (like pulling away from a hot stove) is even faster because it skips the brain: it goes sensory → <b>interneuron</b> in the spinal cord → motor.</div>`);
}

/* =========================================================
   INTERACTIVE LABS (widgets)
   ========================================================= */

/* ---- Brain Explorer ---- */
function lobesLab(el){
  const P={
    frontal:{n:'Frontal lobe',c:'#7c5cff',f:'Planning, decision-making, personality, self-control, voluntary movement (motor cortex).',e:'Choosing to study instead of scrolling TikTok.',d:'Phineas Gage: after an iron rod damaged his frontal lobe, he became impulsive and rude, "no longer Gage."'},
    parietal:{n:'Parietal lobe',c:'#10b981',f:'Touch, temperature, pain, body position and spatial awareness.',e:'Finding your keys in your bag just by feel.',d:'Problems with spatial awareness; sometimes ignoring one side of space.'},
    temporal:{n:'Temporal lobe',c:'#0ea5e9',f:'Hearing (auditory cortex), understanding language (Wernicke\'s area) and memory (the hippocampus sits inside it).',e:'Recognising your favourite song from the first two notes.',d:'Trouble understanding speech or forming new memories.'},
    occipital:{n:'Occipital lobe',c:'#f43f5e',f:'Vision: the visual cortex processes everything you see.',e:'Reading these words right now.',d:'Blindness or blind spots, even with perfectly healthy eyes.'},
    cerebellum:{n:'Cerebellum',c:'#f59e0b',f:'Balance, coordination and smooth, skilled movement.',e:'Riding a bike or typing without looking.',d:'Clumsy, shaky, unsteady movement.'},
    brainstem:{n:'Brainstem',c:'#a8a29e',f:'Automatic survival functions: breathing, heartbeat, digestion, sleep and wake.',e:'You keep breathing while you\'re asleep.',d:'Life-threatening, since it controls vital functions.'},
    broca:{n:"Broca's area",c:'#4c1d95',f:'Speech production (left frontal lobe).',e:'Forming a grammatically correct sentence.',d:'Broca\'s aphasia: slow, "telegraphic" speech ("Walk… dog… park") but understanding is mostly normal.'},
    wernicke:{n:"Wernicke's area",c:'#075985',f:'Understanding language (left temporal lobe).',e:'Understanding what your friend is saying.',d:'Fluent speech that makes little sense, and poor comprehension.'}
  };
  const Q=[['Which part lets you SEE?','occipital'],['Which part controls balance and coordination?','cerebellum'],['Which part keeps you breathing while asleep?','brainstem'],['Which part was damaged in Phineas Gage (personality, self-control)?','frontal'],['Which lobe processes hearing?','temporal'],['Which lobe processes touch and body position?','parietal'],['Which area produces speech? (damage → telegraphic speech)','broca'],['Which area helps you understand language?','wernicke']];
  const cid=uid('bc'); let sel=null, quiz=null;
  el.innerHTML=`<div class="lab"><div>
    <svg viewBox="0 0 400 285" aria-label="Brain diagram">
      <defs><clipPath id="${cid}"><path d="M50,150 C40,80 110,25 200,25 C300,25 365,75 360,145 C356,190 320,205 280,200 C250,215 200,215 160,205 C110,215 60,200 50,150 Z"/></clipPath></defs>
      <path class="lobe" data-p="brainstem" d="M226,205 L262,195 L257,280 L238,280 Z" style="fill:${P.brainstem.c}"/>
      <ellipse class="lobe" data-p="cerebellum" cx="292" cy="214" rx="50" ry="29" style="fill:${P.cerebellum.c}"/>
      <g clip-path="url(#${cid})">
        <polygon class="lobe" data-p="frontal" points="0,0 195,0 170,125 90,150 90,285 0,285" style="fill:${P.frontal.c}"/>
        <polygon class="lobe" data-p="parietal" points="195,0 300,0 290,140 170,125" style="fill:${P.parietal.c}"/>
        <polygon class="lobe" data-p="occipital" points="300,0 400,0 400,285 302,230 290,140" style="fill:${P.occipital.c}"/>
        <polygon class="lobe" data-p="temporal" points="90,150 170,125 290,140 302,230 90,285" style="fill:${P.temporal.c}"/>
        <path d="M80,90 q20,-10 30,5 M120,60 q15,10 30,0 M215,55 q15,15 35,5 M235,100 q20,-10 35,5 M120,175 q30,-10 55,0 M200,170 q25,10 55,0 M320,80 q10,15 25,10" style="fill:none;stroke:rgba(255,255,255,.35);stroke-width:2;pointer-events:none"/>
      </g>
      <path d="M50,150 C40,80 110,25 200,25 C300,25 365,75 360,145 C356,190 320,205 280,200 C250,215 200,215 160,205 C110,215 60,200 50,150 Z" style="fill:none;stroke:var(--text);stroke-width:2;opacity:.5;pointer-events:none"/>
      <circle class="lobe" data-p="broca" cx="132" cy="150" r="11" style="fill:${P.broca.c}"/>
      <circle class="lobe" data-p="wernicke" cx="242" cy="160" r="11" style="fill:${P.wernicke.c}"/>
      <text class="svgt" x="132" y="154" text-anchor="middle" style="fill:#fff">B</text><text class="svgt" x="242" y="164" text-anchor="middle" style="fill:#fff">W</text>
      <text class="svgt" x="100" y="100" text-anchor="middle" style="fill:#fff">Frontal</text>
      <text class="svgt" x="240" y="75" text-anchor="middle" style="fill:#fff">Parietal</text>
      <text class="svgt" x="330" y="135" text-anchor="middle" style="fill:#fff">Occipital</text>
      <text class="svgt" x="190" y="190" text-anchor="middle" style="fill:#fff">Temporal</text>
      <text class="svgt" x="300" y="230" text-anchor="middle" style="fill:#fff">Cerebellum</text>
      <text class="svgm" x="266" y="268">Brainstem</text>
      <text class="svgm" x="12" y="275">← front (face)</text>
    </svg>
    <div class="row" style="justify-content:center"><button class="btn sm" id="qz">🎯 Test me</button></div></div>
    <div class="panel" id="pn"><h4>Tap any part of the brain</h4>Find out what it does, see an everyday example, and learn what happens when it's damaged.</div></div>`;
  const pn=el.querySelector('#pn');
  const shapes=el.querySelectorAll('[data-p]');
  const paint=()=>shapes.forEach(s=>{ s.style.opacity = sel? (s.dataset.p===sel?1:.4) : 1; s.classList.toggle('selp',s.dataset.p===sel); });
  const showInfo=k=>{ const p=P[k]; pn.innerHTML=`<h4 style="color:${p.c}">${p.n}</h4><b>Job:</b> ${p.f}<br><br><b>💡 Everyday:</b> ${p.e}<br><br><b>⚠️ If damaged:</b> ${p.d}`; };
  shapes.forEach(s=>s.addEventListener('click',()=>{ const k=s.dataset.p;
    if(quiz){ const [q,a]=quiz.qs[quiz.i]; const ok=k===a; if(ok) quiz.score++;
      sel=a; paint(); pn.innerHTML=`<h4>${ok?'✅ Correct!':'❌ Not quite'}</h4>${q}<br>Answer: <b style="color:${P[a].c}">${P[a].n}</b>. ${P[a].f}<div class="row" style="margin-top:10px"><button class="btn primary sm" id="qn">${quiz.i+1<quiz.qs.length?'Next':'See score'}</button></div>`;
      const qs=quiz; qs.lock=true; pn.querySelector('#qn').onclick=()=>{ qs.i++; qs.lock=false; askQ(); }; return; }
    sel=k; paint(); showInfo(k); }));
  const askQ=()=>{ if(quiz.i>=quiz.qs.length){ pn.innerHTML=`<h4>Score: ${quiz.score}/${quiz.qs.length}</h4>${quiz.score===quiz.qs.length?'Perfect brain map! 🧠':'Tap parts to review, then try again.'}`; gsave('lobes',Math.round(100*quiz.score/quiz.qs.length)); quiz=null; sel=null; paint(); return; }
    sel=null; paint(); pn.innerHTML=`<h4>Question ${quiz.i+1}/${quiz.qs.length}</h4><span style="font-size:17px">${quiz.qs[quiz.i][0]}</span><p class="muted">Tap the right part of the brain.</p>`; };
  el.querySelector('#qz').onclick=()=>{ quiz={qs:shuffle(Q),i:0,score:0}; askQ(); };
  paint();
}

/* ---- Reflex Arc ---- */
function reflexLab(el){
  const steps=[
    {p:null,t:'🔥 You touch a hot stove. <b>Heat receptors</b> in your skin detect the danger.'},
    {p:'sen',c:'#0ea5e9',t:'<b>Sensory neuron</b> carries the "HOT!" signal from your hand to the <b>spinal cord</b>.'},
    {p:'int',c:'#a855f7',t:'<b>Interneuron</b> in the spinal cord connects it <i>directly</i> to a motor neuron. The brain isn\'t involved yet!'},
    {p:'mot',c:'#ef4444',t:'<b>Motor neuron</b> tells your arm muscles to contract, and you <b>pull your hand away</b>. 💪'},
    {p:'brn',c:'#f59e0b',t:'Only <i>now</i> does the signal reach your <b>brain</b>, and you feel "OUCH!" That\'s why you pull away <b>before</b> you feel the pain.'}
  ];
  el.innerHTML=`<div class="lab"><div><svg viewBox="0 0 420 270" id="sv">
      <ellipse cx="320" cy="34" rx="62" ry="28" style="fill:var(--surface2);stroke:var(--line);stroke-width:2"/><text class="svgt" x="320" y="38" text-anchor="middle">🧠 Brain</text>
      <rect x="296" y="95" width="48" height="140" rx="22" style="fill:var(--surface2);stroke:var(--line);stroke-width:2"/><text class="svgm" x="352" y="250">Spinal cord</text>
      <text x="22" y="236" style="font-size:40px">🔥</text><text x="26" y="200" style="font-size:40px" id="hand">✋</text>
      <path id="p-sen" d="M70,182 C150,120 230,120 305,135" style="fill:none;stroke:var(--line);stroke-width:5;stroke-linecap:round"/>
      <path id="p-int" d="M305,135 C330,150 330,165 310,180" style="fill:none;stroke:var(--line);stroke-width:5;stroke-linecap:round"/>
      <path id="p-mot" d="M310,180 C240,215 150,230 75,205" style="fill:none;stroke:var(--line);stroke-width:5;stroke-linecap:round"/>
      <path id="p-brn" d="M320,130 L320,64" style="fill:none;stroke:var(--line);stroke-width:5;stroke-linecap:round;stroke-dasharray:6 6"/>
      <text class="svgm" x="170" y="118">sensory</text><text class="svgm" x="334" y="160">inter</text><text class="svgm" x="170" y="238">motor</text>
      <circle id="dot" r="8" cx="-20" cy="-20" style="fill:#fff;stroke:#000;stroke-width:1"/>
    </svg>
    <div class="row" style="justify-content:center"><button class="btn primary" id="go">🔥 Touch the stove</button></div></div>
    <div class="panel" id="pn"><h4>The withdrawal reflex</h4>Press the button to watch the signal travel. Remember <b>S-I-M</b>: Sensory → Interneuron → Motor.</div></div>`;
  const pn=el.querySelector('#pn'), dot=el.querySelector('#dot'), hand=el.querySelector('#hand');
  let stop=null;
  el.querySelector('#go').onclick=()=>{
    if(stop) stop(); ['sen','int','mot','brn'].forEach(k=>el.querySelector('#p-'+k).style.stroke='var(--line)'); hand.setAttribute('x',26); hand.setAttribute('y',200);
    let si=0, t0=null; const dur=[900,1300,800,1300,1300];
    pn.innerHTML=`<h4>Step 1 / 5</h4>${steps[0].t}`;
    stop=loop(ts=>{ if(t0==null) t0=ts; const s=steps[si], k=(ts-t0)/dur[si];
      if(s.p){ const path=el.querySelector('#p-'+s.p), L=path.getTotalLength(), pt=path.getPointAtLength(Math.min(k,1)*L); dot.setAttribute('cx',pt.x); dot.setAttribute('cy',pt.y); dot.style.fill=s.c; path.style.stroke=s.c; }
      if(si===3 && k>.85){ hand.setAttribute('x',6); hand.setAttribute('y',150); }
      if(k>=1){ si++; t0=ts; if(si>=steps.length){ dot.setAttribute('cx',-20); return false; } pn.innerHTML=`<h4>Step ${si+1} / 5</h4>${steps[si].t}`; } });
  };
}

/* ---- Hand Model: Flip Your Lid ---- */
function handLab(el){
  let stress=15, breathing=false;
  el.innerHTML=`<div class="lab"><div><svg viewBox="0 -75 380 340">
      <rect x="130" y="190" width="80" height="75" style="fill:#e8b48a"/>
      <text class="svgm" x="220" y="235">Brainstem &amp; spinal cord</text><text class="svgm" x="220" y="249">(wrist: survival)</text>
      <rect x="110" y="80" width="120" height="120" rx="24" style="fill:#f1c19c"/>
      <ellipse id="th" cx="170" cy="150" rx="36" ry="18"/>
      <text class="svgt" x="170" y="154" text-anchor="middle" style="fill:#fff">Amygdala</text>
      <text class="svgm" x="20" y="150">thumb = amygdala</text><text class="svgm" x="20" y="164">(tucked under</text><text class="svgm" x="20" y="178">the fingers)</text>
      <g id="fg"><rect x="108" y="78" width="124" height="104" rx="22" style="fill:#e9b08a;stroke:#c98d66;stroke-width:2"/>
        <path d="M139,90 V172 M170,90 V172 M201,90 V172" style="stroke:#c98d66;stroke-width:2"/>
        <text class="svgt" x="170" y="125" text-anchor="middle" style="fill:#5a3a22">Prefrontal</text><text class="svgt" x="170" y="140" text-anchor="middle" style="fill:#5a3a22">cortex</text></g>
    </svg></div>
    <div><div class="panel" id="st"></div>
      <label style="font-weight:600;font-size:14px;display:block;margin-top:12px">Stress level 😌 → 😡</label><input type="range" min="0" max="100" id="sl">
      <div style="font-size:13px" class="muted">Prefrontal cortex in control</div><div class="meter"><i id="m1"></i></div>
      <div style="font-size:13px" class="muted">Amygdala alarm</div><div class="meter"><i id="m2"></i></div>
      <div class="chips" style="margin:6px 0 10px"><button class="chip" data-v="5">🏖️ Relaxing</button><button class="chip" data-v="60">⏰ Exam in 5 min</button><button class="chip" data-v="95">😤 Someone insults you</button></div>
      <button class="btn primary" id="br">🫁 Take deep breaths</button><div id="bz"></div></div></div>`;
  const sl=el.querySelector('#sl'), fg=el.querySelector('#fg'), th=el.querySelector('#th'), st=el.querySelector('#st');
  const draw=()=>{ sl.value=stress; const ang=stress>70?60+(stress-70)/30*80:stress*.6/70*60*.4;
    fg.setAttribute('transform',`rotate(${ang} 232 80)`);
    th.style.fill=`hsl(${40-40*stress/100} 85% ${55-10*stress/100}%)`;
    el.querySelector('#m1').style.cssText=`width:${clamp(100-stress*1.1,4,100)}%;background:#10b981`;
    el.querySelector('#m2').style.cssText=`width:${Math.max(stress,4)}%;background:${stress>70?'#ef4444':'#f59e0b'}`;
    st.innerHTML = stress<=40?`<h4>😌 Calm: lid closed</h4>The <b>prefrontal cortex</b> ("wise leader") is in charge: logic, empathy, self-control. The <b>parasympathetic</b> system is active (rest &amp; digest).`
      : stress<=70?`<h4>😬 Stressed: the amygdala is getting loud</h4>You can still think, but emotions are rising. The <b>sympathetic</b> system is warming up (heart beating faster).`
      : `<h4>🤯 LID FLIPPED!</h4>The prefrontal cortex has gone "offline" and the <b>amygdala</b> has taken over. The hypothalamus triggers the <b>sympathetic</b> system: <b>fight, flight, freeze</b>. You can't think rationally, which is when we say things we regret.`; };
  sl.oninput=()=>{ if(!breathing){ stress=+sl.value; draw(); } };
  el.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{ if(!breathing){ stress=+b.dataset.v; draw(); } });
  el.querySelector('#br').onclick=()=>{ if(breathing) return; breathing=true; const bz=el.querySelector('#bz'); bz.innerHTML=`<div class="breath" id="bc"></div><div class="center" id="bt" style="font-weight:600"></div>`;
    const bc=bz.querySelector('#bc'), bt=bz.querySelector('#bt'); const start=stress; let cyc=0;
    const step=()=>{ if(cyc>=4){ breathing=false; bz.innerHTML=`<p class="muted" style="font-size:14px">Slow breathing activates the <b>parasympathetic</b> nervous system, so the lid closes again and you can think clearly.</p>`; return; }
      const inhale=cyc%2===0; bt.textContent=inhale?'Breathe in…':'Breathe out…'; bc.style.transform=`scale(${inhale?1.5:1})`; cyc++;
      stress=Math.max(8,Math.round(start-(start-8)*cyc/4)); draw(); later(3000,step); };
    later(50,step); };
  draw();
}

/* ---- Colour Mixer (trichromatic) ---- */
function rgbLab(el){
  let r=255,g=255,b=255,cb=false;
  el.innerHTML=`<div class="lab"><div>
      <div style="background:#000;border-radius:16px;position:relative;aspect-ratio:1.25;overflow:hidden" id="bx">
        <div class="cc" style="left:22%;top:12%"></div><div class="cc" style="left:42%;top:12%"></div><div class="cc" style="left:32%;top:38%"></div>
      </div></div>
    <div><div style="display:flex;gap:12px;align-items:center;margin-bottom:12px"><div id="sw" style="width:72px;height:72px;border-radius:14px;border:1px solid var(--line)"></div><div><div style="font-weight:700" id="hx"></div><div class="muted" style="font-size:13px">What your brain perceives</div></div></div>
      ${[['r','🔴 Red cones (long wavelength)'],['g','🟢 Green cones (medium)'],['b','🔵 Blue cones (short)']].map(([k,l])=>`<label style="font-size:14px;font-weight:600">${l}</label><input type="range" min="0" max="255" data-c="${k}">`).join('')}
      <div class="chips" style="margin:8px 0">${[['Yellow',255,255,0],['Magenta',255,0,255],['Cyan',0,255,255],['White',255,255,255],['Orange',255,140,0],['Purple',130,0,200]].map(([n,a,c,d])=>`<button class="chip" data-p="${a},${c},${d}">${n}</button>`).join('')}</div>
      <label style="font-size:14px"><input type="checkbox" id="cb"> Simulate missing red cones (protanopia, a rough simulation)</label>
      <div class="panel" style="margin-top:10px;font-size:14px"><b>Young–Helmholtz trichromatic theory:</b> you only have <b>3 types of cones</b>, yet you can see millions of colours, because the brain compares how strongly each type fires. Yellow light, for example, excites red and green cones together. Your phone screen uses the same trick with red, green and blue pixels!</div></div></div>`;
  el.querySelectorAll('.cc').forEach(c=>c.style.cssText+=';position:absolute;width:36%;aspect-ratio:1;border-radius:50%;mix-blend-mode:screen;filter:blur(1px)');
  const ccs=el.querySelectorAll('.cc');
  const draw=()=>{ let R=r,G=g,B=b; if(cb){ const m=Math.round((r*0.3+g*0.7)); R=m; G=m; }
    ccs[0].style.background=`rgb(${R},0,0)`; ccs[1].style.background=`rgb(0,${G},0)`; ccs[2].style.background=`rgb(0,0,${B})`;
    el.querySelector('#sw').style.background=`rgb(${R},${G},${B})`;
    el.querySelector('#hx').textContent='#'+[R,G,B].map(v=>v.toString(16).padStart(2,'0')).join('').toUpperCase();
    el.querySelectorAll('[data-c]').forEach(s=>s.value={r,g,b}[s.dataset.c]); };
  el.querySelectorAll('[data-c]').forEach(s=>s.oninput=()=>{ ({r:()=>r=+s.value,g:()=>g=+s.value,b:()=>b=+s.value})[s.dataset.c](); draw(); });
  el.querySelectorAll('[data-p]').forEach(x=>x.onclick=()=>{ [r,g,b]=x.dataset.p.split(',').map(Number); draw(); });
  el.querySelector('#cb').onchange=e=>{ cb=e.target.checked; draw(); };
  draw();
}

/* ---- JND Test ---- */
function jndLab(el){
  function start(){
    let d=16, trial=0, hist=[], side=0; const T=16, base=50;
    const render=()=>{ if(trial>=T) return done();
      side=Math.random()<.5?0:1; const L=[base,base]; L[side]=base+d;
      el.innerHTML=`<div class="center"><p><b>Which square is brighter?</b> <span class="muted">(trial ${trial+1}/${T})</span></p>
        <div style="display:flex;gap:16px;justify-content:center">${L.map((l,i)=>`<button data-i="${i}" style="width:min(150px,40vw);aspect-ratio:1;border-radius:16px;border:2px solid var(--line);background:hsl(0 0% ${l}%);cursor:pointer"></button>`).join('')}</div>
        <p class="muted" style="font-size:13px">It gets harder every time you're right, and easier when you're wrong.</p></div>`;
      el.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>{ const ok=+x.dataset.i===side; hist.push({d,ok}); d=ok?Math.max(.25,d*.7):Math.min(25,d*1.5); trial++; render(); }); };
    const done=()=>{ const jnd=avg(hist.slice(-6).map(h=>h.d)); const pct=(100*jnd/base).toFixed(1);
      const W=440,H=150,P=30, mx=Math.max(...hist.map(h=>h.d));
      el.innerHTML=`<div class="panel"><h4>Your difference threshold (JND) ≈ ${jnd.toFixed(1)} brightness points (${pct}% brighter)</h4>
        That's the <b>smallest difference you can detect</b>. Anything smaller than that, your senses treat as "the same."</div>
        <svg viewBox="0 0 ${W} ${H}" style="max-width:480px;width:100%;margin-top:10px">
          <polyline points="${hist.map((h,i)=>`${P+i*(W-P-10)/(hist.length-1)},${H-20-(h.d/mx)*(H-40)}`).join(' ')}" style="fill:none;stroke:var(--accent);stroke-width:2"/>
          ${hist.map((h,i)=>`<circle cx="${P+i*(W-P-10)/(hist.length-1)}" cy="${H-20-(h.d/mx)*(H-40)}" r="5" style="fill:${h.ok?'#16a34a':'#dc2626'}"/>`).join('')}
          <text class="svgm" x="${P}" y="${H-4}">trial →</text><text class="svgm" x="2" y="14">difference</text></svg>
        <div class="legend"><span style="--lc:#16a34a">correct</span><span style="--lc:#dc2626">wrong</span></div>
        <p style="font-size:14.5px"><b>Real life:</b> companies use the JND in "shrinkflation", making a chocolate bar just a few grams smaller so you don't notice. <b>Weber's law:</b> the JND grows with the size of the original stimulus. You'd notice 1 kg added to a 1 kg bag, but not to a 50 kg sack.</p>
        <button class="btn primary sm" id="again">Test again</button>`;
      el.querySelector('#again').onclick=start; };
    render();
  }
  start();
}

/* ---- Correlation Explorer ---- */
function corrLab(el){
  const SC={
    sleep:{x:'Hours of sleep',y:'Stress level',r:-.6,z:'Workload',zt:'Heavy workload could <b>reduce sleep AND increase stress</b>, so neither one necessarily causes the other.'},
    ice:{x:'Ice-cream sales',y:'Drowning incidents',r:.7,z:'Hot weather',zt:'Hot weather increases <b>both</b> ice-cream sales and swimming (and therefore drowning). Ice cream doesn\'t cause drowning!'},
    social:{x:'Hours on social media',y:'Anxiety score',r:.4,z:'Loneliness',zt:'Loneliness might lead to <b>both</b> more scrolling and more anxiety. Or anxiety might cause scrolling (reverse direction).'}
  };
  let sc='sleep', r=SC.sleep.r, third=false;
  let seed=11; const rnd=()=>{ seed|=0; seed=seed+0x6D2B79F5|0; let t=Math.imul(seed^seed>>>15,1|seed); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; };
  const norm=()=>{ let u=0; while(!u) u=rnd(); return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*rnd()); };
  const base=[...Array(70)].map(()=>[norm(),norm()]);
  el.innerHTML=`<div class="lab"><div><svg viewBox="0 0 400 300" id="sv"></svg></div>
    <div><div class="chips" style="margin-bottom:10px">${Object.entries({sleep:'😴 Sleep vs stress',ice:'🍦 Ice cream vs drowning',social:'📱 Social media vs anxiety'}).map(([k,v])=>`<button class="chip" data-s="${k}">${v}</button>`).join('')}</div>
      <label style="font-weight:600;font-size:14px">Correlation strength: <span id="rv"></span></label><input type="range" min="-1" max="1" step="0.05" id="sl">
      <div class="muted" style="display:flex;justify-content:space-between;font-size:12px"><span>−1 perfect negative</span><span>0 none</span><span>+1 perfect positive</span></div>
      <div class="panel" id="pn" style="margin-top:10px"></div>
      <label style="display:block;margin-top:10px;font-size:14.5px"><input type="checkbox" id="tv"> 🕵️ Reveal a possible <b>third variable</b></label></div></div>`;
  const sv=el.querySelector('#sv'), sl=el.querySelector('#sl');
  const draw=()=>{ const s=SC[sc]; sl.value=r;
    el.querySelectorAll('[data-s]').forEach(b=>b.classList.toggle('on',b.dataset.s===sc));
    const pts=base.map(([a,b])=>[a, r*a+Math.sqrt(Math.max(0,1-r*r))*b]);
    const mx=avg(pts.map(p=>p[0])), my=avg(pts.map(p=>p[1]));
    const sxy=avg(pts.map(p=>(p[0]-mx)*(p[1]-my))), sx=Math.sqrt(avg(pts.map(p=>(p[0]-mx)**2))), sy=Math.sqrt(avg(pts.map(p=>(p[1]-my)**2)));
    const rr=sxy/(sx*sy);
    const X=v=>50+(v+3)/6*335, Y=v=>255-(v+3)/6*240;
    const zs=pts.map(p=>p[1]+Math.sign(r||1)*p[0]); const zmin=Math.min(...zs), zmax=Math.max(...zs);
    sv.innerHTML=`<rect x="50" y="15" width="335" height="240" style="fill:var(--surface2)" rx="8"/>
      ${pts.map((p,i)=>{ const t=(zs[i]-zmin)/(zmax-zmin||1); const col=third?`hsl(${220-220*t} 80% 50%)`:'var(--accent)'; return `<circle cx="${X(clamp(p[0],-2.9,2.9))}" cy="${Y(clamp(p[1],-2.9,2.9))}" r="5" style="fill:${col};opacity:.8"/>`; }).join('')}
      ${Math.abs(rr)>.15?`<line x1="${X(-2.8)}" y1="${Y(-2.8*rr*sy/sx)}" x2="${X(2.8)}" y2="${Y(2.8*rr*sy/sx)}" style="stroke:var(--text);stroke-width:2;stroke-dasharray:6 5;opacity:.6"/>`:''}
      <text class="svgt" x="217" y="290" text-anchor="middle">${s.x} →</text>
      <text class="svgt" transform="translate(20 135) rotate(-90)" text-anchor="middle">${s.y} →</text>
      ${third?`<text class="svgm" x="60" y="32">colour = ${s.z} (blue low → red high)</text>`:''}`;
    const a=Math.abs(rr), word=a<.1?'no':a<.3?'a weak':a<.6?'a moderate':a<.9?'a strong':'a very strong';
    el.querySelector('#rv').textContent=`r = ${rr.toFixed(2)}`;
    el.querySelector('#pn').innerHTML=`<b>${word[0].toUpperCase()+word.slice(1)} ${a<.1?'':rr<0?'negative ':'positive '}correlation.</b> ${a<.1?'The two variables are unrelated.':rr<0?`As ${s.x.toLowerCase()} goes up, ${s.y.toLowerCase()} tends to go <b>down</b>.`:`As ${s.x.toLowerCase()} goes up, ${s.y.toLowerCase()} tends to go <b>up</b> too.`}
      <br><br>⚠️ <b>But correlation ≠ causation.</b> ${third?s.zt:'Tick the box below to see why.'}`; };
  sl.oninput=()=>{ r=+sl.value; draw(); };
  el.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{ sc=b.dataset.s; r=SC[sc].r; draw(); });
  el.querySelector('#tv').onchange=e=>{ third=e.target.checked; draw(); };
  draw();
}

/* ---- Sleep Hypnogram ---- */
function sleepLab(el){
  const SEG=[['N1',5],['N2',15],['N3',50],['N2',10],['REM',10],['N1',2],['N2',20],['N3',40],['N2',13],['REM',17],['N2',35],['N3',20],['N2',15],['REM',25],['N2',50],['N3',5],['REM',35],['N1',3],['N2',52],['REM',38],['W',5]];
  const LV={W:0,REM:1,N1:2,N2:3,N3:4}, COL={W:'#a8a29e',REM:'#ec4899',N1:'#7dd3fc',N2:'#3b82f6',N3:'#1e3a8a'};
  const INFO={N1:'<b>N1: light sleep.</b> Drifting off; muscle tone present; easy to wake. Only about 5% of the night.',N2:'<b>N2: deeper sleep.</b> Heart rate and body temperature drop; helps <b>memory</b>. The most common stage (~45%).',N3:'<b>N3: deepest, slow-wave sleep.</b> Body <b>repairs tissue</b>, builds bone and muscle, boosts immunity. Hardest to wake from; sleepwalking and night terrors happen here.',REM:'<b>REM sleep.</b> Brain waves look like being <b>awake</b>; vivid <b>dreams</b>; irregular breathing. REM periods get <b>longer</b> later in the night.',W:'<b>Awake.</b> We usually wake naturally out of REM sleep.'};
  const TOT=SEG.reduce((a,s)=>a+s[1],0); const W=640,H=220,PL=46,PR=10;
  const x=m=>PL+m/TOT*(W-PL-PR), y=l=>28+l*38;
  let acc=0; const segs=SEG.map(([s,d])=>{ const o={s,a:acc,b:acc+d}; acc+=d; return o; });
  let d=`M${x(0)},${y(LV.W)}`; segs.forEach(g=>{ d+=` V${y(LV[g.s])} H${x(g.b)}`; });
  const cycEnds=[]; segs.forEach((g,i)=>{ if(g.s==='REM') cycEnds.push(g.b); });
  const totals={}; segs.forEach(g=>totals[g.s]=(totals[g.s]||0)+(g.b-g.a));
  el.innerHTML=`<svg viewBox="0 0 ${W} ${H}" id="sv" style="width:100%;touch-action:none;cursor:crosshair">
      ${Object.entries(LV).map(([k,l])=>`<text class="svgm" x="${PL-8}" y="${y(l)+4}" text-anchor="end">${k}</text><line x1="${PL}" x2="${W-PR}" y1="${y(l)}" y2="${y(l)}" style="stroke:var(--line);stroke-dasharray:2 4"/>`).join('')}
      ${cycEnds.map((c,i)=>`<line x1="${x(c)}" x2="${x(c)}" y1="20" y2="${y(4)+6}" style="stroke:var(--line)"/><text class="svgm" x="${x((i?cycEnds[i-1]:0)+(c-(i?cycEnds[i-1]:0))/2)}" y="14" text-anchor="middle">cycle ${i+1}</text>`).join('')}
      <path d="${d}" style="fill:none;stroke:var(--text);stroke-width:2;opacity:.6"/>
      ${segs.filter(g=>g.s!=='N2').map(g=>`<line x1="${x(g.a)}" x2="${x(g.b)}" y1="${y(LV[g.s])}" y2="${y(LV[g.s])}" style="stroke:${COL[g.s]};stroke-width:7;stroke-linecap:round"/>`).join('')}
      ${segs.filter(g=>g.s==='N2').map(g=>`<line x1="${x(g.a)}" x2="${x(g.b)}" y1="${y(3)}" y2="${y(3)}" style="stroke:${COL.N2};stroke-width:7"/>`).join('')}
      ${[0,1,2,3,4,5,6,7].map(h=>`<text class="svgm" x="${x(h*60)}" y="${H-6}" text-anchor="middle">${['11pm','12am','1am','2am','3am','4am','5am','6am'][h]}</text>`).join('')}
      <line id="cur" y1="20" y2="${y(4)+8}" style="stroke:var(--accent);stroke-width:2"/><circle id="cd" r="7" style="fill:var(--accent);stroke:var(--bg);stroke-width:2"/>
    </svg>
    <label style="font-weight:600;font-size:14px">⏰ Drag to set your alarm time: <span id="tm"></span></label><input type="range" min="10" max="${TOT}" value="70" id="sl">
    <div class="lab" style="margin-top:8px"><div class="panel" id="pn"></div>
      <div class="panel" style="font-size:14px"><b>Tonight's totals</b> (one cycle ≈ 90–110 min, ${cycEnds.length} cycles)<br>${['N1','N2','N3','REM'].map(k=>`<div class="hbar" style="margin:4px 0"><span class="hl" style="width:44px">${k}</span><span class="tr" style="height:16px"><i style="width:${100*totals[k]/TOT*2}%;background:${COL[k]};font-size:11px">${Math.round(100*totals[k]/TOT)}%</i></span></div>`).join('')}
      <span class="muted">Notice: N3 (deep sleep) happens mostly <b>early</b> in the night, and REM mostly <b>late</b>.</span></div></div>`;
  const sl=el.querySelector('#sl'), sv=el.querySelector('#sv');
  const upd=()=>{ const m=+sl.value; const g=segs.find(g=>m>=g.a&&m<g.b)||segs[segs.length-1];
    el.querySelector('#cur').setAttribute('x1',x(m)); el.querySelector('#cur').setAttribute('x2',x(m));
    el.querySelector('#cd').setAttribute('cx',x(m)); el.querySelector('#cd').setAttribute('cy',y(LV[g.s]));
    const clock=new Date(2026,0,1,23,0); clock.setMinutes(clock.getMinutes()+m);
    el.querySelector('#tm').textContent=clock.toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})+` (${Math.floor(m/60)}h ${m%60}m of sleep)`;
    const wake = g.s==='N3'?'😵 <b>Terrible time to wake!</b> You\'d feel <b>sleep inertia</b>: groggy and foggy for 30–60 minutes.'
      : (g.s==='REM'||g.s==='W'||g.s==='N1')?'🙂 <b>Good time to wake</b>: you\'re near the end of a cycle, so you\'ll feel fresher.':'😐 Okay-ish: you\'re in N2, which is easier to wake from than deep sleep.';
    el.querySelector('#pn').innerHTML=`<h4 style="color:${COL[g.s]}">Stage: ${g.s}</h4>${INFO[g.s]}<br><br><b>If your alarm rang now:</b> ${wake}`; };
  sl.oninput=upd;
  const fromPtr=e=>{ const r=sv.getBoundingClientRect(); const px=(e.clientX-r.left)/r.width*W; sl.value=Math.round(clamp((px-PL)/(W-PL-PR)*TOT,10,TOT)); upd(); };
  let down=false; sv.addEventListener('pointerdown',e=>{down=true;fromPtr(e);sv.setPointerCapture(e.pointerId)}); sv.addEventListener('pointermove',e=>{ if(down) fromPtr(e); }); sv.addEventListener('pointerup',()=>down=false);
  upd();
}

/* ---- Spaced Repetition vs Cramming ---- */
function spacedLab(el){
  let reviews=[1,3,7,14,25]; const EXAM=30, MAX=40, W=600,H=240,PL=40,PR=12,PT=16,PB=30;
  const R=t=>{ let S=1.2,last=0; for(const r of [...reviews].sort((a,b)=>a-b)){ if(r>t) break; S*=2.5; last=r; } return Math.exp(-(t-last)/S); };
  const x=t=>PL+t/MAX*(W-PL-PR), y=v=>PT+(1-v)*(H-PT-PB);
  el.innerHTML=`<svg viewBox="0 0 ${W} ${H}" id="sv" style="width:100%;cursor:pointer"></svg>
    <div class="chips" style="margin:6px 0 10px"><button class="chip" data-p="">No review</button><button class="chip" data-p="29">😰 Cram the night before</button><button class="chip" data-p="1,3,7,14,25">📅 Spaced repetition</button></div>
    <div class="lab"><div class="panel" id="pn"></div><div class="panel" style="font-size:14px"><b>How to use:</b> tap the chart to add or remove a review day before the exam (red line).<br><br>Each review resets your memory to 100% <b>and</b> makes it fade more slowly next time. That's why <b>spacing</b> beats <b>cramming</b>, just as Ebbinghaus's forgetting curve predicts.</div></div>`;
  const sv=el.querySelector('#sv');
  const draw=()=>{ const pts=[]; const rs=[...reviews].sort((a,b)=>a-b);
    for(let t=0;t<=MAX;t+=.1){ for(const r of rs) if(Math.abs(t-r)<.05){ pts.push([r-.001,R(r-.001)]); } pts.push([t,R(t)]); }
    sv.innerHTML=`${[0,.25,.5,.75,1].map(v=>`<line x1="${PL}" x2="${W-PR}" y1="${y(v)}" y2="${y(v)}" style="stroke:var(--line)"/><text class="svgm" x="${PL-5}" y="${y(v)+4}" text-anchor="end">${v*100}%</text>`).join('')}
      ${[0,5,10,15,20,25,30,35,40].map(t=>`<text class="svgm" x="${x(t)}" y="${H-12}" text-anchor="middle">${t}</text>`).join('')}<text class="svgm" x="${W-PR}" y="${H-1}" text-anchor="end">days →</text>
      <line x1="${x(EXAM)}" x2="${x(EXAM)}" y1="${PT}" y2="${H-PB}" style="stroke:#dc2626;stroke-width:2;stroke-dasharray:5 4"/><text class="svgt" x="${x(EXAM)+4}" y="${H-PB-8}" style="fill:#dc2626">EXAM</text>
      <line x1="${x(EXAM+7)}" x2="${x(EXAM+7)}" y1="${PT}" y2="${H-PB}" style="stroke:var(--muted);stroke-dasharray:3 4"/><text class="svgm" x="${x(EXAM+7)+4}" y="${H-PB-8}">+1 week</text>
      <path d="M${pts.map(p=>x(p[0]).toFixed(1)+','+y(p[1]).toFixed(1)).join(' L')} L${x(MAX)},${y(0)} L${x(0)},${y(0)} Z" style="fill:#10b981;opacity:.15"/>
      <path d="M${pts.map(p=>x(p[0]).toFixed(1)+','+y(p[1]).toFixed(1)).join(' L')}" style="fill:none;stroke:#10b981;stroke-width:3"/>
      ${rs.map(r=>`<circle cx="${x(r)}" cy="${y(1)}" r="6" style="fill:#10b981;stroke:var(--bg);stroke-width:2"/>`).join('')}`;
    const e=Math.round(100*R(EXAM)), w=Math.round(100*R(EXAM+7));
    el.querySelector('#pn').innerHTML=`<h4>${rs.length} review${rs.length===1?'':'s'}${rs.length?' on day '+rs.join(', '):''}</h4>
      <div class="hbar"><span class="hl" style="width:110px">On exam day</span><span class="tr"><i style="width:${Math.max(e,6)}%;background:#10b981">${e}%</i></span></div>
      <div class="hbar"><span class="hl" style="width:110px">1 week later</span><span class="tr"><i style="width:${Math.max(w,6)}%;background:#0ea5e9">${w}%</i></span></div>
      <span style="font-size:14px">${w>=70?'🌟 Long-lasting memory. This is what spaced repetition does.':e>=60?'⚠️ Fine for the exam, but it fades fast afterwards. That\'s cramming!':'📉 Most of it is forgotten. Add some reviews!'}</span>`; };
  sv.addEventListener('click',e=>{ const r=sv.getBoundingClientRect(); const t=Math.round(((e.clientX-r.left)/r.width*W-PL)/(W-PL-PR)*MAX); if(t<1||t>=EXAM) return; reviews=reviews.includes(t)?reviews.filter(v=>v!==t):[...reviews,t]; draw(); });
  el.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{ reviews=b.dataset.p?b.dataset.p.split(',').map(Number):[]; draw(); });
  draw();
}

/* ---- Pavlov Simulator ---- */
function pavlovLab(el){
  let V=0, hist=[], msg='Press <b>🔔 + 🍖</b> a few times to pair the bell with food, then test the <b>bell alone</b>.';
  el.innerHTML=`<div class="lab"><div>
      <div style="position:relative;height:150px;display:flex;align-items:center;justify-content:center;gap:16px;background:var(--surface2);border-radius:14px" id="stage">
        <span style="font-size:72px" id="dog">🐕</span><span style="font-size:40px;min-width:50px" id="stim"></span></div>
      <div class="row" style="justify-content:center;margin-top:12px"><button class="btn" data-a="bell">🔔 Bell only</button><button class="btn" data-a="food">🍖 Food only</button><button class="btn primary" data-a="pair">🔔 + 🍖 Pair them</button></div>
      <svg viewBox="0 0 400 120" id="ch" style="margin-top:12px"></svg>
      <div class="legend"><span style="--lc:#ec4899">salivation to bell + food</span><span style="--lc:#f59e0b">to food</span><span style="--lc:#7c5cff">to bell alone</span><button class="btn sm" id="rs" style="margin-left:auto">Reset</button></div></div>
    <div><div class="panel" id="pn"></div><div style="font-size:13px;margin-top:10px" class="muted">Bell → salivation association</div><div class="meter"><i id="mv"></i></div></div></div>`;
  const stage=el.querySelector('#stage');
  const drool=n=>{ for(let i=0;i<n;i++) later(i*120,()=>{ const d=document.createElement('span'); d.className='drop'; d.textContent='💧'; d.style.left=(44+Math.random()*12)+'%'; d.style.top='58%'; stage.appendChild(d); setTimeout(()=>d.remove(),1000); }); };
  const draw=()=>{ const role=V<.3?'<b>Neutral stimulus (NS)</b>: it means nothing to the dog yet':V<.6?'becoming a <b>conditioned stimulus</b>…':'<b>Conditioned stimulus (CS)</b>: it now triggers salivation on its own!';
    el.querySelector('#pn').innerHTML=`<h4>The bell is a…</h4>${role}<br><br>${msg}`;
    el.querySelector('#mv').style.cssText=`width:${Math.max(3,V*100)}%;background:#7c5cff`;
    const h=hist.slice(-20), bw=380/20;
    el.querySelector('#ch').innerHTML=`<line x1="10" x2="390" y1="100" y2="100" style="stroke:var(--line)"/>`+h.map((t,i)=>`<rect x="${12+i*bw}" y="${100-t.r*90}" width="${bw-4}" height="${Math.max(1,t.r*90)}" rx="2" style="fill:${t.a==='bell'?'#7c5cff':t.a==='food'?'#f59e0b':'#ec4899'}"/>`).join('')+`<text class="svgm" x="12" y="115">trials →</text>`; };
  el.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{ const a=b.dataset.a; let resp;
    const stim=el.querySelector('#stim');
    if(a==='food'){ resp=1; stim.textContent='🍖'; msg='Food is the <b>unconditioned stimulus (UCS)</b>, and salivating to it is the <b>unconditioned response (UCR)</b>. No learning needed!'; }
    else if(a==='pair'){ resp=1; V+=.22*(1-V); stim.textContent='🔔🍖'; msg=`Pairing ${hist.filter(h=>h.a==='pair').length+1}: the bell (NS) is followed by food (UCS). The association grows stronger with each pairing.`; }
    else { resp=V; stim.textContent='🔔'; const prevBell=hist.length&&hist[hist.length-1].a==='bell';
      msg = V>=.5?`🎉 The dog salivates to the <b>bell alone</b>. That's a <b>conditioned response (CR)</b>! <i>Keep ringing the bell without food and watch what happens…</i>`
        : prevBell&&hist.some(h=>h.a==='pair')?'📉 <b>Extinction:</b> the bell keeps coming without food, so the conditioned response fades.':'The bell alone barely does anything yet. It\'s still mostly a neutral stimulus. Pair it with food more!';
      V*=.78; }
    hist.push({a,r:resp}); drool(Math.round(resp*7));
    later(900,()=>{ stim.textContent=''; }); draw(); });
  el.querySelector('#rs').onclick=()=>{ V=0; hist=[]; msg='Reset! Start pairing again.'; draw(); };
  draw();
}

/* =========================================================
   REGISTRY, PLAY PAGE, TOPIC EMBEDS
   ========================================================= */
const GAMES=[
 {id:'stroop',icon:'🎨',title:'Stroop Challenge',ch:'intro',desc:'Name the ink colour, not the word. Measures your own Stroop effect in milliseconds.',mount:stroopGame,best:()=>{const v=gbest('stroop_last');return v!=null?`Last: ${v} ms`:''},after:'Fun demos'},
 {id:'serial',icon:'📝',title:'Serial Position Experiment',ch:'memory',desc:'Memorise a word list, then recall it, and watch primacy and recency appear in your own data.',mount:serialGame,best:()=>{const g=gbest('sp');return g?`${g.runs} run${g.runs>1?'s':''}`:''},after:'Primacy and recency'},
 {id:'sdt',icon:'📡',title:'Signal Detection',ch:'sensation',desc:'Spot a faint blob in TV static. Get your hits, misses, false alarms and correct rejections.',mount:sdtGame,best:()=>{const v=gbest('sdt');return v!=null?`Best: ${v}%`:''},after:'Signal detection'},
 {id:'sorter',icon:'⚖️',title:'Reinforcement Sorter',ch:'learning',desc:'Positive or negative? Reinforcement or punishment? Sort real-life scenarios into the 2×2 table.',mount:sorterGame,best:()=>{const v=gbest('sorter');return v!=null?`Best: ${v}%`:''},after:'Reinforcement vs. punishment'},
 {id:'label',icon:'🔔',title:'Conditioning Labeler',ch:'learning',desc:'Label the UCS, UCR, CS and CR in classic and everyday conditioning stories.',mount:labelGame,best:()=>{const v=gbest('label');return v!=null?`Best: ${v}%`:''},after:'Little Albert'},
 {id:'match',icon:'🧩',title:'Term Match',ch:null,desc:'Race the clock to match key terms with their definitions. Pick any chapter.',mount:matchGame,best:()=>{const v=gbest('match_all');return v!=null?`Best: ${v}s`:''}},
 {id:'reaction',icon:'⚡',title:'Reaction Time',ch:'biology',desc:'Tap when it turns green. Then see the neuron journey your signal just took.',mount:reactionGame,best:()=>{const v=gbest('rt');return v!=null?`Best: ${v} ms`:''},after:'Neurons: the messengers'}
];
const LABS=[
 {id:'lobes',icon:'🧠',title:'Brain Explorer',ch:'biology',desc:'Tap each lobe and structure to learn its job, then test yourself.',mount:lobesLab,after:'The four lobes'},
 {id:'reflex',icon:'🔥',title:'Reflex Arc',ch:'biology',desc:'Watch a signal race from a hot stove through sensory, inter- and motor neurons.',mount:reflexLab,after:'Neurons: the messengers'},
 {id:'hand',icon:'✋',title:'Flip Your Lid',ch:'biology',desc:"Dan Siegel's hand model: crank up the stress, then breathe your lid closed again.",mount:handLab,after:"Dan Siegel"},
 {id:'corr',icon:'📈',title:'Correlation Explorer',ch:'research',desc:'Drag the correlation strength, then reveal the hidden third variable.',mount:corrLab,after:'Correlation ≠ Causation'},
 {id:'jnd',icon:'🔲',title:'JND Test',ch:'sensation',desc:'Find your own just-noticeable difference in brightness.',mount:jndLab,after:'Thresholds'},
 {id:'rgb',icon:'🌈',title:'Colour Mixer',ch:'sensation',desc:'Mix red, green and blue cone signals to see trichromatic theory in action.',mount:rgbLab,after:'Colour vision'},
 {id:'sleep',icon:'🌙',title:'Night of Sleep',ch:'consciousness',desc:'Scrub through a night of sleep cycles and find the best time to set your alarm.',mount:sleepLab,after:'Stages of sleep'},
 {id:'spaced',icon:'📅',title:'Cramming vs Spacing',ch:'memory',desc:'Add review days and see how much you remember on exam day and a week later.',mount:spacedLab,after:'Ebbinghaus'},
 {id:'pavlov',icon:'🐕',title:'Pavlov Simulator',ch:'learning',desc:'Pair the bell with food, condition the dog, then try extinction.',mount:pavlovLab,after:'Classical conditioning'}
];

function play(sub){
  const item=[...GAMES,...LABS].find(x=>x.id===sub);
  if(item){
    const c=item.ch?byId[item.ch]:null, isLab=LABS.includes(item);
    app.innerHTML=`<div class="row"><a class="btn sm" href="#/play">← All games &amp; labs</a><span class="sp"></span>${c?`<a class="pill" href="#/topics/${c.id}" style="text-decoration:none">${c.icon} ${c.title}</a>`:''}</div>
      <h1 style="margin-top:14px">${item.icon} ${item.title}</h1><p class="muted">${item.desc}</p>
      <div id="gm" ${isLab?'class="card"':''}></div>`;
    item.mount($('#gm')); return;
  }
  const card=(g,lab)=>{ const c=g.ch?byId[g.ch]:null; const b=!lab&&g.best?g.best():'';
    return `<a class="card gcard" style="--c:${c?c.color:'#5b4bdb'}" href="#/play/${g.id}"><div class="row"><span class="ic">${g.icon}</span><span class="sp"></span>${b?`<span class="pill">${b}</span>`:''}</div>
      <h3>${g.title}</h3><div class="muted" style="font-size:14.5px;flex:1">${g.desc}</div><div style="margin-top:10px"><span class="pill">${c?c.icon+' '+c.title:'All chapters'}</span></div></a>`; };
  app.innerHTML=`<h1>Play &amp; Explore</h1><p class="muted">Learning by doing creates <b>deep encoding</b> (remember the Memory chapter?). Each game is a real psychology experiment or a concept check, and they make great personal examples for your essays.</p>
    <h2 style="margin-top:24px">🎮 Mini games</h2><div class="grid g3">${GAMES.map(g=>card(g)).join('')}</div>
    <h2 style="margin-top:32px">🔬 Interactive labs</h2><p class="muted" style="margin-top:-6px">These also appear inside the matching topic pages.</p><div class="grid g3">${LABS.map(g=>card(g,true)).join('')}</div>`;
}

function mountTopicExtras(chId){
  const secs=[...app.querySelectorAll('.sec')];
  const findSec=after=>secs.find(s=>{ const h=s.querySelector('h2'); return h&&h.textContent.toLowerCase().includes(after.toLowerCase()); });
  // games → small call-to-action
  GAMES.filter(g=>g.ch===chId&&g.after).forEach(g=>{ const s=findSec(g.after); if(!s) return;
    s.insertAdjacentHTML('afterend',`<a class="card cta" href="#/play/${g.id}"><span class="ic">${g.icon}</span><span><b>Try it yourself: ${g.title}</b><br><span class="muted" style="font-size:14px">${g.desc}</span></span><span class="sp"></span><span class="btn primary sm">Play →</span></a>`); });
  // labs → embedded widget (inserted after cta so labs come first)
  LABS.filter(l=>l.ch===chId).forEach(l=>{ const s=findSec(l.after); if(!s) return;
    const w=document.createElement('div'); w.className='card widget';
    w.innerHTML=`<span class="wtag">Interactive · ${l.icon} ${l.title}</span><div class="muted" style="font-size:14px;margin-bottom:12px">${l.desc}</div><div class="wb"></div>`;
    s.after(w); l.mount(w.querySelector('.wb')); });
}
