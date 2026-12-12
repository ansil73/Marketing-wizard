import {createHash} from 'node:crypto';
import {mkdirSync,writeFileSync} from 'node:fs';
import {services,topics} from './content.mjs';
import {pages,ui} from './labels.mjs';
import {contactPage,footerContacts,contactWidget} from './contact.mjs';
import {showcase,showcaseScript} from './showcase.mjs';
import {portfolio} from './portfolio.mjs';
import {campaign,studioText,projectCards} from './studio.mjs';
import {category,group,serviceTabs,packageTools,workTools,carousel,processSteps,comparison,planner} from './experience.mjs';
const langs=['en','ml','hi'],names=['English','മലയാളം','हिन्दी'];
const domain='https://marketingwizards.in';
const basePath=(process.env.SITE_BASE_PATH || '').replace(/\/$/, '');
const paths=Object.keys(pages);
const uri=(l,p)=>'/'+l+'/'+(p==='home'?'':p+'/');
function write(path,data){mkdirSync('dist/'+path.split('/').slice(0,-1).join('/'),{recursive:true});if(path.endsWith('.html') && path !== '404.html'){
  const prefix='../'.repeat(path.split('/').length-1) || './';
  data=data.replace(/\b(href|src)="\/(?!\/)/g, (_,attribute)=>attribute+'="'+prefix);
}
if(path.endsWith('.html')){
  const hashes=Array.from(data.matchAll(/<script>([\s\S]*?)<\/script>/g), match =>
    "'sha256-"+createHash('sha256').update(match[1]).digest('base64')+"'");
  const policy=["default-src 'self'", "script-src 'self' "+hashes.join(' '), "style-src 'self' 'unsafe-inline'", "img-src 'self' data:", "object-src 'none'", "base-uri 'none'", "form-action 'none'", "frame-src 'none'"].join('; ');
  data=data.replace(/<meta charset="utf-8">|<html lang="en">(?=<title>)/, tag =>
    tag+'<meta http-equiv="Content-Security-Policy" content="'+policy+'"><meta name="referrer" content="strict-origin-when-cross-origin">');
}
writeFileSync('dist/'+path,data)}
const icons={globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',chat:'<path d="M21 11a9 9 0 0 1-13 8l-5 2 1-5A9 9 0 1 1 21 11Z"/>',web:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 9h20m-17-2h1m2 0h1m-3 6h7m-7 3h10"/>',manage:'<rect x="3" y="3" width="14" height="14" rx="2"/><path d="M8 20h13V7m-15 5 3-3 2 2 3-4"/>',social:'<rect x="4" y="2" width="12" height="20" rx="2"/><path d="m8 8 5 3-5 3Zm10-3 4-2m-4 5h5m-5 3 4 2"/>',growth:'<path d="M3 21h18M5 18v-5m5 5V9m5 9v-7m5 7V4M3 9l6-5 5 2 6-5"/>'};
const ico=k=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[k]+'</svg>';
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
for(const [i,l] of langs.entries())for(const page of paths){
const st=k=>studioText(k,i);
const tr=k=>ui[k][i],url=p=>uri(l,p),name=p=>pages[p][i], link=(p,label,cls='')=>`<a class="${cls}" href="${url(p)}">${label}</a>`,btn=(p,label,secondary=false)=>link(p,label,'btn '+(secondary?'secondary':'')),brand=`<a class="brand" href="${url('home')}"><img src="/assets/emblem-small.webp" width="42" height="46" alt=""><b>MARKETING<br>WIZARDS</b></a>`;
const price=s=>s.price==null?tr('quote'):'₹'+s.price.toLocaleString('en-IN')+(s===services[2]?tr('monthly'):'');
const nav=['home','services','pricing','work','about'].map(p=>`<a ${page===p?'aria-current="page"':''} href="${url(p)}">${name(p)}</a>`).join('');
const header=`<header><div class="wrap top">${brand}<nav class="desktop">${nav}<details class="drop more-menu"><summary>${tr('menu')}</summary><div>${['quality','faq','privacy','terms'].map(p=>link(p,name(p))).join('')}</div></details></nav><div class="tools"><details class="drop"><summary aria-label="${tr('language')} · ${l.toUpperCase()}">${ico('globe')} <span>${l.toUpperCase()}</span>⌄</summary><div>${langs.map((v,j)=>`<a data-lang="${v}" href="${uri(v,page)}" lang="${v}">${names[j]}</a>`).join('')}</div></details><details class="drop"><summary aria-label="${tr('theme')}">${ico('sun')}</summary><div>${['system','light','dark'].map(v=>`<button data-theme="${v}">${tr(v)}</button>`).join('')}</div></details>${btn('contact',st('start'))}<details class="drop mobile"><summary aria-label="${tr('menu')}">${ico('menu')}</summary><div>${paths.filter(p=>p!=='missing').map(p=>link(p,name(p))).join('')}</div></details></div></div></header>`;
const title=x=>`<h1 class="page-title">${x}</h1>`,eyebrow=x=>`<div class="eyebrow"><i></i>${x}</div>`, section=(x,y,more='')=>`<section class="section"><div class="section-head"><h2>${x}</h2>${more}</div>${y}</section>`;
const cards=(full=false,items=services)=>`<div class="plan-grid ${full?'detailed':''}">${items.map(s=>`
  <article class="plan" data-tilt data-cat="${category(s.id)}" id="${s.id}">
    <h3>${s.name[i]}</h3><div class="plan-price">${price(s)}</div>
    ${full?`<ul class="plan-detail">${s.description[i].split(/(?<=[.।])\s+/u).map(line=>`<li>${line}</li>`).join('')}</ul>`:`<p class="plan-detail">${s.description[i].split(/(?<=[.।])\s+/u).slice(0,s.id==='managed-website'?3:2).join(' ')}</p>`}
    <a class="plan-link" href="${full?url('contact')+'?service='+s.id:url('pricing')+'#'+s.id}">${full?st('quote'):st('more')}</a>
  </article>`).join('')}</div>`;
const list=(items,accordion=false)=>items.map(v=>accordion?`<details class="question"><summary>${v.title[i]}</summary><p>${v.body[i]}</p></details>`:`<article class="story"><h3>${v.title[i]}</h3><p>${v.body[i]}</p></article>`).join('');
const cta=()=>`<aside class="cta studio-cta"><div><h2>${st('cta')}</h2><p>${st('ctaSub')}</p></div>${btn('contact',st('start'))}</aside>`;
const groups=()=>serviceTabs(i)+['grow','brand','build'].map(k=>`<div id="panel-${k}" role="tabpanel" aria-labelledby="tab-${k}">${cards(true,services.filter(s=>group(s.id)===k))}</div>`).join('');
let body='';
if(page==='home')body=campaign(i,l,price)+portfolio(i,l)
  +section(st('offers'),cards(false,services.slice(0,3)),link('pricing',name('pricing'),'textlink'))
  +processSteps(i)+planner(i)+section(name('faq'),list(topics.faq.slice(0,3),true),link('faq',name('faq'),'textlink'));
else if(page==='services')body=title(name(page))+groups()+carousel(i,l,price)+cta();
else if(page==='pricing')body=title(st('plans'))+'<p class="intro">'+st('pIntro')+'</p>'+packageTools(i)+cards(true)+cta();
else if(page==='work')body=title(name(page))+workTools(i)+'<div class="work-group">'+section(st('completed'),projectCards(i))+'</div><div class="work-group">'+section(tr('examples'),showcase(i))+'<div data-industry="fashion">'+comparison(i)+'</div>'+'</div>'+cta();
else if(page==='contact')body=title(st('start'))+'<p class="intro">'+st('contactIntro')+'</p>'+contactPage(i);
else if(page==='about')body=title(name(page))+`<div class="studio-story">
  <img width="1120" height="640" src="/assets/content-studio.webp" alt="">
  <div>${list(topics.about)}${link('work',name('work')+' <svg aria-hidden="true" width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 14 14 2M3 2h11v11"/></svg>','textlink')}</div></div>`+cta();
else if(page==='missing')body=title(name(page))+btn('home',tr('home'));
else body=title(name(page))+list(topics[page],page==='faq')+cta();
const footer=`<footer><div class="wrap foot">${brand}<nav>${paths.filter(p=>p!=='missing').map(p=>link(p,name(p))).join('')}</nav>${footerContacts(i)}</div></footer>`;
const desc=page==='home'?st('intro'):name(page)+' · MARKETING WIZARDS · '+tr('studio');
const html=`<!doctype html><html lang="${l}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><script src="/theme.js"></script><title>${page==='home'?st('head')+' '+st('em')+' · Kerala':name(page)} | MARKETING WIZARDS</title><meta name="description" content="${esc(desc)}"><meta property="og:site_name" content="Marketing Wizards"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${name(page)} · Marketing Wizards"><meta name="twitter:image" content="${domain}/assets/social-cover.webp"><meta property="og:url" content="${domain}${url(page)}"><meta property="og:title" content="${name(page)} · MARKETING WIZARDS"><meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="${domain}/assets/social-cover.webp">${langs.map(v=>`<link rel="alternate" hreflang="${v}" href="${domain}${uri(v,page)}">`).join('')}${domain?`<link rel="canonical" href="${domain}${url(page)}">`:''}<link rel="icon" href="/assets/favicon.png"><link rel="stylesheet" href="/site.css"><link rel="stylesheet" href="/contact.css"><link rel="stylesheet" href="/redesign.css"><link rel="stylesheet" href="/showcase.css"><link rel="stylesheet" href="/atelier.css">${page==='home'?'<link rel="stylesheet" href="/studio-slides.css"><script defer src="/studio-slides.js"></script>':''}<script type="module" src="/experience.js"></script><script defer src="/site.js"></script><script defer src="/contact.js"></script><script defer src="/showcase.js"></script><script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","name":"MARKETING WIZARDS","areaServed":"Kerala"}</script></head><body class="route-${page}"><a class="skip" href="#main">${tr('main')}</a>${header}<main id="main" class="wrap ${page==='home'?'':'inner'}">${body}</main>${footer}${contactWidget(i)}</body></html>`;
write(uri(l,page).slice(1)+'index.html',html);if(page==='missing')write(l+'/404.html',html);
}
write('index.html','<!doctype html><html lang="en"><meta charset="utf-8"><title>MARKETING WIZARDS</title><script>let l;try{l=localStorage.mwLang}catch{}location.replace('+JSON.stringify("./")+' +(["en","ml","hi"].includes(l)?l:"en")+"/")</script><a href="/en/">English</a> · <a href="/ml/">മലയാളം</a> · <a href="/hi/">हिन्दी</a></html>');
write('404.html','<!doctype html><html lang="en"><title>MARKETING WIZARDS</title><script>let l=location.pathname.slice('+basePath.length+').split("/")[1];location.replace('+JSON.stringify(basePath+"/")+' +(["en","ml","hi"].includes(l)?l:"en")+"/missing/")</script><a href="'+basePath+'/en/">MARKETING WIZARDS</a></html>');
if(domain)write('sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+langs.flatMap(l=>paths.filter(p=>p!=='missing').map(p=>'<url><loc>'+domain+uri(l,p)+'</loc></url>')).join('')+'</urlset>');
write('robots.txt',domain?'User-agent: *\nAllow: /\nSitemap: '+domain+'/sitemap.xml':'User-agent: *\nDisallow: /');

write('showcase.js',showcaseScript);
