/* ML 0 to boss: router, progress, quiz. All data lives in this browser. */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const el=(t,a={},...k)=>{const e=document.createElement(t);for(const i in a){if(i==='html')e.innerHTML=a[i];else if(i.startsWith('on'))e[i]=a[i];else if(a[i]!=null&&a[i]!==false)e.setAttribute(i,a[i]===true?'':a[i])}k.flat().forEach(c=>c!=null&&e.append(c));return e};
const KEY='ml0boss.v1',SECS=['watch','learn','worked','explain','quiz'];
let mem={};const store={get(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return mem}},set(v){mem=v;try{localStorage.setItem(KEY,JSON.stringify(v))}catch(e){}}};
let S=Object.assign({sec:{},q:{},notes:{},set:{},boss:[]},store.get());
const save=()=>{S.t=Date.now();store.set(S)};
const L=DATA.lessons,byId=Object.fromEntries(L.map(l=>[l.id,l]));
const secs=l=>SECS.filter(s=>s!=='watch'||l.watch);
const isDone=l=>secs(l).every(s=>(S.sec[l.id]||{})[s]);
const pct=()=>{let a=0,b=0;L.forEach(l=>secs(l).forEach(s=>{b++;if((S.sec[l.id]||{})[s])a++}));return Math.round(100*a/b)};
const mark=(id,s,v=true)=>{(S.sec[id]=S.sec[id]||{})[s]=v?1:0;save();pips()};
const tpl=id=>$('#'+id).innerHTML;
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const qAll=()=>Object.keys(DATA.q);
function theme(){const r=document.documentElement;if(S.set.theme)r.dataset.theme=S.set.theme;else delete r.dataset.theme;r.style.setProperty('--zoom',S.set.zoom||1)}
let curLesson=null;
function pips(){if(!curLesson)return;const l=curLesson;$$('.pips a').forEach(a=>a.classList.toggle('on',!!(S.sec[l.id]||{})[a.dataset.s]));$$('[data-donebtn]').forEach(b=>{const on=!!(S.sec[l.id]||{})[b.dataset.donebtn];b.textContent=on?'Done. Undo?':b.dataset.label;b.classList.toggle('ghost',on)})}
/* ---------- pages ---------- */
function home(m){
 const p=pct(),nx=L.find(l=>!isDone(l)),n=L.filter(isDone).length;
 m.append(el('div',{class:'hero'},el('h1',{},'ML, from 0 to boss'),el('p',{class:'mute'},p?`${n} of ${L.length} stops done. Your progress is saved on this device.`:'One line, 31 stops. Start at the bottom of maths and ride until you can reason through a question you have never seen.'),el('div',{class:'bar',role:'progressbar','aria-valuenow':p,'aria-valuemin':0,'aria-valuemax':100,'aria-label':'Total progress'},el('i',{style:`width:${p}%`})),el('div',{class:'small mute'},p+'% of the whole route')));
 if(nx){const b=el('div',{class:'next',style:`--line:var(--l${nx.part})`},el('div',{class:'mute small'},p?'Your next stop':'First stop'),el('h2',{},nx.title),el('a',{class:'btn',href:'#/l/'+nx.id},p?'Continue':'Start here'));m.append(b)}
 else m.append(el('div',{class:'next',style:'--line:var(--l6)'},el('h2',{},'You finished every stop.'),el('a',{class:'btn',href:'#/boss'},'Take the boss round')));
 DATA.parts.forEach((pt,i)=>{const s=el('section',{class:'part',style:`--line:var(--l${i})`},el('h2',{},pt[0]),el('p',{},pt[1]));const u=el('ol',{class:'stops'});
  L.filter(l=>l.part===i).forEach(l=>{const c=secs(l).filter(x=>(S.sec[l.id]||{})[x]).length,t=secs(l).length;
   u.append(el('li',{class:(isDone(l)?'done ':'')+(l===nx?'here':'')},el('a',{href:'#/l/'+l.id},el('span',{class:'stop'},el('b')),el('span',{},el('strong',{},l.title),el('span',{class:'s'},l.tag)),el('span',{class:'q'},isDone(l)?'done':c?`${c}/${t}`:l.min+' min'))))});
  s.append(u);m.append(s)});
 m.append(el('section',{class:'part',style:'--line:var(--l6)'},el('h2',{},'Last stop: the boss'),el('p',{},'27 mixed questions, like a real paper. No topic names shown. Come here when most of the line is done.'),el('a',{class:'btn',href:'#/boss'},'Open the boss round')));
}
function lesson(m,id){const l=byId[id];if(!l)return home(m);curLesson=l;const i=L.indexOf(l);
 m.append(el('div',{class:'top',style:`--line:var(--l${l.part})`},el('a',{href:'#/','aria-label':'Back to the map'},'‹ Map'),el('div',{class:'pips'},secs(l).map(s=>el('a',{href:'#',title:s,'aria-label':'Go to '+s,'data-s':s,onclick(e){e.preventDefault();$('#s-'+s).scrollIntoView({behavior:'smooth'})}},el('i'))))));
 const a=el('article',{class:'lesson prose',style:`--line:var(--l${l.part})`,html:tpl('T-'+id)});m.append(a);
 $$('[data-donebtn]',a).forEach(b=>b.onclick=()=>{const s=b.dataset.donebtn;mark(l.id,s,!(S.sec[l.id]||{})[s])});
 wire(a,l);
 const qs=$('#quiz-here',a);let left=l.q.filter(q=>!S.q[q]).length;
 l.q.forEach(q=>qs.append(quiz(q,()=>{if(l.q.every(x=>S.q[x])){mark(l.id,'quiz');tally()}})));
 const tl=el('p',{class:'verdict'});qs.append(tl);
 const again=el('button',{class:'btn ghost',onclick(){l.q.forEach(x=>delete S.q[x]);mark(l.id,'quiz',false);route()}},'Clear my answers and retry');qs.append(again);
 function tally(){const d=l.q.filter(x=>S.q[x]);if(d.length<l.q.length){tl.textContent=d.length?`${d.length} of ${l.q.length} answered.`:'';again.hidden=!d.length;return}again.hidden=false;const r=d.filter(x=>S.q[x].ok).length;tl.textContent=`${r} of ${l.q.length} right. `+(r/l.q.length>=.8?'This topic is yours.':'Read the reasons on the red ones, then retry tomorrow.')}
 tally();
 const nx=L[i+1];m.append(el('div',{class:'row',style:`--line:var(--l${nx?nx.part:6})`},i?el('a',{class:'btn ghost',href:'#/l/'+L[i-1].id},'Previous stop'):null,el('a',{class:'btn',href:nx?'#/l/'+nx.id:'#/boss'},nx?'Next: '+nx.title:'To the boss round')));pips()}
function wire(a,l){
 $$('[data-w]',a).forEach(w=>{try{W[w.dataset.w](w,w.dataset.o||'')}catch(e){console.error(w.dataset.w,e);w.textContent='This drawing could not load.'}});
 $$('.vid',a).forEach(v=>{const b=$('.fr',v),im=$('img',v);if(im){im.onerror=()=>{im.remove();const f=$('.off',v);if(f)f.textContent='No internet right now. The text below works without the video.'}}
  b.onclick=()=>{const f=el('div',{class:'fr'},el('iframe',{src:`https://www.youtube-nocookie.com/embed/${v.dataset.v}?autoplay=1&rel=0`,allow:'autoplay; encrypted-media; picture-in-picture; fullscreen',allowfullscreen:true,referrerpolicy:'strict-origin-when-cross-origin',title:v.dataset.t}));b.replaceWith(f)}});
 $$('.work',a).forEach(w=>{const st=$$('.st',w),b=$('button',w);let n=0;b.onclick=()=>{if(n<st.length)st[n++].hidden=false;b.textContent=n<st.length?`Show step ${n+1} of ${st.length}`:'All steps shown';b.disabled=n>=st.length}});
 $$('.eb',a).forEach((e,i)=>{const t=$('textarea',e),k=l.id+i;t.value=S.notes[k]||'';t.oninput=()=>{S.notes[k]=t.value;save()};$('button',e).onclick=()=>{const x=$('.ans',e);x.hidden=!x.hidden;$('button',e).textContent=x.hidden?'Compare with my explanation':'Hide explanation'}})}
const KIND={b:'Check',t:'Theory: which statement holds?',x:'Twisted: the question is turned around'};
function quiz(id,cb,exam){const q=DATA.q[id],box=el('div',{class:'qz prose'}),prev=!exam&&S.q[id];
 if(!exam)box.append(el('div',{class:'kind'},KIND[q.k]));box.append(el('div',{html:q.q}));
 const ord=prev&&prev.ord?prev.ord:shuffle(q.o.map((_,i)=>i)),bs=ord.map(i=>el('button',{class:'op',html:q.o[i][0]}));bs.forEach(b=>box.append(b));wireFig(box);const v=el('p',{class:'verdict','aria-live':'polite'});box.append(v);
 const show=pick=>{bs.forEach((b,k)=>{const i=ord[k];b.disabled=true;b.classList.add(i===0?'ok':i===pick?'no':'dim');b.append(el('span',{class:'r',html:(i===0?'<b>Right.</b> ':'<b>Not this.</b> ')+q.o[i][1]}))});v.textContent=pick===0?'Correct.':pick<0?'You left this one.':'Not yet. The green one is right; read why yours fails.';v.classList.add(pick===0?'g':'b')};
 if(prev)show(prev.p);else bs.forEach((b,k)=>b.onclick=()=>{const i=ord[k];if(exam){bs.forEach(x=>x.style.outline='');if(exam.a[id]===i){delete exam.a[id];b.removeAttribute('aria-pressed')}else{exam.a[id]=i;bs.forEach(x=>x.removeAttribute('aria-pressed'));b.setAttribute('aria-pressed','true');b.style.outline='3px solid var(--c1)'}cb&&cb();return}
  S.q[id]={p:i,ok:i===0?1:0,ord,t:Date.now()};if(i===0){if(S.wrong)delete S.wrong[id]}else(S.wrong=S.wrong||{})[id]=1;save();show(i);cb&&cb(i===0)});
 box.reveal=show;return box}
function wireFig(b){$$('[data-w]',b).forEach(w=>W[w.dataset.w](w,w.dataset.o||''))}
function mix(m){m.append(el('h1',{},'Mixed practice'),el('p',{class:'mute'},'Six questions from stops you have opened. Questions you got wrong come back first. This is what stops topics from fading.'));
 const box=el('div',{style:'--line:var(--c1)'});m.append(box);
 const seen=L.filter(l=>Object.values(S.sec[l.id]||{}).some(Boolean)).flatMap(l=>l.q),pool=seen.length?seen:byId.b1.q.concat(byId.b2.q),w=shuffle(Object.keys(S.wrong||{}).filter(x=>DATA.q[x])).slice(0,4);
 const pick=[...w,...shuffle(pool.filter(x=>!w.includes(x)))].slice(0,6);let n=0,r=0;
 if(!seen.length)box.append(el('p',{},'You have not opened any stop yet, so these come from the first two.'));
 pick.forEach(id=>{const keep=S.q[id];delete S.q[id];const c=quiz(id,ok=>{n++;r+=ok?1:0;if(n===pick.length)box.append(el('p',{class:'verdict'},`${r} of ${pick.length} right.`),el('button',{class:'btn',onclick:route},'Six more'))});if(keep)S.q[id]=keep;box.append(c)})}
function cards(m){const all=L.flatMap(l=>l.cards.map(c=>[l,c])),opened=all.filter(([l])=>S.sec[l.id]);let set=S.set.cp??'';
 m.append(el('h1',{},'Bus cards'),el('p',{class:'mute'},'Say the answer in your head, then tap. No internet or sound needed.'));
 const sel=el('select',{class:'btn ghost',style:'width:100%','aria-label':'Choose cards'},el('option',{value:''},'Stops I have opened'),el('option',{value:'all'},'Everything'),DATA.parts.map((p,i)=>el('option',{value:'p'+i},p[0])));sel.value=set;
 const h=el('div');m.append(sel,h);sel.onchange=()=>{S.set.cp=sel.value;save();go()};
 function go(){const v=sel.value;let d=shuffle(v==='all'?all:v?all.filter(([l])=>l.part==v[1]):opened.length?opened:all.filter(([l])=>l.part===0)),i=0;
  const draw=()=>{h.innerHTML='';if(i>=d.length){h.append(el('p',{class:'verdict g'},'That is the whole pile.'),el('button',{class:'btn',onclick:go},'Shuffle again'));return}const[l,c]=d[i];let f=0;const b=el('button',{class:'card',html:`<div class="small mute">${l.title}</div><div>${c[0]}</div>`});b.onclick=()=>{f=!f;b.innerHTML=`<div class="small mute">${l.title}</div><div>${c[f?1:0]}</div>`};
   h.append(el('p',{class:'small mute'},`Card ${i+1} of ${d.length}`),el('div',{style:`--line:var(--l${l.part})`},b,el('div',{class:'row'},el('button',{class:'btn ghost',onclick(){d.push(d[i]);i++;draw()}},'Show me again later'),el('button',{class:'btn',onclick(){i++;draw()}},'I knew it'))))};draw()}go()}
function boss(m){m.append(el('h1',{},'The boss round'),el('p',{},'27 questions from the whole line, topics hidden. A right answer gives 3 points, a wrong one takes 1, and leaving it empty gives 0. Tap an answer again to clear it. Use paper, no calculator.'));
 const box=el('div',{style:'--line:var(--l6)'});m.append(box);
 if(S.boss.length)box.append(el('p',{class:'mute'},'Your rounds so far: '+S.boss.slice(-6).map(b=>`${b.p} of 81`).join(', ')+'.'));
 box.append(el('button',{class:'btn',onclick(){box.innerHTML='';const ex={a:{}},t0=Date.now();
  const bo=shuffle(DATA.boss),per=shuffle(L.filter(l=>l.part>0)).map(l=>shuffle(l.q.filter(x=>DATA.q[x].k!=='b'))[0]).filter(Boolean);const pick=shuffle([...bo.slice(0,9),...per.slice(0,18)]);
  const bar=el('div',{class:'top',style:'margin:0 -16px'},''),upd=()=>bar.textContent=`${Object.keys(ex.a).length} of ${pick.length} answered`;upd();box.append(bar);
  const qs=pick.map((id,i)=>{const c=quiz(id,upd,ex);c.prepend(el('div',{class:'kind'},'Question '+(i+1)));box.append(c);return[id,c]});
  const b=el('button',{class:'btn',onclick(){b.remove();bar.remove();let r=0,w=0;qs.forEach(([id,c])=>{const p=ex.a[id];if(p===0)r++;else if(p!=null){w++;(S.wrong=S.wrong||{})[id]=1}c.reveal(p??-1)});const p=3*r-w;S.boss.push({p,t:Date.now()});save();
   box.prepend(el('div',{class:'box'},el('h2',{},`${p} of ${3*pick.length} points`),el('p',{},`${r} right, ${w} wrong, ${pick.length-r-w} left empty, ${Math.round((Date.now()-t0)/60000)} minutes. The reasons are under every question. Wrong ones will come back in Mixed practice.`)));scrollTo(0,0)}},'Hand in');box.append(b)}},'Start the round'))}
function pack(){return btoa(unescape(encodeURIComponent(JSON.stringify(S))))}
function you(m){m.append(el('h1',{},'Your progress'));
 const g=el('div',{class:'box'},el('h2',{},'How each part is going'));DATA.parts.forEach((p,i)=>{const ls=L.filter(l=>l.part===i),q=ls.flatMap(l=>l.q).filter(x=>S.q[x]),r=q.filter(x=>S.q[x].ok).length,d=ls.filter(isDone).length;g.append(el('p',{style:'margin:.8em 0 .2em'},el('b',{},p[0]),el('span',{class:'mute small'},`  ${d} of ${ls.length} stops`+(q.length?`, ${r} of ${q.length} answers right`:''))),el('div',{class:'bar',style:'margin:4px 0'},el('i',{style:`width:${100*d/ls.length}%;background:var(--l${i})`})))});m.append(g);
 const ta=el('textarea',{'aria-label':'Progress code'}),msg=el('p',{class:'verdict','aria-live':'polite'});
 m.append(el('div',{class:'box',style:'--line:var(--c1)'},el('h2',{},'Move progress between phone and computer'),el('p',{class:'small'},'Progress lives only in this browser. Copy the code here, send it to yourself, then paste it on the other device and press Load. Copy one now and then as a backup too.'),ta,el('div',{class:'row'},el('button',{class:'btn',async onclick(){ta.value=pack();ta.select();try{await navigator.clipboard.writeText(ta.value);msg.textContent='Copied.'}catch(e){msg.textContent='Select the code above and copy it.'}}},'Copy my code'),el('button',{class:'btn ghost',onclick(){try{const o=JSON.parse(decodeURIComponent(escape(atob(ta.value.trim()))));if(!o||typeof o.sec!=='object'||typeof o.q!=='object')throw 0;if(!confirm('Replace the progress on this device with the pasted one?'))return;S=Object.assign({sec:{},q:{},notes:{},set:{},boss:[]},o);save();theme();route()}catch(e){msg.textContent='That code is not complete. Copy all of it and try again.'}}},'Load pasted code')),msg));
 const seg=(lab,opts,cur,f)=>el('div',{class:'segs',style:'margin:10px 0'},el('span',{style:'min-width:90px'},lab),opts.map(([t,v])=>el('button',{'aria-pressed':String(cur===v),onclick(){f(v);save();theme();route()}},t)));
 m.append(el('div',{class:'box',style:'--line:var(--c1)'},el('h2',{},'Reading'),seg('Colours',[['Auto',undefined],['Light','light'],['Dark','dark']],S.set.theme,v=>S.set.theme=v),seg('Text size',[['Small',.92],['Normal',undefined],['Large',1.15]],S.set.zoom,v=>S.set.zoom=v)));
 m.append(el('div',{class:'box'},el('h2',{},'Use it like an app, also offline'),el('p',{},'Open the site once with internet. After that the text, drawings, cards and questions open without it. Videos always need internet.'),el('p',{},'iPhone: Share, then Add to Home Screen. Android: menu, then Add to Home screen.')));
 m.append(el('button',{class:'btn ghost',onclick(){if(confirm('Delete all progress on this device? This cannot be undone.')){S={sec:{},q:{},notes:{},set:{},boss:[]};save();route()}}},'Delete all progress'))}
function route(){curLesson=null;const h=location.hash.slice(2).split('/'),m=$('main');m.innerHTML='';const P={'':home,l:lesson,mix,cards,boss,you};(P[h[0]]||home)(m,h[1]);$$('nav.tabs a').forEach(a=>{const on=a.getAttribute('href')==='#/'+(h[0]==='l'||h[0]==='boss'?'':h[0]);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});scrollTo(0,0)}
theme();addEventListener('hashchange',route);route();
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
