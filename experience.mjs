import {services} from './content.mjs';
import {ui} from './labels.mjs';
import {wordsHint} from './contact.mjs';

const copy={
  all:['All','എല്ലാം','सभी'], grow:['Grow','വളർച്ച','विकास'],brand:['Brand','ബ്രാൻഡിങ്','ब्रांड'],build:['Build','നിർമ്മാണം','निर्माण'],
  websites:['Websites','വെബ്‌സൈറ്റുകൾ','वेबसाइट'],social:['Social media','സോഷ്യൽ മീഡിയ','सोशल मीडिया'],local:['Google & WhatsApp','Google & WhatsApp','Google और WhatsApp'],design:['Design & video','ഡിസൈനും വീഡിയോയും','डिज़ाइन और वीडियो'],commerce:['Commerce','വ്യാപാരം','व्यापार'],
  compare:['Compare packages','പാക്കേജുകൾ താരതമ്യം ചെയ്യൂ','पैकेज की तुलना करें'],restaurants:['Restaurants','റെസ്റ്റോറന്റുകൾ','रेस्तराँ'],fashion:['Fashion','ഫാഷൻ','फ़ैशन'],interior:['Interior','ഇന്റീരിയർ','इंटीरियर'],desktop:['Desktop','ഡെസ്‌ക്ടോപ്പ്','डेस्कटॉप'],mobile:['Mobile','മൊബൈൽ','मोबाइल'],
  spin:['Drag to explore services','സേവനങ്ങൾ കാണാൻ വലിച്ചുനീക്കൂ','सेवाएँ देखने के लिए खिसकाएँ'],prev:['Previous','മുമ്പത്തേത്','पिछला'],next:['Next','അടുത്തത്','अगला'],
  before:['Before','മുമ്പ്','पहले'],after:['After','ശേഷം','बाद में'],slider:['Compare the designs','ഡിസൈനുകൾ താരതമ്യം ചെയ്യൂ','डिज़ाइन की तुलना करें'],sample:['A storefront study','ഒരു സ്റ്റോർ ഡിസൈൻ മാതൃക','स्टोर डिज़ाइन का एक नमूना'],collection:['Occasionwear collection','ആഘോഷ വസ്ത്രശേഖരം','उत्सवी परिधान संग्रह'],
  plan:['Plan your project in 60 seconds','60 സെക്കൻഡിൽ നിങ്ങളുടെ പ്രോജക്ട് ആസൂത്രണം ചെയ്യൂ','60 सेकंड में अपने प्रोजेक्ट की योजना बनाएँ'],type:['Business type','ബിസിനസ് വിഭാഗം','व्यवसाय का प्रकार'],budget:['Budget range','ബജറ്റ് പരിധി','बजट सीमा'],undecided:['To be decided','തീരുമാനിച്ചിട്ടില്ല','अभी तय नहीं'],language:['Preferred language','ഇഷ്ടമുള്ള ഭാഷ','पसंदीदा भाषा'],service:['Service','സേവനം','सेवा'],send:['Choose a WhatsApp number','WhatsApp നമ്പർ തിരഞ്ഞെടുക്കൂ','WhatsApp नंबर चुनें'],
  industries:['Explore work by industry','മേഖല അനുസരിച്ച് കാണാം','उद्योग के अनुसार काम देखें'],groups:['Service groups','സേവന വിഭാഗങ്ങൾ','सेवा समूह'],work:['Project categories','പ്രോജക്ട് വിഭാഗങ്ങൾ','प्रोजेक्ट श्रेणियाँ']
};
export const tr=(k,i)=>copy[k][i];
const categories={websites:['website','managed-website'],social:['social-management','audience-growth'],local:['google-profile','maps','whatsapp-business'],design:['logo','business-card','poster','ai-video','product-photo'],commerce:['qr-menu','ecommerce','booking']};
export function category(id){return Object.keys(categories).find(k=>categories[k].includes(id))}
export function group(id){return ({websites:'build',commerce:'build',local:'grow',social:'grow',design:'brand'})[category(id)]}
function buttons(keys,i,attribute){
  return keys.map((k,n)=>`<button type="button" data-${attribute}="${k}" aria-pressed="${n===0}">${tr(k,i)}</button>`).join('');
}
export function packageTools(i){return `<div class="toolbar"><div class="pills">${buttons(['all',...Object.keys(categories)],i,'category')}</div><button class="action-switch" aria-pressed="false" data-compare>${tr('compare',i)}</button></div>`}
export function serviceTabs(i){return `<div class="toolbar"><div class="pills" role="tablist" aria-label="${tr('groups',i)}">${['grow','brand','build'].map((k,n)=>`<button role="tab" id="tab-${k}" aria-selected="${!n}" aria-controls="panel-${k}" tabindex="${n?-1:0}" data-group="${k}">${tr(k,i)}</button>`).join('')}</div></div>`}
export function workTools(i){return `<div class="toolbar"><div class="pills" aria-label="${tr('work',i)}">${buttons(['all','websites','restaurants','fashion','interior'],i,'filter')}</div><div class="pills">${buttons(['desktop','mobile'],i,'device')}</div></div>`}
export function device(screen,img){return `<span class="hardware"><span class="screen">${screen}</span><span class="handset" aria-hidden="true"><img loading="lazy" alt="" width="160" height="270" src="/assets/${img}.webp"></span></span>`}
export function carousel(i,l,price){return `<section class="spin section"><div class="section-head"><h2>${tr('spin',i)}</h2></div><div class="spin-window"><div class="spin-ring">${services.map((s,n)=>`<a class="spin-card" aria-current="${!n}" tabindex="${n?-1:0}" href="/${l}/pricing/#${s.id}" style="--pos:${n*360/services.length}deg"><span>${s.name[i]}</span><b>${price(s)}</b></a>`).join('')}</div></div><div class="spin-controls"><button data-spin="-1">${tr('prev',i)}</button><output aria-live="polite">01 / ${services.length}</output><button data-spin="1">${tr('next',i)}</button></div></section>`}
export function processSteps(i){return `<section class="section process-box"><div class="section-head"><h2>${ui.how[i]}</h2><output>01 / 04</output></div><div class="steps-nav">${ui.steps.map((s,n)=>`<button data-step="${n}" aria-label="${s[i]}" ${n?'':'aria-current="step"'}>0${n+1}</button>`).join('')}</div><progress value="1" max="4" aria-label="${ui.how[i]}"></progress>${ui.steps.map((s,n)=>`<article class="process-row" id="step-${n}"><h3>0${n+1} · ${s[i]}</h3></article>`).join('')}</section>`}
export function comparison(i){return `<section class="section"><div class="section-head"><h2>${tr('sample',i)}</h2></div><div class="before-demo"><div class="sample before"><strong>Kasavu House</strong><span>${tr('collection',i)}</span></div><div class="sample after"><strong>Kasavu House</strong></div></div><label class="range-label">${tr('before',i)} <input type="range" min="0" max="100" value="48" aria-label="${tr('slider',i)}"> ${tr('after',i)}</label></section>`}
export function industryTiles(i,l){return `<section class="section"><div class="section-head"><h2>${tr('industries',i)}</h2></div><div class="industry-grid">${[['restaurants','restaurant'],['fashion','boutique'],['interior','studio']].map(([k,img])=>`<a href="/${l}/work/?industry=${k}"><img loading="lazy" width="384" height="192" alt="" src="/assets/${img}.webp"><b>${tr(k,i)}</b></a>`).join('')}</div></section>`}
export function planner(i){return `<section class="section" id="planner"><div class="section-head"><h2>${tr('plan',i)}</h2></div><form class="plan-form">
 <output class="brief-progress" aria-live="polite"></output>${[
 [tr('service',i),'<select name="service">'+services.map(s=>'<option data-id="'+s.id+'">'+s.name[i]+'</option>').join('')+'</select>'],
 [tr('type',i),'<input name="business" required maxlength="120" data-words aria-describedby="words-hint">'+wordsHint(i)],
 [tr('budget',i),'<select name="budget">'+[tr('undecided',i),'≤ ₹10,000','₹10,001 – ₹25,000','> ₹25,000'].map(s=>'<option>'+s+'</option>').join('')+'</select>'],
 [tr('language',i),'<select name="language">'+['English','മലയാളം','हिन्दी'].map((s,n)=>'<option '+(n===i?'selected':'')+'>'+s+'</option>').join('')+'</select>']
 ].map(([text,field])=>`<label><span>${text}</span>${field}</label>`).join('')}<div class="brief-actions">
 <button type="button" class="action-switch" data-back hidden>${tr('prev',i)}</button>
 <button type="button" class="btn gold-button" data-next hidden>${tr('next',i)} →</button>
 <button disabled type="submit" class="btn gold-button">${tr('send',i)}</button></div></form></section>`}
