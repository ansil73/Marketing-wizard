
import {services} from './content.mjs';
const copy={
completed:['Previous projects','ഞങ്ങൾ ഒരുക്കിയ വെബ്‌സൈറ്റുകൾ','हमारे पिछले प्रोजेक्ट'],
location:['Independent digital studio in Kerala','കേരളത്തിലെ ഡിജിറ്റൽ സ്റ്റുഡിയോ','केरल का डिजिटल स्टूडियो'],
head:['Websites &','വെബ്‌സൈറ്റും','वेबसाइट और'],
em:['Meta Ads.','Meta പരസ്യങ്ങളും.','Meta विज्ञापन।'],
intro:['We build websites and run Facebook and Instagram ads for Kerala businesses, from the first click to a WhatsApp enquiry.', 'കേരളത്തിലെ ബിസിനസുകൾക്കായി വെബ്‌സൈറ്റുകളും Facebook, Instagram പരസ്യങ്ങളും ഒരുക്കുന്നു. ഉപഭോക്താക്കൾക്ക് നേരിട്ട് WhatsApp വഴി അന്വേഷിക്കാം.', 'केरल के कारोबारों के लिए हम वेबसाइट बनाते हैं और Facebook व Instagram पर विज्ञापन चलाते हैं, ताकि ग्राहक सीधे WhatsApp पर पूछ सकें।'],
start:['Discuss your project','പ്രോജക്ടിനെക്കുറിച്ച് സംസാരിക്കാം','अपने प्रोजेक्ट पर बात करें'],see:['View packages','പാക്കേജുകൾ കാണുക','पैकेज देखें'],
from:['Website creation','വെബ്‌സൈറ്റ് നിർമ്മാണം','वेबसाइट निर्माण'],priceNote:[' · project fee',' · പ്രോജക്ട് നിരക്ക്',' · प्रोजेक्ट शुल्क'],
sample:['Featured design concept','തിരഞ്ഞെടുത്ത ഡിസൈൻ മാതൃക','चुनिंदा डिज़ाइन नमूना'], category:['Choose a concept','മാതൃക തിരഞ്ഞെടുക്കുക','नमूना चुनें'],
work:['Explore the concepts','മാതൃകകൾ കാണാം','डिज़ाइन देखें'],
offers:['Find your starting point.','നിങ്ങൾക്ക് അനുയോജ്യമായ സേവനം.','अपने लिए सेवा चुनें।'], chosen:['Choose a service','ഒരു സേവനം തിരഞ്ഞെടുക്കുക','सेवा चुनें'],
portfolio:['Inside the studio.','സ്റ്റുഡിയോയിൽ നിന്നുള്ള മാതൃകകൾ.','स्टूडियो के डिज़ाइन।'],
why:['Built around your customers.','നിങ്ങളുടെ ഉപഭോക്താക്കൾക്കായി.','आपके ग्राहकों की सुविधा पहले।'],
whyText:['Someone sees your post, checks your products on their phone and wants to ask a question. We design each of those steps around the way your customers shop.','ഒരു പോസ്റ്റ് കണ്ട് ഫോണിൽ ഉൽപ്പന്നങ്ങൾ നോക്കുന്ന ഒരാൾക്ക് ഒരു സംശയം ചോദിക്കണം. ഓരോ ഘട്ടവും നിങ്ങളുടെ ഉപഭോക്താക്കളുടെ സൗകര്യത്തിനനുസരിച്ച് രൂപകൽപ്പന ചെയ്യുന്നു.','कोई आपकी पोस्ट देखता है, फ़ोन पर उत्पाद पसंद करता है और एक सवाल पूछना चाहता है। हम हर कदम आपके ग्राहकों की खरीदारी की आदतों के अनुसार डिज़ाइन करते हैं।'],
quote:['Request a quote','നിരക്ക് ചോദിക്കുക','कोटेशन लें'],more:['See what’s included','ഉൾപ്പെടുന്ന സേവനങ്ങൾ','पैकेज का विवरण'],
plans:['Compare packages','പാക്കേജുകൾ താരതമ്യം ചെയ്യാം','पैकेज की तुलना करें'],
pIntro:['Choose the level of support that fits your business. Review the scope, then ask us about your project.','നിങ്ങളുടെ ബിസിനസിന് അനുയോജ്യമായ പിന്തുണ തിരഞ്ഞെടുക്കൂ. ഉൾപ്പെടുന്ന കാര്യങ്ങൾ പരിശോധിച്ച് നിങ്ങളുടെ ആവശ്യം അറിയിക്കൂ.','अपने कारोबार के अनुसार सहायता चुनें। पैकेज में शामिल काम देखें और अपनी ज़रूरत हमसे साझा करें।'],
workIntro:['Try a boutique storefront, a restaurant menu and an interiors portfolio. Each is an illustrative design you can use as a reference for your brief.','ഒരു ബൂട്ടിക് സ്റ്റോർ, റെസ്റ്റോറന്റ് മെനു, ഇന്റീരിയർ പോർട്ട്ഫോളിയോ എന്നിവ കണ്ടുനോക്കൂ. നിങ്ങളുടെ ആവശ്യങ്ങൾ വിശദീകരിക്കാൻ ഈ ഡിസൈൻ മാതൃകകൾ ഉപയോഗിക്കാം.','बुटीक स्टोर, रेस्तराँ मेन्यू और इंटीरियर पोर्टफ़ोलियो देखें। अपनी वेबसाइट का रूप समझाने के लिए इन डिज़ाइन नमूनों का इस्तेमाल करें।'],
contactIntro:['Tell us what you sell and what you want customers to do online. Choose a number and review your enquiry before sending it in WhatsApp.','നിങ്ങൾ വിൽക്കുന്നതും ഉപഭോക്താക്കൾക്ക് ഓൺലൈനിൽ വേണ്ട സൗകര്യങ്ങളും അറിയിക്കൂ. നമ്പർ തിരഞ്ഞെടുത്ത ശേഷം സന്ദേശം പരിശോധിച്ച് WhatsApp വഴി അയയ്ക്കാം.','बताएँ कि आप क्या बेचते हैं और ऑनलाइन ग्राहकों को कौन सी सुविधा देना चाहते हैं। नंबर चुनें और WhatsApp पर भेजने से पहले संदेश देख लें।'],
scope:['Included in this package','പാക്കേജിൽ ഉൾപ്പെടുന്നത്','पैकेज में शामिल'],
cta:['What would you like to build?','നിങ്ങൾക്ക് എന്താണ് ഒരുക്കേണ്ടത്?','आप क्या बनवाना चाहते हैं?'],ctaSub:['Share your idea with our studio and discuss a package that fits.','നിങ്ങളുടെ ആശയം പങ്കുവെക്കൂ. അനുയോജ്യമായ പാക്കേജ് ചർച്ച ചെയ്യാം.','अपना विचार साझा करें और ज़रूरत के अनुसार पैकेज पर बात करें।']
};
export const studioText=(k,i)=>copy[k][i];
const campaigns = [
  {
    service: 'website',
    label: ['Websites', 'വെബ് ഡിസൈൻ', 'वेबसाइट'],
    heading: copy.head, accent: copy.em, description: copy.intro
  },
  {
    service: 'social-management',
    label: ['Meta Ads', 'Meta പരസ്യങ്ങൾ', 'Meta विज्ञापन'],
    heading: ['From ad to', 'പരസ്യത്തിൽ നിന്ന്', 'विज्ञापन से'],
    accent: ['WhatsApp.', 'WhatsApp വരെ.', 'WhatsApp तक।'],
    description: ['Show a wedding menu to local families on Instagram. Let them ask about dates and guest counts in one tap.', 'വിവാഹ മെനു Instagram വഴി നാട്ടിലെ കുടുംബങ്ങളെ കാണിക്കൂ. തീയതിയും അതിഥികളുടെ എണ്ണവും WhatsApp വഴി ചോദിക്കാം.', 'स्थानीय परिवारों को Instagram पर शादी का मेन्यू दिखाएँ। वे एक टैप में तारीख और मेहमानों की संख्या पर बात कर सकते हैं।'],
    image: 'restaurant.webp', width: 768, height: 512
  },
  {
    service: 'logo',
    label: ['Branding', 'ബ്രാൻഡിങ്', 'ब्रांडिंग'],
    heading: ['Make a mark', 'നിങ്ങളുടെ ബ്രാൻഡിന്', 'अपने ब्रांड को दें'],
    accent: ['they remember.', 'ഒരു മുഖം നൽകാം.', 'एक अलग पहचान।'],
    description: ['From your logo to your business card, give customers a familiar face to recognise wherever they find you.', 'ലോഗോയിലും ബിസിനസ് കാർഡിലും ഒരേ ശൈലി കൊണ്ടുവരാം. എവിടെ കണ്ടാലും ഉപഭോക്താക്കൾക്ക് നിങ്ങളുടെ ബ്രാൻഡിനെ തിരിച്ചറിയാനാകട്ടെ.', 'लोगो से लेकर बिज़नेस कार्ड तक, एक ऐसा रूप चुनें जिससे ग्राहक आपके ब्रांड को देखते ही पहचान लें।'],
    image: 'hero.webp', width: 768, height: 512
  }
];

export function campaign(i, l, price) {
  const t = key => studioText(key, i);
  const groupLabel = ['Explore our services', 'ഞങ്ങളുടെ സേവനങ്ങൾ', 'हमारी सेवाएँ देखें'][i];
  const pause = ['Pause slideshow', 'സ്ലൈഡുകൾ നിർത്തുക', 'स्लाइड रोकें'][i];
  const play = ['Play slideshow', 'സ്ലൈഡുകൾ തുടരുക', 'स्लाइड चलाएँ'][i];
  const layers = render => campaigns.map((slide, n) =>
    `<span class="deck-layer" data-slide-copy="${n}" aria-hidden="${n !== 0}">${render(slide, n)}</span>`).join('');
  const fees = layers((slide, n) => {
    const service = services.find(item => item.id === slide.service);
    return `<span>${service.name[i]}</span> <b>${price(service)}</b>${n === 0 ? t('priceNote') : ''}`;
  });
  const pictures = campaigns.map((slide, n) => slide.image ?
    `<img class="deck-photo" draggable="false" data-slide-photo="${n}" src="/assets/${slide.image}" alt="" loading="lazy" decoding="async" width="${slide.width}" height="${slide.height}">` : '').join('');
  const selectors = campaigns.map((slide, n) => `<button type="button" class="deck-choice" data-slide-choice="${n}" data-service="${slide.service}" aria-pressed="${n === 0}" aria-controls="campaign-words"><span class="deck-index" aria-hidden="true">0${n + 1}</span><span>${slide.label[i]}</span></button>`).join('');
  const dust = Array.from({length:18}, (_, n) => `<i style="--x:${(n*37+9)%100}%;--y:${(n*53+7)%100}%;--delay:-${n%5}s"></i>`).join('');

  return `<section class="campaign studio-deck" data-active="0" aria-label="${groupLabel}">
    <div class="campaign-copy" id="campaign-words">
      <div class="studio-location"><i></i>${t('location')}</div>
      <h1 class="deck-stack">${layers(slide => `<span class="deck-line">${slide.heading[i]}</span> <em>${slide.accent[i]}</em>`)}</h1>
      <p class="deck-stack deck-description">${layers(slide => slide.description[i])}</p>
      <div class="campaign-actions"><a class="btn gold-button" href="#planner">${t('start')}<span aria-hidden="true"><svg aria-hidden="true" width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 14 14 2M3 2h11v11"/></svg></span></a><a class="plain-action" href="/${l}/pricing/">${t('see')}</a></div>
      <div class="base-price deck-stack">${fees}</div>
    </div>
    <div class="deck-art" aria-hidden="true">
      <div class="deck-frame">${pictures}
        <div class="ad-route">
          <small>${['Campaign example','പരസ്യ മാതൃക','विज्ञापन का उदाहरण'][i]}</small>
          <b>${['Wedding menu','വിവാഹ മെനു','शादी का मेन्यू'][i]}</b>
          <span>Instagram → WhatsApp</span>
          <em>${['Available for 200 guests?', '200 പേർക്ക് ഒരുക്കാമോ?', 'क्या 200 मेहमानों के लिए व्यवस्था हो सकती है?'][i]}</em>
        </div>
      </div>
      <div class="seal-stage"><canvas class="halo"></canvas><div class="instrument"><span class="arc a"></span><span class="arc b"></span><span class="arc c"></span><span class="dust">${dust}</span><div class="seal"><img draggable="false" fetchpriority="high" src="/assets/emblem.webp" width="288" height="329" alt=""></div></div></div>
    </div>
    <div class="deck-controls" hidden>
      <div class="deck-choices" role="group" aria-label="${groupLabel}">${selectors}</div>
      <button type="button" class="deck-playback" data-pause="${pause}" data-play="${play}" aria-label="${pause}">
        <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path class="deck-pause-icon" d="M6 4v12m8-12v12" fill="none" stroke="currentColor" stroke-width="2"/><path class="deck-play-icon" d="m6 3 10 7-10 7z" fill="currentColor"/></svg>
      </button>
    </div>
    <span class="deck-status" role="status"></span>
  </section>`;
}

export const completed = [
  { name: 'LK Designers & Developers', image: 'lk-project', industry: 'interior',
    category: ['Home design & construction', 'വീട് രൂപകൽപ്പനയും നിർമാണവും', 'घर का डिज़ाइन और निर्माण'],
    url: 'https://ansil73.github.io/LK-Designers-and-Developers/',
    description: [
      'A website where Kerala homeowners can explore house plans, interiors and renovation options.',
      'വീടിന്റെ പ്ലാനുകൾ, ഇന്റീരിയർ ഡിസൈനുകൾ, നവീകരണ സാധ്യതകൾ എന്നിവ പരിചയപ്പെടാൻ കേരളത്തിലെ വീട്ടുടമകൾക്കായി ഒരുക്കിയ വെബ്‌സൈറ്റ്.',
      'केरल में घर बनाने या सँवारने वालों के लिए नक्शे, इंटीरियर डिज़ाइन और नवीनीकरण के विकल्प देखने की वेबसाइट।'
    ] },
  { name: 'U Like Caterers & Events', image: 'ulike-project', industry: 'restaurants',
    category: ['Catering & events', 'കാറ്ററിങ് സേവനങ്ങൾ', 'कैटरिंग और आयोजन'], url: 'https://ansil73.github.io/web/',
    description: ['A catering and events website with menus to explore before an enquiry.', 'വിഭവങ്ങൾ കണ്ടറിഞ്ഞ് പരിപാടികൾക്കായി അന്വേഷിക്കാൻ ഒരു കാറ്ററിങ് വെബ്‌സൈറ്റ്.', 'खानपान और आयोजनों की वेबसाइट जहाँ मेन्यू देखकर पूछताछ कर सकते हैं।'] },
  { name: 'Ditto Hub', image: 'ditto-project', industry: 'fashion',
    category: ['Retail catalogue', 'ഉൽപ്പന്ന കാറ്റലോഗ്', 'रिटेल कैटलॉग'], url: 'https://ditto-hub.pages.dev/',
    description: ['A storefront for browsing watches and shoes and ordering through WhatsApp.', 'വാച്ചുകളും ഷൂസും കണ്ടു തിരഞ്ഞെടുത്ത് WhatsApp വഴി ഓർഡർ ചെയ്യാനുള്ള സ്റ്റോർ.', 'घड़ियाँ और जूते पसंद करने और WhatsApp पर ऑर्डर देने के लिए एक स्टोर।'] }
];

export function projectScreen(project) {
  const phone = project.image.replace('-project','-phone');
  return `<span class="hardware">
    <span class="screen"><img loading="lazy" width="880" height="462" src="/assets/${project.image}.webp" alt=""></span>
    <span class="handset" aria-hidden="true"><img loading="lazy" width="390" height="780" src="/assets/${phone}.webp" alt=""></span>
  </span>`;
}

export function projectCards(i) {
  const visit = ['Visit website', 'വെബ്‌സൈറ്റ് കാണുക', 'वेबसाइट देखें'][i];
  return '<div class="project-grid">' + completed.map(project => `
    <article class="project-card" data-industry="websites ${project.industry}">
      <a class="project-feature" href="${project.url}" aria-labelledby="${project.image}-title ${project.image}-visit">
        <div class="project-image">
          ${projectScreen(project)}
        </div>
        <div class="project-caption">
          <span class="project-category">${project.category[i]}</span>
          <h3 id="${project.image}-title">${project.name}</h3>
          <p>${project.description[i]}</p>
          <span class="project-visit" id="${project.image}-visit">${visit}</span>
        </div>
      </a>
    </article>`).join('') + '</div>';
}
