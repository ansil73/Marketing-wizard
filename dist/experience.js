const one=(q,root=document)=>root.querySelector(q);
const all=(q,root=document)=>Array.from(root.querySelectorAll(q));
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const modest=(navigator.deviceMemory && navigator.deviceMemory<4) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency<=2);
document.documentElement.classList.toggle('economy',Boolean(modest));
const enhanceImages=()=>{
  for(const img of all('img[loading=lazy]')){
    if(img.complete)continue;
    img.classList.add('developing');
    const finish=()=>img.classList.remove('developing');
    img.addEventListener('load',finish,{once:true});
    img.addEventListener('error',finish,{once:true});
  }
};
enhanceImages();
const hero=one('.seal-stage');
if(hero){
  // Keep CSS motion independent of the optional canvas and pointer enhancements.
  let visible = !('IntersectionObserver' in window);
  let requested = false;
  let setActive;
  function syncHero(){
    const awake = visible && !document.hidden && !reduce.matches;
    hero.classList.toggle('awake',awake);
    setActive?.(awake);
    if(awake && !requested){
      requested = true;
      loadEmblem();
    }
  }
  async function loadEmblem(){
    const {mountEmblem}=await import('./emblem.js');
    setActive = mountEmblem(hero,modest);
    syncHero();
  }
  if('IntersectionObserver' in window){
    new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting;
      syncHero();
    }).observe(hero);
  }
  document.addEventListener('visibilitychange',syncHero);
  reduce.addEventListener('change',syncHero);
  syncHero();
}
function selectTab(tab,focus=false){
  all('[role=tab]',tab.parentElement).forEach(b=>{
    const active=b===tab;
    b.setAttribute('aria-selected',active);b.tabIndex=active?0:-1;
    document.getElementById(b.getAttribute('aria-controls')).hidden=!active;
  });
  if(focus)tab.focus();
}
const tab=one('[data-group=build]');if(tab)selectTab(tab);
function pressed(button,attr){
  all('[data-'+attr+']',button.parentElement).forEach(b=>b.setAttribute('aria-pressed',b===button));
}
function filterWork(button){
  pressed(button,'filter');
  all('[data-industry]').forEach(card=>card.hidden=button.dataset.filter!=='all'&&!card.dataset.industry.split(' ').includes(button.dataset.filter));
  all('.work-group').forEach(section=>section.hidden=!one('[data-industry]:not([hidden])',section));
}
function selectPackage(button){
  pressed(button,'category');
  all('.plan[data-cat]').forEach(card=>card.hidden=button.dataset.category!=='all'&&card.dataset.cat!==button.dataset.category);
}
function packageAnchor(){
  const card=document.getElementById(location.hash.slice(1));
  if(card?.classList.contains('plan')&&one('[data-category]')){selectPackage(one('[data-category="'+card.dataset.cat+'"]'));card.scrollIntoView({block:'start'})}
}
window.addEventListener('hashchange',packageAnchor);packageAnchor();
const industry=new URLSearchParams(location.search).get('industry');
const initialFilter=all('[data-filter]').find(b=>b.dataset.filter===industry);if(initialFilter)filterWork(initialFilter);
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.group)selectTab(b);
  if(b.dataset.category){
    const grid=one('.plan-grid');
    grid.classList.add('switching');
    selectPackage(b);
  }
  if(b.hasAttribute('data-compare'))b.setAttribute('aria-pressed',one('.plan-grid').classList.toggle('compare'));
  if(b.dataset.filter)filterWork(b);
  if(b.dataset.device){pressed(b,'device');document.body.dataset.device=b.dataset.device}
});
document.addEventListener('keydown',e=>{
  if(!e.target.matches('[role=tab]'))return;
  const tabs=all('[role=tab]',e.target.parentElement),index=tabs.indexOf(e.target);
  const dest={ArrowRight:(index+1)%tabs.length,ArrowLeft:(index+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1}[e.key];
  if(dest!==undefined){e.preventDefault();selectTab(tabs[dest],true)}
});
const spin=one('.spin-window');
if(spin){
  const cards=all('.spin-card',spin),ring=one('.spin-ring',spin),output=one('.spin-controls output');
  let position=0,start=null,base=0,moved=false;
  function render(value,announce=true){
    position=value;
    const idx=((Math.round(value)%cards.length)+cards.length)%cards.length;
    ring.style.setProperty('--angle',(-360*value/cards.length)+'deg');
    cards.forEach((c,n)=>{c.tabIndex=n===idx?0:-1;c.setAttribute('aria-current',n===idx)});
    if(announce)output.textContent=String(idx+1).padStart(2,'0')+' / '+cards.length+' · '+one('span',cards[idx]).textContent;
  }
  new ResizeObserver(()=>ring.style.setProperty('--radius',(cards[0].offsetWidth+16)/(2*Math.tan(Math.PI/cards.length))+'px')).observe(spin);
  spin.addEventListener('pointerdown',e=>{start=e.clientX;base=Math.round(position);moved=false});
  spin.addEventListener('pointermove',e=>{
    if(start===null)return;const delta=start-e.clientX;
    if(Math.abs(delta)>7){moved=true;spin.setPointerCapture(e.pointerId);spin.classList.add('dragging');render(base+delta/85,false)}
  });
  function stop(){if(start===null)return;start=null;spin.classList.remove('dragging');render(Math.round(position))}
  spin.addEventListener('pointerup',stop);spin.addEventListener('pointercancel',stop);spin.addEventListener('pointerleave',e=>{if(!spin.hasPointerCapture(e.pointerId))stop()});
  spin.addEventListener('click',e=>{if(moved){e.preventDefault();moved=false}},true);
  all('[data-spin]').forEach(b=>b.onclick=()=>render(Math.round(position)+Number(b.dataset.spin)));
  spin.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();render(Math.round(position)+(e.key==='ArrowLeft'?-1:1));one('[aria-current=true]',spin).focus({preventScroll:true})}};
}
const range=one('.range-label input');if(range)range.oninput=()=>one('.before-demo').style.setProperty('--cut',range.value+'%');
const process=one('.process-box');
if(process){
  const rows=all('.process-row',process),nav=all('[data-step]',process);
  function step(i){one('output',process).textContent='0'+(i+1)+' / 04';one('progress',process).value=i+1;nav.forEach((b,n)=>b.setAttribute('aria-current',n===i?'step':'false'))}
  let clicked=false;
  nav.forEach((b,i)=>b.onclick=()=>{clicked=true;rows[i].scrollIntoView({block:'center'});step(i);requestAnimationFrame(()=>requestAnimationFrame(()=>clicked=false))});
  const io=new IntersectionObserver(entries=>{if(clicked)return;const entry=entries.filter(e=>e.isIntersecting).at(-1);if(entry)step(rows.indexOf(entry.target))},{rootMargin:'-35% 0px -45%'});rows.forEach(r=>io.observe(r));
}
document.addEventListener('submit',e=>{
  const f=e.target;if(!f.matches('.plan-form'))return;e.preventDefault();
  if (one('[data-next]',f) && !one('[data-next]',f).hidden) {one('[data-next]',f).click();return}
  const dialog=one('.mw-chooser');
  for(const a of all('.mw-choice',dialog)){
    const url=new URL(a.dataset.original||a.href);a.dataset.original||=a.href;
    const lines=all('label',f).map(label=>one('span',label).textContent+': '+one('input,select',label).value);
    url.searchParams.set('text',url.searchParams.get('text')+'\n'+lines.join('\n'));a.href=url.href;
  }
  dialog.showModal();
});
document.addEventListener('close',e=>{if(e.target.matches('.mw-chooser'))all('[data-original]',e.target).forEach(a=>a.href=a.dataset.original)},true);
if(!reduce.matches && !modest){
  const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('ready');io.unobserve(e.target)}}));all('.section').forEach(s=>{s.classList.add('reveal');io.observe(s)});
  all('[data-tilt]').forEach(card=>{
    card.addEventListener('pointermove',e=>{if(reduce.matches)return;const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
      for(const [k,v] of Object.entries({rx:(.5-y)*5+'deg',ry:(x-.5)*5+'deg',px:x*100+'%',py:y*100+'%'}))card.style.setProperty('--'+k,v);
      card.classList.add('tilting');
    });for(const evt of ['pointerleave','pointerup','pointercancel'])card.addEventListener(evt,()=>card.classList.remove('tilting'));
  });
}
const magnet=one('.campaign-actions .btn');
if(magnet && matchMedia('(hover:hover) and (pointer:fine)').matches && !reduce.matches){
  magnet.onpointermove=e=>{const r=magnet.getBoundingClientRect();magnet.style.setProperty('--mx',(e.clientX-r.left-r.width/2)*.055+'px');magnet.style.setProperty('--my',(e.clientY-r.top-r.height/2)*.07+'px')};
  magnet.onpointerleave=()=>{magnet.style.removeProperty('--mx');magnet.style.removeProperty('--my')};
}

const plannerSubmit=one('.plan-form button[type=submit]');
if(plannerSubmit)plannerSubmit.disabled=false;
