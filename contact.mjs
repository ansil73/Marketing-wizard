import {services} from './content.mjs';
export const phones = ['918078102296','918304901722'];
export const emails = ['marketingwizard.aslam@gmail.com','marketingwizard.ansil@gmail.com'];
const locales=['en','ml','hi'];
const languageNames=['English','മലയാളം','हिन्दी'];
const dictionary={
 direct:['Contact us directly','നേരിട്ട് ബന്ധപ്പെടാം','सीधे संपर्क करें'],
 intro:['Choose either number to discuss your business by phone or WhatsApp.','നിങ്ങളുടെ ബിസിനസിനെക്കുറിച്ച് സംസാരിക്കാൻ രണ്ടു നമ്പറുകളിൽ ഏതിലും വിളിക്കാം, WhatsApp സന്ദേശവും അയക്കാം.','अपने व्यवसाय के बारे में बात करने के लिए किसी भी नंबर पर कॉल करें या WhatsApp संदेश भेजें।'],
 call:['Call','വിളിക്കൂ','कॉल करें'],
 mail:['Email','ഇമെയിൽ','ईमेल'],
 form:['Request a quote','നിരക്ക് ചോദിക്കാം','कीमत जानें'],
 hint:['Tell us what you have in mind. Review your draft here, then send it from WhatsApp.','ആവശ്യം ചുരുക്കി എഴുതൂ. സന്ദേശം ഇവിടെ പരിശോധിച്ച ശേഷം WhatsApp വഴി അയക്കാം.','अपनी ज़रूरत बताएं। पहले संदेश यहाँ देखें, फिर WhatsApp से भेजें।'],
 name:['Your name','നിങ്ങളുടെ പേര്','आपका नाम'],
 business:['Business name','ബിസിനസിന്റെ പേര്','व्यवसाय का नाम'],
 optional:['optional','നിർബന്ധമില്ല','वैकल्पिक'],
 phone:['Your phone number','നിങ്ങളുടെ ഫോൺ നമ്പർ','आपका फ़ोन नंबर'],
 service:['Service','സേവനം','सेवा'],
 undecided:['Help me choose','സേവനം തിരഞ്ഞെടുക്കാൻ സഹായിക്കൂ','सेवा चुनने में मदद चाहिए'],
 language:['Preferred language','ആശയവിനിമയത്തിനുള്ള ഭാഷ','पसंदीदा भाषा'],
 details:['What does your business need?','നിങ്ങളുടെ ബിസിനസിന് എന്താണ് വേണ്ടത്?','आपके व्यवसाय को क्या चाहिए?'],
 recipient:['Send to','സന്ദേശം അയക്കേണ്ട നമ്പർ','किस नंबर पर भेजें'],
 prepare:['Prepare WhatsApp enquiry','WhatsApp സന്ദേശം തയ്യാറാക്കൂ','WhatsApp संदेश तैयार करें'],
 preview:['Review your message','സന്ദേശം പരിശോധിക്കൂ','अपना संदेश देखें'],
 send:['Open WhatsApp','WhatsApp തുറക്കൂ','WhatsApp खोलें'],
 copy:['Copy message','സന്ദേശം പകർത്തൂ','संदेश कॉपी करें'],
 copied:['Message copied.','സന്ദേശം പകർത്തി.','संदेश कॉपी हो गया।'],
 manual:['Select and copy the message above.','മുകളിലെ സന്ദേശം തിരഞ്ഞെടുത്ത് പകർത്തൂ.','ऊपर दिया गया संदेश चुनकर कॉपी करें।'],
 choose:['Choose a WhatsApp number','WhatsApp നമ്പർ തിരഞ്ഞെടുക്കൂ','WhatsApp नंबर चुनें'],
 close:['Close','അടയ്ക്കൂ','बंद करें'],
 greeting:['Hello Marketing Wizards, I would like to discuss my business.','നമസ്കാരം Marketing Wizards, എന്റെ ബിസിനസിനെക്കുറിച്ച് സംസാരിക്കാൻ ആഗ്രഹിക്കുന്നു.','नमस्ते Marketing Wizards, मैं अपने व्यवसाय के बारे में बात करना चाहता/चाहती हूँ।'],
 monthly:[' / month',' / മാസം',' / माह'],
 error:['Please complete this field.','ഈ വിവരം നൽകൂ.','कृपया यह जानकारी भरें।'],
 contact:['Contact','ബന്ധപ്പെടൂ','संपर्क करें'],
 general:['General enquiry','പൊതുവായ അന്വേഷണം','सामान्य पूछताछ']
};
const dict=i=>Object.fromEntries(Object.entries(dictionary).map(([k,v])=>[k,v[i]]));
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const display=n=>'+91 '+n.slice(2,7)+' '+n.slice(7);
const wa=(n,t)=>'https://wa.me/'+n+'?text='+encodeURIComponent(t);
const chatIcon='<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M21 11.5a9 9 0 0 1-13.3 7.9L3 21l1.5-4.8A9 9 0 1 1 21 11.5Z"/><path d="M8 7c0 4 4 8 8 8l1-2-3-1-1 1a7 7 0 0 1-3-3l1-1-1-3Z" stroke-linejoin="round"/></svg>';
export const footerContacts=i=>'<div class="mw-footcontacts">'+phones.map(n=>'<a href="tel:+'+n+'">'+display(n)+'</a>').join('')+emails.map(a=>'<a href="mailto:'+a+'">'+a+'</a>').join('')+'</div>';
export function contactWidget(i){
 const d=dict(i);
 return '<div class="mw-dock"><a class="mw-call" href="tel:+'+phones[0]+'">'+d.call+'</a><a class="mw-mobilecontact" href="/'+locales[i]+'/contact/">'+d.contact+'</a><button class="mw-chat" type="button" aria-haspopup="dialog" data-open-phone>'+chatIcon+'<span>WhatsApp</span></button></div><dialog class="mw-chooser" aria-labelledby="mw-choose-title"><div class="mw-dialoghead"><h2 id="mw-choose-title">'+d.choose+'</h2><button type="button" autofocus data-close-phone aria-label="'+d.close+'">×</button></div>'+phones.map(n=>'<a class="mw-choice" target="_blank" rel="noopener" href="'+wa(n,d.greeting)+'">'+chatIcon+' '+display(n)+'</a>').join('')+'</dialog>';
}
export function wordsHint(i){
 const hint=['Use words here. Numbers are removed automatically.','വാക്കുകൾ ഉപയോഗിക്കുക. അക്കങ്ങൾ സ്വയം നീക്കം ചെയ്യും.','शब्दों में लिखें। अंक अपने आप हट जाएँगे।'][i];
 return '<small id="words-hint" class="words-hint">'+hint+'</small>';
}
export function contactPage(i){
 const d=dict(i), w=JSON.stringify(dictionary), names=services.map((s,k)=>({id:s.id,names:s.name.map((name,index)=>name+(s.price?' · ₹'+s.price.toLocaleString('en-IN')+(k===2?dictionary.monthly[index]:''):''))}));
 const field=(label,input,wide=false)=>'<label class="'+(wide?'mw-wide':'')+'"><span>'+label+'</span>'+input+'</label>';
 const direct=phones.map(n=>'<div class="mw-phone"><strong>'+display(n)+'</strong><div><a href="tel:+'+n+'">'+d.call+'</a><a href="'+wa(n,d.greeting)+'" rel="noopener" target="_blank">'+chatIcon+' WhatsApp</a></div></div>').join('');
 return '<div class="mw-contact-layout"><section class="mw-direct"><h2>'+d.direct+'</h2><p>'+d.intro+'</p>'+direct+'<h3>'+d.mail+'</h3>'+emails.map(a=>'<a class="mw-mail" href="mailto:'+a+'">'+a+'</a>').join('')+'</section><section class="mw-request"><h2>'+d.form+'</h2><p>'+d.hint+'</p><form id="mw-enquiry" novalidate data-strings="'+escape(w)+'" data-services="'+escape(JSON.stringify(names))+'">'+
 field(d.name,'<input required name="name" autocomplete="name" maxlength="100">')+
 field(d.business+' ('+d.optional+')','<input name="business" autocomplete="organization" maxlength="160">')+
 field(d.phone+' ('+d.optional+')','<input type="tel" name="phone" autocomplete="tel" maxlength="40">')+
 field(d.language,'<select name="language">'+languageNames.map((n,k)=>'<option value="'+locales[k]+'" '+(k===i?'selected':'')+'>'+n+'</option>').join('')+'</select>')+
 field(d.service,'<select name="service"><option value="">'+d.undecided+'</option>'+names.map(s=>'<option value="'+escape(s.id)+'">'+escape(s.names[i])+'</option>').join('')+'</select>',true)+
 field(d.details,'<textarea required rows="3" name="details" maxlength="1400" data-words aria-describedby="words-hint"></textarea>'+wordsHint(i),true)+
 '<small class="mw-wide">'+['Leave out passwords, OTPs and payment details.','പാസ്‌വേഡ്, ഒടിപി, പണമിടപാട് വിവരങ്ങൾ എന്നിവ ചേർക്കരുത്.','पासवर्ड, ओटीपी और भुगतान विवरण साझा न करें।'][i]+'</small>'+
 field(d.recipient,'<select name="recipient">'+phones.map(n=>'<option value="'+n+'">'+display(n)+'</option>').join('')+'</select>',true)+
 '<button disabled type="submit" class="mw-primary mw-wide">'+d.prepare+'</button><span class="mw-error mw-wide" role="alert"></span></form><div class="mw-result" hidden><h3 tabindex="-1">'+d.preview+'</h3><textarea readonly rows="8" aria-label="'+d.preview+'"></textarea><div><a class="mw-primary mw-open" target="_blank" rel="noopener">'+d.send+'</a><button class="mw-copy" type="button">'+d.copy+'</button></div><p class="mw-status" role="status"></p></div></section></div>';
}
