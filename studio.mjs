import {device} from './experience.mjs';
const copy={
completed:['Previous projects','ഞങ്ങൾ ഒരുക്കിയ വെബ്‌സൈറ്റുകൾ','हमारे पिछले प्रोजेक्ट'],
location:['Independent digital studio in Kerala','കേരളത്തിലെ ഡിജിറ്റൽ സ്റ്റുഡിയോ','केरल का डिजिटल स्टूडियो'],
head:['Give your business','നിങ്ങളുടെ ബിസിനസിന്','अपने कारोबार को दें'],
em:['a digital home.','ഒരു ഡിജിറ്റൽ വിലാസം.','एक डिजिटल पहचान।'],
intro:['We design websites, shape brands and manage social media for Kerala businesses. Give your customers a place to browse, choose and get in touch.','കേരളത്തിലെ ബിസിനസുകൾക്കായി വെബ്‌സൈറ്റുകളും ബ്രാൻഡ് ഡിസൈനും സോഷ്യൽ മീഡിയ സേവനങ്ങളും ഒരുക്കുന്നു. ഉൽപ്പന്നങ്ങൾ കാണാനും തിരഞ്ഞെടുക്കാനും നിങ്ങളെ ബന്ധപ്പെടാനും ഉപഭോക്താക്കൾക്ക് ഒരിടം.','केरल के कारोबारों के लिए हम वेबसाइट बनाते हैं, ब्रांड डिज़ाइन करते हैं और सोशल मीडिया सँभालते हैं। ग्राहकों को आपके उत्पाद देखने, चुनने और आपसे बात करने की एक जगह दें।'],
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
export function campaign(i,l,firstPrice){
const t=k=>studioText(k,i);
return `<section class="campaign"><div class="campaign-copy"><div class="studio-location"><i></i>${t('location')}</div><h1>${t('head')}<em>${t('em')}</em></h1><p>${t('intro')}</p><div class="campaign-actions"><a class="btn gold-button" href="/${l}/contact/">${t('start')}</a><a class="plain-action" href="/${l}/pricing/">${t('see')}</a></div><div class="base-price"><span>${t('from')}</span> <b>${firstPrice}</b>${t('priceNote')}</div></div><div class="seal-stage"><div class="instrument" aria-hidden="true"><span class="arc a"></span><span class="arc b"></span><span class="arc c"></span><span class="dust">${Array.from({length:18},(_,n)=>`<i style="--x:${(n*37+9)%100}%;--y:${(n*53+7)%100}%;--delay:-${n%5}s"></i>`).join('')}</span><div class="seal"><img fetchpriority="high" src="/assets/emblem.webp" width="288" height="329" alt=""></div></div></div></section>`;
}

const features = {
  build: {
    service: 'website',
    heading: ['Let customers', 'എന്തൊക്കെയുണ്ട്?', 'ग्राहकों को दिखाएँ'],
    accent: ['browse your work.', 'ഒറ്റനോട്ടത്തിൽ കാണാം.', 'आपका काम।'],
    description: ['Show your menu, products or services in one place, with a clear way for customers to ask a question or place an order.', 'മെനുവും ഉൽപ്പന്നങ്ങളും സേവനങ്ങളും ഒരിടത്ത് കാണിക്കാം. സംശയം ചോദിക്കാനും ഓർഡർ നൽകാനും ഉപഭോക്താക്കൾക്ക് എളുപ്പവഴി ഒരുക്കാം.', 'मेन्यू, उत्पाद या सेवाएँ एक जगह दिखाएँ, ताकि ग्राहक आसानी से सवाल पूछ सकें या ऑर्डर दे सकें।'],
    image: 'ulike-project.webp', width: 880, height: 462
  },
  brand: {
    service: 'logo',
    heading: ['Make a mark', 'നിങ്ങളുടെ ബ്രാൻഡിന്', 'अपने ब्रांड को दें'],
    accent: ['they remember.', 'ഒരു മുഖം നൽകാം.', 'एक अलग पहचान।'],
    description: ['From your logo to your business card, give customers a familiar face to recognise wherever they find you.', 'ലോഗോയിലും ബിസിനസ് കാർഡിലും ഒരേ ശൈലി കൊണ്ടുവരാം. എവിടെ കണ്ടാലും ഉപഭോക്താക്കൾക്ക് നിങ്ങളുടെ ബ്രാൻഡിനെ തിരിച്ചറിയാനാകട്ടെ.', 'लोगो से लेकर बिज़नेस कार्ड तक, एक ऐसा रूप चुनें जिससे ग्राहक आपके ब्रांड को देखते ही पहचान लें।'],
    image: 'hero.webp', width: 768, height: 512
  },
  grow: {
    service: 'social-management',
    heading: ['Show people', 'നിങ്ങളുടെ കഥ', 'अपने काम की'],
    accent: ['what you do.', 'പങ്കുവയ്ക്കാം.', 'कहानी दिखाएँ।'],
    description: ['Give customers a closer look at your work with posts and reels made for your Facebook and Instagram pages.', 'നിങ്ങളുടെ ഉൽപ്പന്നങ്ങളും ജോലിയുടെ പിന്നാമ്പുറവും ഫേസ്ബുക്ക്, ഇൻസ്റ്റഗ്രാം പോസ്റ്റുകളിലൂടെയും റീലുകളിലൂടെയും ഉപഭോക്താക്കളിലേക്ക് എത്തിക്കാം.', 'फ़ेसबुक और इंस्टाग्राम पर पोस्ट और रील के ज़रिए ग्राहकों को अपने उत्पाद दिखाएँ और बताएँ कि आप कैसे काम करते हैं।'],
    image: 'content-studio.webp', width: 1120, height: 640
  }
};

export function serviceFeature(key, i, l) {
  const feature = features[key];
  return `<article class="service-feature">
    <div class="feature-copy">
      <h3>${feature.heading[i]} <em>${feature.accent[i]}</em></h3>
      <p>${feature.description[i]}</p>
      <a class="textlink" href="/${l}/pricing/#${feature.service}">${studioText('more', i)}</a>
    </div>
    <div class="feature-art" data-feature-art>
      <img loading="lazy" decoding="async" draggable="false" src="/assets/${feature.image}"
        width="${feature.width}" height="${feature.height}" alt="">
    </div>
  </article>`;
}

const completed = [
  { name: 'U Like Caterers & Events', image: 'ulike-project', industry: 'restaurants',
    category: ['Catering & events', 'കാറ്ററിങ് സേവനങ്ങൾ', 'कैटरिंग और आयोजन'], url: 'https://ansil73.github.io/web/',
    description: ['A catering and events website with menus to explore before an enquiry.', 'വിഭവങ്ങൾ കണ്ടറിഞ്ഞ് പരിപാടികൾക്കായി അന്വേഷിക്കാൻ ഒരു കാറ്ററിങ് വെബ്‌സൈറ്റ്.', 'खानपान और आयोजनों की वेबसाइट जहाँ मेन्यू देखकर पूछताछ कर सकते हैं।'] },
  { name: 'Ditto Hub', image: 'ditto-project', industry: 'fashion',
    category: ['Retail catalogue', 'ഉൽപ്പന്ന കാറ്റലോഗ്', 'रिटेल कैटलॉग'], url: 'https://ditto-hub.pages.dev/',
    description: ['A storefront for browsing watches and shoes and ordering through WhatsApp.', 'വാച്ചുകളും ഷൂസും കണ്ടു തിരഞ്ഞെടുത്ത് WhatsApp വഴി ഓർഡർ ചെയ്യാനുള്ള സ്റ്റോർ.', 'घड़ियाँ और जूते पसंद करने और WhatsApp पर ऑर्डर देने के लिए एक स्टोर।'] }
];

export function projectCards(i) {
  const visit = ['Visit website', 'വെബ്‌സൈറ്റ് കാണുക', 'वेबसाइट देखें'][i];
  return '<div class="project-grid">' + completed.map(project => `
    <article class="project-card" data-industry="websites ${project.industry}">
      <a class="project-feature" href="${project.url}" aria-labelledby="${project.image}-title ${project.image}-visit">
        <div class="project-image">
          ${device(`<img loading="lazy" width="880" height="462" src="/assets/${project.image}.webp" alt="">`,project.image)}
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
