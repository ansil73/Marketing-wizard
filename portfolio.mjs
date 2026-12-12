import {completed, projectScreen} from './studio.mjs';
import {tr} from './experience.mjs';

// The first three examples use published sites. The others are interactive briefs.
const industries = [
  {
    name: ['Construction','നിർമാണം','निर्माण'],
    project: completed[0],
    story: ['Families can move from a house design to the construction process and discuss their own plans with LK.',
      'വീടിന്റെ ഡിസൈനും നിർമാണ ഘട്ടങ്ങളും കണ്ടശേഷം സ്വന്തം പ്ലാനിനെക്കുറിച്ച് LKയുമായി സംസാരിക്കാം.',
      'परिवार घर का डिज़ाइन और निर्माण के चरण देखकर अपनी योजना पर LK से बात कर सकते हैं।'],
    idea: ['Show a house design in a local ad and invite a consultation.', 'വീടിന്റെ ഡിസൈൻ പരസ്യത്തിൽ കാണിച്ച് ചർച്ചയ്ക്ക് ക്ഷണിക്കാം.', 'स्थानीय विज्ञापन में घर का डिज़ाइन दिखाकर सलाह के लिए आमंत्रित करें।']
  },
  {
    name: ['Catering','കാറ്ററിങ്','कैटरिंग'],
    project: completed[1],
    story: ['Guests can explore menus and live counters, then share their event details with the caterer on WhatsApp.',
      'മെനുവും ലൈവ് കൗണ്ടറുകളും കണ്ടശേഷം പരിപാടിയുടെ വിവരങ്ങൾ WhatsApp വഴി അറിയിക്കാം.',
      'मेन्यू और लाइव काउंटर देखकर ग्राहक अपने कार्यक्रम की जानकारी WhatsApp पर भेज सकते हैं।'],
    idea: ['Take a wedding reel straight to a menu enquiry.', 'വിവാഹ റീലിൽ നിന്ന് നേരിട്ട് മെനു അന്വേഷിക്കാം.', 'शादी की रील से सीधे मेन्यू की जानकारी माँगने का विकल्प दें।']
  },
  {
    name: ['Retail','റീട്ടെയിൽ','रिटेल'],
    project: completed[2],
    story: ['Shoppers can browse shoes and watches on their phones and ask about a specific item on WhatsApp.',
      'ഫോണിൽ ഷൂസും വാച്ചുകളും നോക്കി ഇഷ്ടമുള്ള ഉൽപ്പന്നത്തെക്കുറിച്ച് WhatsApp വഴി ചോദിക്കാം.',
      'ग्राहक फ़ोन पर जूते और घड़ियाँ देखकर किसी खास उत्पाद के बारे में WhatsApp पर पूछ सकते हैं।'],
    idea: ['Link a new arrival ad to the matching collection.', 'പുതിയ ഉൽപ്പന്നത്തിന്റെ പരസ്യത്തിൽ നിന്ന് അതിന്റെ കളക്ഷനിലേക്ക് എത്തിക്കാം.', 'नए उत्पाद का विज्ञापन उसी कलेक्शन से जोड़ें।']
  },
  {
    name: ['Restaurants','റെസ്റ്റോറന്റ്','रेस्तराँ'], image: 'restaurant', service: 'qr-menu',
    title: ['A menu for every table','ഓരോ മേശയിലും ഒരു മെനു','हर टेबल पर मेन्यू'],
    story: ['Scan a table QR code and switch between breakfast and lunch on your phone.', 'മേശയിലെ QR കോഡ് സ്കാൻ ചെയ്ത് പ്രഭാതഭക്ഷണവും ഉച്ചഭക്ഷണവും ഫോണിൽ കാണാം.', 'टेबल पर QR कोड स्कैन करके नाश्ता या दोपहर का मेन्यू चुनें।'],
    options: [['Breakfast','പ്രഭാതഭക്ഷണം','नाश्ता'],['Lunch','ഉച്ചഭക്ഷണം','दोपहर']],
    items: [['Appam & stew','അപ്പവും സ്റ്റ്യൂവും','अप्पम और स्टू'],['Kerala meals','കേരള ഊണ്','केरल थाली']],
    idea: ['Promote a lunch special to nearby diners.', 'സമീപത്തുള്ളവർക്ക് ഉച്ചഭക്ഷണ ഓഫർ കാണിക്കാം.', 'आसपास के लोगों को लंच का ऑफ़र दिखाएँ।']
  },
  {
    name: ['Real estate','റിയൽ എസ്റ്റേറ്റ്','रियल एस्टेट'], image: 'studio', service: 'booking',
    title: ['From listing to viewing','വീട് നേരിൽ കാണാം','घर देखने की बुकिंग'],
    story: ['Let buyers choose a home type and ask for a viewing time.', 'വീടിന്റെ തരം തിരഞ്ഞെടുത്ത് നേരിൽ കാണാൻ സമയം ചോദിക്കാം.', 'खरीदार घर चुनकर उसे देखने का समय पूछ सकते हैं।'],
    options: [['Apartment','ഫ്ലാറ്റ്','फ़्लैट'],['Villa','വില്ല','विला']],
    items: [['2 bedrooms · Balcony','2 മുറികൾ · ബാൽക്കണി','2 बेडरूम · बालकनी'],['3 bedrooms · Garden','3 മുറികൾ · പൂന്തോട്ടം','3 बेडरूम · बगीचा']],
    idea: ['Invite a site visit from a walkthrough video.', 'വീഡിയോ കണ്ട് നേരിൽ സന്ദർശിക്കാൻ ക്ഷണിക്കാം.', 'वीडियो टूर से साइट विज़िट के लिए बुलाएँ।']
  },
  {
    name: ['Wedding rentals','വിവാഹ വസ്ത്രങ്ങൾ','शादी के कपड़े'], image: 'boutique', service: 'whatsapp-business',
    title: ['A rental catalogue','വാടകയ്ക്ക് വസ്ത്രങ്ങൾ','किराये का कैटलॉग'],
    story: ['Browse wedding outfits by occasion and check availability for the event date.', 'ചടങ്ങിന് ചേരുന്ന വസ്ത്രം തിരഞ്ഞെടുത്ത് ആവശ്യമായ തീയതിയിൽ ലഭ്യമാണോ എന്ന് ചോദിക്കാം.', 'समारोह के हिसाब से कपड़े चुनें और अपनी तारीख पर उपलब्धता पूछें।'],
    options: [['Wedding','വിവാഹം','शादी'],['Reception','റിസപ്ഷൻ','रिसेप्शन']],
    items: [['Gold silk sari','സ്വർണനിറമുള്ള പട്ടുസാരി','सुनहरी सिल्क साड़ी'],['Maroon silk sari','മെറൂൺ പട്ടുസാരി','मरून सिल्क साड़ी']],
    idea: ['Let brides ask about a fitting from a collection ad.', 'കളക്ഷന്റെ പരസ്യത്തിൽ നിന്ന് വസ്ത്രം പരീക്ഷിക്കാൻ സമയം ചോദിക്കാം.', 'कलेक्शन के विज्ञापन से ट्रायल का समय पूछने दें।']
  }
];

function sample(item,i) {
  return `<div class="sample-stage">
    <img src="/assets/${item.image}.webp" loading="lazy" alt="">
    <div class="sample-options">
      ${item.options.map((label,n)=>`<button type="button" data-option="${n}" aria-pressed="${!n}">${label[i]}</button>`).join('')}
      <output>${item.items.map((label,n)=>`<span ${n?'hidden':''}>${label[i]}</span>`).join('')}</output>
    </div>
  </div>`;
}

export function portfolio(i,l) {
  const heading = ['What business do you run?', 'നിങ്ങളുടെ ബിസിനസ് എന്താണ്?', 'आपका कारोबार क्या है?'][i];
  const visit = ['Visit website','വെബ്‌സൈറ്റ് കാണുക','वेबसाइट देखें'][i];
  const demo = ['Demo concept · not a client project','ഡിസൈൻ മാതൃക · ക്ലയന്റ് പ്രോജക്ടല്ല','डिज़ाइन का नमूना · ग्राहक का प्रोजेक्ट नहीं'][i];
  return `<section class="section folio" id="projects">
    <div class="section-head"><h2>${heading}</h2>
      <a class="textlink" href="/${l}/work/">${['All work','എല്ലാ പ്രോജക്ടുകളും','सभी प्रोजेक्ट'][i]} <svg aria-hidden="true" width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 14 14 2M3 2h11v11"/></svg></a>
    </div>
    <div class="industry-picker pills" role="group" aria-label="${heading}">
      ${industries.map((item,n)=>`<button aria-pressed="${!n}" aria-controls="case-${n}">${item.name[i]}</button>`).join('')}
    </div>
    ${industries.map((item,n)=>{
      const project = item.project;
      return `<article class="case" id="case-${n}" ${n?'hidden':''}>
        ${project ? `<div class="case-stage project-card" data-industry="${project.industry}">
          <div class="case-mode pills">${['desktop','mobile'].map((mode,j)=>`<button data-preview="${mode}" aria-pressed="${!j}">${tr(mode,i)}</button>`).join('')}</div>
          <a href="${project.url}" aria-label="${visit} · ${project.name}">${projectScreen(project)}</a>
        </div>` : sample(item,i)}
        <div class="case-notes">
          <span class="project-category">${project?project.category[i]:demo}</span>
          <h3>${project?project.name:item.title[i]}</h3>
          <p>${item.story[i]}</p>
          <div class="ad-idea"><strong>${['Meta ad idea','Meta പരസ്യ ആശയം','Meta विज्ञापन का सुझाव'][i]}</strong> ${item.idea[i]}</div>
          <div class="case-links">
            ${project?`<a class="textlink" href="${project.url}">${visit} <svg aria-hidden="true" width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 14 14 2M3 2h11v11"/></svg></a>`:''}<a class="textlink" href="#planner" data-brief="${item.name[i]}" data-service="${item.service||'website'}">${['Plan mine','എനിക്കും വേണം','मेरा प्रोजेक्ट'][i]} ↓</a>
          </div>
        </div>
      </article>`;
    }).join('')}
  </section>`;
}
