// Puts everything into one index.html: styles, fonts, lessons, questions, drawings.
const fs=require('fs'),path=require('path'),katex=require('katex'),{marked}=require('marked');
const READ=require('./src/reads.js'),WORDS=require('./src/words.js');
const KN={book:'Book',article:'Article',play:'Interactive',docs:'Python'};
// name, what it is about, a question you can answer after it
const parts=[['Ground floor: the maths under everything','Ten short lessons. Nothing here assumes you remember school maths.','A 90% accurate test says you have a rare illness. Why are you probably healthy?'],
['Line 1: looking at data','What a dataset is, how to say "similar", and how to see many dimensions at once.','You have 50 columns. How do you draw them on one sheet of paper?'],
['Line 2: predicting','Learn from examples with answers: numbers, or classes.','What will this house cost? Is this mail spam?'],
['Line 3: can I trust it?','Any model can look good. These stops tell you which ones are.','Your model is 99% right. Why can it still be useless?'],
['Line 4: stronger models','Many weak models together, and networks that bend.','How can a hundred bad guessers make one good one?'],
['Line 5: no answers given','Find groups, dense areas and short descriptions in data without labels.','Nobody told you the groups. How do you find them, and how many are there?']];
const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
let errs=0;
function md(s,inline){const keep=[];const put=h=>{keep.push(h);return`\u0001${keep.length-1}\u0002`};
 s=s.replace(/^@fig (.+)$/gm,(_,j)=>{try{JSON.parse(j)}catch(e){errs++;console.error('BAD FIG',j)}return'\n'+put(`<div class="fig" data-w="fig" data-o="${esc(j)}"></div>`)+'\n'});
 s=s.replace(/^@w (\S+)$/gm,(_,w)=>'\n'+put(`<div class="wid" data-w="${w}"></div>`)+'\n');
 s=s.replace(/^@try (.+)$/gm,(_,t)=>'\n'+put(`<div class="try"><b>Try:</b> ${md(t,1)}</div>`)+'\n');
 const k=(t,d)=>{try{return put(katex.renderToString(t,{displayMode:d,throwOnError:true,strict:false,output:'html'}))}catch(e){errs++;console.error('KATEX',e.message,t);return t}};
 s=s.replace(/\$\$([\s\S]+?)\$\$/g,(_,t)=>k(t,true)).replace(/\$([^$\n]+?)\$/g,(_,t)=>k(t,false));
 let h=inline?marked.parseInline(s):marked.parse(s);
 h=h.replace(/<table>/g,'<div class="tw"><table>').replace(/<\/table>/g,'</table></div>').replace(/<a href="http/g,'<a target="_blank" rel="noopener" href="http');
 h=h.replace(/\u0001(\d+)\u0002/g,(_,i)=>keep[i]);return h.replace(/<p>(<div[\s\S]*?<\/div>)<\/p>/g,'$1')}
const dir=path.join(__dirname,'src/lessons');let L=[],boss=[];
for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.js')).sort()){const m=require(path.join(dir,f));if(m.boss)boss=m.boss;else L.push(...m)}
const Q={},T=[];
const addQ=(id,q)=>{if(!q.o||q.o.length<3||q.o.some(o=>o.length!==2)){errs++;console.error('BAD Q',id)}Q[id]={k:q.k||'b',q:md(q.q),o:q.o.map(o=>[md(o[0],!/@fig/.test(o[0])),md(o[1],1)])};return id};
const btn=(s,l)=>`<button class="btn" data-donebtn="${s}" data-label="${l}">${l}</button>`;
const byId=Object.fromEntries(L.map(l=>[l.id,l]));
const NAV=['watch','learn','worked','explain','quiz'];
const pl=(n,a,b)=>n+' '+(n===1?a:b||a+'s');
const intro=l=>{const d=(l.learn.match(/^@w /gm)||[]).length,t={watch:['Watch',pl(l.watch.length,'video')],learn:['Learn','text'+(d?` and ${pl(d,'drawing')} to move`:'')],worked:['By hand',pl(l.worked.length,'example')],explain:['Explain',pl(l.explain.length,'question')],quiz:['Test',pl(l.quiz.length,'question')]};return`<h2 class="q1">What is in this stop</h2><ol class="plan">${NAV.map(k=>`<li><a href="#" data-go="${k}"><b>${t[k][0]}</b><span>${t[k][1]}</span></a></li>`).join('')}</ol>`};
const words=l=>`<h2 class="q1">Words you will meet</h2><dl class="words">${WORDS[l.id].map(w=>`<div><dt>${w[0]}</dt><dd>${w[1]}</dd></div>`).join('')}</dl>`;
const reads=l=>`<ul class="reads">${READ[l.id].map(r=>`<li><a target="_blank" rel="noopener" href="${r[0]}">${r[1]}</a> <span class="tag">${KN[r[4]]}</span><br><span class="mute small">${r[2]}. ${r[3][0].toUpperCase()+r[3].slice(1)}.</span></li>`).join('')}</ul>`;
const lessons=L.map(l=>{
 if(!READ[l.id]||!WORDS[l.id]){errs++;console.error('MISSING read or words',l.id)}
 let h=`<p class="meta">${parts[l.part][0]} · about ${l.min} minutes plus videos</p><h1>${l.title}</h1><p class="lead">${/[.?!]$/.test(l.tag)?l.tag:l.tag+'.'}</p><h2 class="q1">Why this matters</h2><div>${md(l.why)}</div>${intro(l)}<div class="can"><p>After this stop you can</p>${md(l.can.map(c=>'- '+c).join('\n'))}</div>`;
 h+=words(l);
 if(l.need)h+=`<p class="small mute">Builds on: ${l.need.map(i=>{if(!byId[i]){errs++;console.error('need',l.id,i);return''}return`<a href="#/l/${i}">${byId[i].title}</a>`}).join(', ')}</p>`;
 h+=`<section class="sec" id="s-watch"><h2>Watch first</h2>${l.watch.map(v=>`<div class="vid" data-v="${v.v}" data-t="${esc(v.t)}"><button class="fr" aria-label="Play ${esc(v.t)}"><img loading="lazy" alt="" src="https://i.ytimg.com/vi/${v.v}/hqdefault.jpg"><span class="pl"></span><span class="off"></span></button><p><b>${v.t}</b> · ${v.by}${v.opt?' · extra, if you want more':''} · <a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${v.v}">open in YouTube</a></p><p class="small">${md('**Look for:** '+v.look,1)}</p></div>`).join('')}${btn('watch','I watched it')}</section>`;
 h+=`<section class="sec" id="s-learn"><h2>Learn it</h2>${md(l.learn)}<h3>Read more, all free online</h3>${reads(l)}${btn('learn','I read this')}</section>`;
 h+=`<section class="sec" id="s-worked"><h2>By hand, step by step</h2><p class="mute">Take paper. Try each step before you open it.</p>${l.worked.map(w=>`<div class="work">${md(w.q)}${w.s.map(s=>`<div class="st" hidden>${md(s)}</div>`).join('')}<button class="btn ghost">Show step 1 of ${w.s.length}</button></div>`).join('')}${l.py?`<details><summary>See it in Python</summary><pre><code>${esc(l.py.trim())}</code></pre></details>`:''}${btn('worked','I did these on paper')}</section>`;
 h+=`<section class="sec" id="s-explain"><h2>Explain it back</h2><p class="mute">Write or say it in your own words first, as if to a friend. If you get stuck, that is the part to read again.</p>${l.explain.map(e=>`<div class="eb">${md('**'+e[0]+'**')}<textarea aria-label="Your explanation" placeholder="Your words"></textarea><button class="btn ghost">Compare with my explanation</button><div class="ans" hidden>${md(e[1])}</div></div>`).join('')}${btn('explain','I can explain it')}</section>`;
 h+=`<section class="sec" id="s-quiz"><h2>Test yourself</h2><p class="mute">New situations on purpose. Reason from the idea. Every option tells you why.</p><div id="quiz-here"></div></section>`;
 h+=`<section class="sec"><h2>Take with you</h2>${md(l.sum.map(s=>'- '+s).join('\n'))}</section>`;
 T.push(`<template id="T-${l.id}">${h}</template>`);
 return{id:l.id,part:l.part,title:l.title,tag:l.tag,min:l.min,q:l.quiz.map((q,i)=>addQ(`${l.id}-${i+1}`,q)),cards:l.cards.map(c=>c.map(x=>md(x,1))),sum:l.sum.map(s=>md(s,1)),w:(l.learn.match(/^@w (\S+)$/gm)||[]).map(x=>x.slice(3)),watch:l.watch.map(v=>[v.v,v.t,v.by]),read:READ[l.id],words:WORDS[l.id]}});
const DATA={parts,lessons,q:Q,boss:boss.map((q,i)=>addQ('boss-'+(i+1),q))};
let kc=fs.readFileSync(require.resolve('katex/dist/katex.min.css'),'utf8');const fd=path.join(path.dirname(require.resolve('katex/dist/katex.min.css')),'fonts');
kc=kc.replace(/@font-face\{[^}]*\}/g,b=>{const m=b.match(/fonts\/(KaTeX_[\w-]+)\.woff2/);if(!/KaTeX_(Main-Regular|Main-Bold|Main-Italic|Math-Italic|AMS-Regular|Caligraphic-Regular|Size\d-Regular)$/.test(m[1]))return'';return b.replace(/src:[^;}]*/,`src:url(data:font/woff2;base64,${fs.readFileSync(path.join(fd,m[1]+'.woff2')).toString('base64')}) format("woff2")`)});
const rd=f=>fs.readFileSync(path.join(__dirname,'src',f),'utf8');
const ic=(d)=>`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const js=s=>s.replace(/<\/script/g,'<\\/script').replace(/<!--/g,'<\\!--');
const html=`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>ML, from 0 to boss</title><meta name="description" content="A free course in machine learning from zero: 31 lessons with videos, drawings you can move, examples by hand and questions that make you think. No account, works offline."><meta name="author" content="Md Jahidul Islam"><meta property="og:type" content="website"><meta property="og:title" content="ML, from 0 to boss"><meta property="og:description" content="Free machine learning lessons from zero, with drawings you can move and questions that make you think."><meta property="og:url" content="https://jahidul68.github.io/mltopics/"><meta property="og:image" content="https://jahidul68.github.io/mltopics/icon.png"><meta name="theme-color" content="#1769c4"><link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icon.svg"><link rel="apple-touch-icon" href="icon.png"><style>${kc}</style><style>${rd('style.css')}</style></head>
<body><main></main><nav class="tabs" aria-label="Main"><a href="#/">${ic('<circle cx="6" cy="5" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.5 5H15a3.5 3.5 0 010 7H9a3.5 3.5 0 000 7h6.5"/>')}Map</a><a href="#/cards">${ic('<rect x="3" y="7" width="13" height="13" rx="2"/><path d="M8 3.5h11a2 2 0 012 2V16"/>')}Cards</a><a href="#/mix">${ic('<path d="M4 7h3c5 0 5 10 10 10h3M4 17h3c2 0 3-1.500 4-3M14 9c1-1.300 2-2 3-2h3M18 4l3 3-3 3M18 14l3 3-3 3"/>')}Mixed</a><a href="#/you">${ic('<path d="M5 20V11M12 20V4M19 20v-6"/>')}You</a><a href="#/more">${ic('<circle cx="6" cy="6" r="2.2"/><circle cx="18" cy="6" r="2.2"/><circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="18" r="2.2"/>')}More</a></nav>
${T.join('\n')}
<script>const DATA=${js(JSON.stringify(DATA))};
${js(rd('widgets.js').replace(/^/,'/*w*/'))}
${js(rd('app.js'))}</script></body></html>`;
fs.writeFileSync(path.join(__dirname,'index.html'),html);
const v=require('crypto').createHash('sha1').update(html).digest('hex').slice(0,10);
fs.writeFileSync(path.join(__dirname,'sw.js'),`// Keeps the site usable without internet.
const C='ml0-${v}',F=['./','index.html','manifest.webmanifest','icon.svg','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ml0-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 // Saved copy first, so it opens at once in a tunnel. A new version replaces it in the background.
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)).catch(()=>caches.match('index.html')))});
`);
console.log(`${L.length} lessons, ${Object.keys(Q).length} questions, ${(html.length/1e6).toFixed(2)} MB, ${errs} errors`);process.exit(errs?1:0);
