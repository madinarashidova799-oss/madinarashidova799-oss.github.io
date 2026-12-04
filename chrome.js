/* portfolio v2 · shared chrome: top bar, language toggle, guide: cat stickers */
const ICON={
 tg:'<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 4.6 2.9 11.7c-1.3.5-1.2 1.2-.2 1.5l4.7 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.4l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.5c.3-1.3-.5-1.9-1.4-1.6zM9.6 14.4l8.2-7.5c.4-.3-.1-.5-.6-.2l-9.9 6.3"/></svg>',
 mail:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/></svg>',
 cv:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11m0 0-4-4m4 4 4-4M5 19h14"/></svg>'
};
const T={ru:{cases:'Кейсы',about:'Обо мне',cv:'CV',mail:'Почта',tg:'Telegram'},en:{cases:'Work',about:'About',cv:'CV',mail:'Email',tg:'Telegram'}};
function lang(){try{return localStorage.getItem('lang')||'ru'}catch(e){return 'ru'}}
function setLang(l){try{localStorage.setItem('lang',l)}catch(e){}applyLang()}
function applyLang(){const l=lang();document.documentElement.lang=l;
 document.querySelectorAll('a[href$="cv.pdf"],a[href$="cv-en.pdf"]').forEach(e=>{e.href=e.getAttribute('href').replace(/cv(-en)?\.pdf$/,l==='en'?'cv-en.pdf':'cv.pdf')});
 document.querySelectorAll('[data-en]').forEach(e=>{if(!e.dataset.ru)e.dataset.ru=e.innerHTML;e.innerHTML=l==='en'?e.dataset.en:e.dataset.ru;});
 document.querySelectorAll('[data-en-src]').forEach(e=>{if(!e.dataset.ruSrc)e.dataset.ruSrc=e.getAttribute('src');const n=l==='en'?e.dataset.enSrc:e.dataset.ruSrc;if(e.getAttribute('src')!==n){e.setAttribute('src',n);if(e.tagName==='VIDEO'){e.load();e.play&&e.play().catch(()=>{})}}});
 document.querySelectorAll('[data-en-poster]').forEach(e=>{if(!e.dataset.ruPoster)e.dataset.ruPoster=e.getAttribute('poster');e.setAttribute('poster',l==='en'?e.dataset.enPoster:e.dataset.ruPoster)});
 document.querySelectorAll('[data-en-aria]').forEach(e=>{if(!e.dataset.ruAria)e.dataset.ruAria=e.getAttribute('aria-label');e.setAttribute('aria-label',l==='en'?e.dataset.enAria:e.dataset.ruAria)});
 document.querySelectorAll('[data-en-title]').forEach(e=>{if(!e.dataset.ruTitle)e.dataset.ruTitle=e.getAttribute('title');e.setAttribute('title',l==='en'?e.dataset.enTitle:e.dataset.ruTitle)});
 document.querySelectorAll('[data-en-alt]').forEach(e=>{if(!e.dataset.ruAlt)e.dataset.ruAlt=e.getAttribute('alt');e.setAttribute('alt',l==='en'?e.dataset.enAlt:e.dataset.ruAlt)});
 document.dispatchEvent(new CustomEvent('langchange',{detail:l}));
 document.querySelectorAll('.lang button').forEach(b=>b.classList.toggle('on',b.dataset.l===l));
 document.querySelectorAll('[data-t]').forEach(e=>e.textContent=T[l][e.dataset.t]);}
/* base: path prefix to the portfolio-v2 folder, '' on its own pages, '../../' from a case page */
function bar(active,extra='',base=''){
 const root=base?'../../':'';/* repo root, for cv.pdf */
 return `<header class="bar" id="bar"><div class="in">
  <a class="me" href="${base}index.html"><span class="nm" data-en="Madina Rashidova">Мадина Рашидова</span></a>
  <nav class="seg"><a href="${base}index.html#cases" class="${active==='cases'?'on':''}" data-t="cases">Кейсы</a><a href="${base}about.html" class="${active==='about'?'on':''}" data-t="about">Обо мне</a></nav>
  <span class="sp"></span>
  <div class="act">
   <div class="lang" role="group" aria-label="Язык" data-en-aria="Language"><button data-l="ru" onclick="setLang('ru')">RU</button><button data-l="en" onclick="setLang('en')">EN</button></div>
   <a class="ib cvb" href="${root}cv.pdf" download aria-label="Скачать CV" data-en-aria="Download CV">${ICON.cv}<span class="t" data-t="cv">CV</span></a>
   <a class="ib" href="mailto:madinarashidova799@gmail.com" aria-label="Почта" data-en-aria="Email">${ICON.mail}<span class="t" data-t="mail">Почта</span></a>
   <a class="ib pri" id="tgbtn" href="https://t.me/Madina_Rashidova" target="_blank" rel="noopener" aria-label="Telegram">${ICON.tg}<span class="t" data-t="tg">Telegram</span></a>
  </div></div>${extra}</header>`;}
addEventListener('scroll',()=>{const b=document.getElementById('bar');b&&b.classList.toggle('sc',scrollY>4)},{passive:true});

/* guide: one character, shows a line, hides itself, never twice for the same key */
const Guide={el:null,timer:0,seen:new Set(),
 mount(){const g=document.createElement('div');g.className='guide';g.setAttribute('aria-live','polite');
  g.innerHTML='<div class="bub"><button class="x" aria-label="'+(lang()==='en'?'Close':'Закрыть')+'">×</button><span class="tx"></span></div><img alt="">';document.body.appendChild(g);this.el=g;
  g.querySelector('.x').onclick=()=>this.hide(true);},
 say(key,pose,html,ms=7000){if(this.muted||this.seen.has(key)||this.seen.size>=2)return;this.seen.add(key);const g=this.el;
  g.classList.remove('on');clearTimeout(this.timer);
  setTimeout(()=>{g.querySelector('img').src=(window.CAT_BASE||'assets/cats/')+'cat-'+pose+'.webp';g.querySelector('.tx').innerHTML=html;
   requestAnimationFrame(()=>g.classList.add('on'));this.timer=setTimeout(()=>this.hide(),ms);},350);},
 hide(mute){this.el.classList.remove('on');if(mute)this.muted=true;}};

/* short friendly lines a cat can say anywhere */
const TG='https://t.me/Madina_Rashidova';
const TALK=[
 ['Есть вопрос по этому кейсу? <a href="'+TG+'" target="_blank" rel="noopener">Напишите мне</a>, расскажу подробнее.','Questions about this case? <a href="'+TG+'" target="_blank" rel="noopener">Message me</a>, I’ll tell you more.'],
 ['Хотите разобрать кейс на созвоне? <a href="'+TG+'" target="_blank" rel="noopener">Напишите мне</a>.','Want to walk through this case on a call? <a href="'+TG+'" target="_blank" rel="noopener">Message me</a>.'],
 ['Ищете продуктового дизайнера? <a href="'+TG+'" target="_blank" rel="noopener">Давайте поговорим</a>.','Looking for a product designer? <a href="'+TG+'" target="_blank" rel="noopener">Let’s talk</a>.'],
 ['Спасибо, что дочитали! Если что‑то зацепило, <a href="'+TG+'" target="_blank" rel="noopener">пишите</a>.','Thanks for reading this far! If something caught your eye, <a href="'+TG+'" target="_blank" rel="noopener">drop me a line</a>.']];
const POSES=['ok','heart','blep','omg','time','read','wallet','banana','approved','perfect','lick','cool','shock','spa','wizard','smile','tongue'];
/* pick without repeats within the visit, so the same cat and line do not come back */
function pickFresh(list,key){let used=[];try{used=JSON.parse(sessionStorage.getItem(key)||'[]')}catch(e){}
 let left=list.map((_,i)=>i).filter(i=>!used.includes(i));if(!left.length){used=[];left=list.map((_,i)=>i)}
 const i=left[Math.floor(Math.random()*left.length)];used.push(i);try{sessionStorage.setItem(key,JSON.stringify(used))}catch(e){}return list[i];}
function talk(key){const t=pickFresh(TALK,'usedTalk'),pose=pickFresh(POSES,'usedCat');
 Guide.say(key,pose,(lang()==='en')?t[1]:t[0]);}

/* reveal stickers marked .pop once they enter the viewport */
addEventListener('DOMContentLoaded',()=>{const els=document.querySelectorAll('.pop');if(!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'));return}
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){setTimeout(()=>e.target.classList.add('in'),120+Math.random()*240);io.unobserve(e.target)}}),{threshold:.35});els.forEach(e=>io.observe(e));});
