import {mkdirSync,writeFileSync} from 'node:fs';
import {services,topics} from './content.mjs';
import {pages,ui} from './labels.mjs';
import {contactPage,footerContacts,contactWidget} from './contact.mjs';
import {showcase,showcaseScript} from './showcase.mjs';
import {campaign,studioText,fit} from './studio.mjs';
const langs=['en','ml','hi'],names=['English','മലയാളം','हिन्दी'];
const domain=process.env.SITE_ORIGIN?.replace(/\/$/,'')||'';
const basePath=(process.env.SITE_BASE_PATH || '').replace(/\/$/, '');
const paths=Object.keys(pages);
const uri=(l,p)=>'/'+l+'/'+(p==='home'?'':p+'/');
function write(path,data){mkdirSync('dist/'+path.split('/').slice(0,-1).join('/'),{recursive:true});if(basePath && path.endsWith('.html')){
  data=data.replace(/\b(href|src|content)="\/(?!\/)/g, (_,attribute)=>attribute+'="'+basePath+'/');
}
writeFileSync('dist/'+path,data)}
const icons={globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',chat:'<path d="M21 11a9 9 0 0 1-13 8l-5 2 1-5A9 9 0 1 1 21 11Z"/>',web:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 9h20m-17-2h1m2 0h1m-3 6h7m-7 3h10"/>',manage:'<rect x="3" y="3" width="14" height="14" rx="2"/><path d="M8 20h13V7m-15 5 3-3 2 2 3-4"/>',social:'<rect x="4" y="2" width="12" height="20" rx="2"/><path d="m8 8 5 3-5 3Zm10-3 4-2m-4 5h5m-5 3 4 2"/>',growth:'<path d="M3 21h18M5 18v-5m5 5V9m5 9v-7m5 7V4M3 9l6-5 5 2 6-5"/>'};
const ico=k=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[k]+'</svg>';
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
for(const [i,l] of langs.entries())for(const page of paths){
const st=k=>studioText(k,i);
const tr=k=>ui[k][i],url=p=>uri(l,p),name=p=>pages[p][i], link=(p,label,cls='')=>`<a class="${cls}" href="${url(p)}">${label}</a>`,btn=(p,label,secondary=false)=>link(p,label,'btn '+(secondary?'secondary':'')),brand=`<a class="brand" href="${url('home')}"><img src="/assets/logo.png" width="42" height="46" alt=""><b>MARKETING<br>WIZARD</b></a>`;
const price=s=>s.price==null?tr('quote'):'₹'+s.price.toLocaleString('en-IN')+(s===services[2]?tr('monthly'):'');
const enquiry=s=>`<a class="textlink" href="${url('contact')}?service=${s.id}">${tr('ask')}</a>`;
const nav=['home','services','pricing','work','about'].map(p=>`<a ${page===p?'aria-current="page"':''} href="${url(p)}">${name(p)}</a>`).join('');
const header=`<header><div class="wrap top">${brand}<nav class="desktop">${nav}</nav><div class="tools"><details class="drop"><summary aria-label="${tr('language')}">${ico('globe')} <span>${l.toUpperCase()}</span>⌄</summary><div>${langs.map((v,j)=>`<a data-lang="${v}" href="${uri(v,page)}" lang="${v}">${names[j]}</a>`).join('')}</div></details><details class="drop"><summary aria-label="${tr('theme')}">${ico('sun')}</summary><div>${['system','light','dark'].map(v=>`<button data-theme="${v}">${tr(v)}</button>`).join('')}</div></details>${btn('contact',name('contact'))}<details class="drop mobile"><summary aria-label="${tr('menu')}">${ico('menu')}</summary><div>${nav}${link('contact',name('contact'))}</div></details></div></div></header>`;
const title=x=>`<h1 class="page-title">${x}</h1>`,eyebrow=x=>`<div class="eyebrow"><i></i>${x}</div>`, section=(x,y,more='')=>`<section class="section"><div class="section-head"><h2>${x}</h2>${more}</div>${y}</section>`;
const cards=(full=false)=>`<div class="plan-grid ${full?'detailed':''}">${services.slice(0,4).map((s,j)=>`<article class="plan" id="${s.id}"><div class="plan-symbol">${ico(['web','manage','social','growth'][j])}</div><p class="plan-fit">${fit[j][i]}</p><h3>${s.name[i]}</h3><div class="plan-price">${price(s)}</div>${full?`<p class="plan-detail">${s.description[i]}</p>`:''}<a class="plan-link" href="${full?url('contact')+'?service='+s.id:url('pricing')+'#'+s.id}">${full?st('quote'):st('more')}</a></article>`).join('')}</div>`;
const list=(items,accordion=false)=>items.map(v=>accordion?`<details class="question"><summary>${v.title[i]}</summary><p>${v.body[i]}</p></details>`:`<article class="story"><h3>${v.title[i]}</h3><p>${v.body[i]}</p></article>`).join('');
const cta=()=>`<aside class="cta studio-cta"><div><h2>${st('cta')}</h2><p>${st('ctaSub')}</p></div>${btn('contact',st('start'))}</aside>`;
let body='';
if(page==='home')body=campaign(i,l,price(services[0]))+section(st('offers'),cards(),link('pricing',st('plans'),'textlink'))+section(st('portfolio'),showcase(i,true),link('work',st('work'),'textlink'))+`<section class="benefit-spread"><div><h2>${st('why')}</h2><p>${st('whyText')}</p>${link('quality',name('quality'),'textlink')}</div><div class="process"><h3>${tr('how')}</h3><ol>${ui.steps.map(v=>`<li>${v[i]}</li>`).join('')}</ol></div></section>`+section(name('faq'),list(topics.faq.slice(0,3),true))+cta();
else if(page==='services')body=title(name(page))+cards()+section(tr('addons'),services.slice(4).map(s=>`<article class="offer"><div><h3>${s.name[i]}</h3><p>${s.description[i]}</p></div><div class="fee"><strong>${price(s)}</strong>${enquiry(s)}</div></article>`).join(''))+cta();
else if(page==='pricing')body=title(st('plans'))+'<p class="intro">'+st('pIntro')+'</p>'+cards(true)+section(tr('addons'),link('services',tr('all'),'textlink'))+cta();
else if(page==='work')body=title(tr('examples'))+'<p class="intro">'+st('workIntro')+'</p>'+showcase(i)+cta();
else if(page==='contact')body=title(st('start'))+'<p class="intro">'+st('contactIntro')+'</p>'+contactPage(i);
else if(page==='missing')body=title(name(page))+btn('home',tr('home'));
else body=title(name(page))+list(topics[page],page==='faq')+cta();
const footer=`<footer><div class="wrap foot">${brand}<nav>${paths.filter(p=>p!=='missing').map(p=>link(p,name(p))).join('')}</nav>${footerContacts(i)}</div></footer>`;
const desc=page==='home'?tr('lead'):name(page)+' · MARKETING WIZARD · '+tr('studio');
const html=`<!doctype html><html lang="${l}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><script src="/theme.js"></script><title>${page==='home'?tr('studio'):name(page)} | MARKETING WIZARD</title><meta name="description" content="${esc(desc)}"><meta property="og:title" content="${name(page)} · MARKETING WIZARD"><meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="${domain}/assets/hero.webp">${langs.map(v=>`<link rel="alternate" hreflang="${v}" href="${domain}${uri(v,page)}">`).join('')}${domain?`<link rel="canonical" href="${domain}${url(page)}">`:''}<link rel="icon" href="/assets/favicon.png"><link rel="stylesheet" href="/site.css"><link rel="stylesheet" href="/contact.css"><link rel="stylesheet" href="/redesign.css"><link rel="stylesheet" href="/showcase.css"><script defer src="/site.js"></script><script defer src="/contact.js"></script><script defer src="/showcase.js"></script><script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","name":"MARKETING WIZARD","areaServed":"Kerala"}</script></head><body class="route-${page}"><a class="skip" href="#main">${tr('main')}</a>${header}<main id="main" class="wrap ${page==='home'?'':'inner'}">${body}</main>${footer}${contactWidget(i)}</body></html>`;
write(uri(l,page).slice(1)+'index.html',html);if(page==='missing')write(l+'/404.html',html);
}
write('index.html','<!doctype html><html lang="en"><meta charset="utf-8"><title>MARKETING WIZARD</title><script>let l;try{l=localStorage.mwLang}catch{}location.replace('+JSON.stringify(basePath+"/")+' +(["en","ml","hi"].includes(l)?l:"en")+"/")</script><a href="/en/">English</a> · <a href="/ml/">മലയാളം</a> · <a href="/hi/">हिन्दी</a></html>');
write('404.html','<!doctype html><html lang="en"><title>MARKETING WIZARD</title><script>let l=location.pathname.slice('+basePath.length+').split("/")[1];location.replace('+JSON.stringify(basePath+"/")+' +(["en","ml","hi"].includes(l)?l:"en")+"/missing/")</script><a href="/en/">MARKETING WIZARD</a></html>');
if(domain)write('sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+langs.flatMap(l=>paths.filter(p=>p!=='missing').map(p=>'<url><loc>'+domain+uri(l,p)+'</loc></url>')).join('')+'</urlset>');
write('robots.txt',domain?'User-agent: *\nAllow: /\nSitemap: '+domain+'/sitemap.xml':'User-agent: *\nDisallow: /');

write('showcase.js',showcaseScript);
