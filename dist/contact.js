(() => {
  const langIndex=()=>Math.max(0,['en','ml','hi'].indexOf(document.documentElement.lang.split('-')[0]));
  // Clean only the two prose fields. Keep names, phone numbers and budgets intact.
  function cleanWords(field){
    const value=field.value;
    const strip=text=>text.replace(/\p{N}/gu,'');
    const cleaned=strip(value);
    if(cleaned===value)return;
    const start=strip(value.slice(0,field.selectionStart)).length;
    const end=strip(value.slice(0,field.selectionEnd)).length;
    field.value=cleaned;
    field.setSelectionRange(start,end);
  }
  for(const type of ['input','change','compositionend']){
    document.addEventListener(type,event=>{
      if(event.isComposing || !event.target.matches('[data-words]'))return;
      cleanWords(event.target);
      event.target.setCustomValidity('');
    });
  }

  function setupPlanner(planner){
    const fields=[...planner.querySelectorAll('label')];
    const {business,service}=planner.elements;
    const next=planner.querySelector('[data-next]');
    const back=planner.querySelector('[data-back]');
    const finish=planner.querySelector('[type=submit]');
    function step(index,focus=true){
      fields.forEach((field,n)=>field.hidden=Math.floor(n/2)!==index);
      back.hidden=index===0;
      next.hidden=index===1;
      finish.hidden=index===0;
      planner.querySelector('output').textContent='0'+(index+1)+' / 02';
      if(focus)fields[index*2].querySelector('select').focus();
    }
    function validBusiness(){
      cleanWords(business);
      business.value=business.value.trim();
      business.setCustomValidity('');
      if(/\p{L}/u.test(business.value))return business.reportValidity();
      step(0,false);
      business.setCustomValidity([
        'Please enter your business type.',
        'ബിസിനസിന്റെ തരം നൽകൂ.',
        'कृपया अपने व्यवसाय का प्रकार दर्ज करें।'
      ][langIndex()]);
      business.reportValidity();
      return false;
    }
    step(0,false);
    finish.disabled=false;
    next.onclick=()=>{if(validBusiness())step(1)};
    back.onclick=()=>step(0);
    for(const link of document.querySelectorAll('a[href="#planner"]')){
      link.addEventListener('click',()=>{
        const id=link.dataset.service || document.querySelector('.deck-choice[aria-pressed=true]').dataset.service;
        service.querySelector('[data-id="'+id+'"]').selected=true;
        if(link.dataset.brief)business.value=link.dataset.brief;
        business.setCustomValidity('');
        step(0,false);
      });
    }
    const dialog=document.querySelector('.mw-chooser');
    const choices=[...dialog.querySelectorAll('.mw-choice')].map(a=>[a,a.href]);
    planner.addEventListener('submit',event=>{
      event.preventDefault();
      if(!validBusiness())return;
      if(!next.hidden){step(1);return}
      const lines=fields.map(label=>label.querySelector('span').textContent+': '+label.querySelector('input,select').value);
      for(const [a,original] of choices){
        const url=new URL(original);
        url.searchParams.set('text',url.searchParams.get('text')+'\n'+lines.join('\n'));
        a.href=url.href;
      }
      dialog.showModal();
    });
    dialog.addEventListener('close',()=>{for(const [a,original] of choices)a.href=original});
  }
  const planner=document.querySelector('.plan-form');
  if(planner)setupPlanner(planner);

  function selectService(){
    const select=document.querySelector('#mw-enquiry [name="service"]');
    const requested=new URLSearchParams(location.search).get('service');
    if(select && requested && [...select.options].some(o=>o.value===requested)) select.value=requested;
  }
  selectService();
  document.addEventListener('mw:pagechange',selectService);
  document.addEventListener('click',async event=>{
    const button=event.target.closest('button');
    const dialog=document.querySelector('.mw-chooser');
    if(button?.matches('[data-open-phone]')) dialog?.showModal();
    if(button?.matches('[data-close-phone]') || event.target===dialog) dialog?.close();
    if(!button?.matches('.mw-copy'))return;
    const result=button.closest('.mw-result'), area=result.querySelector('textarea');
    const labels=JSON.parse(document.querySelector('#mw-enquiry').dataset.strings);
    let copied=false;
    try{await navigator.clipboard.writeText(area.value);copied=true;}catch{
      area.focus();area.select();
      try{copied=document.execCommand('copy');}catch{}
    }
    result.querySelector('.mw-status').textContent=labels[copied?'copied':'manual'][langIndex()];
  });
  document.addEventListener('submit',event=>{
    const form=event.target;
    if(form.id!=='mw-enquiry')return;
    event.preventDefault();
    const words=JSON.parse(form.dataset.strings);
    const fields=form.elements;
    const err=form.querySelector('.mw-error');
    form.nextElementSibling.hidden=true;
    cleanWords(fields.details);
    for(const input of form.querySelectorAll('[required]')){
      if(!input.value.trim() || (input===fields.details && !/\p{L}/u.test(input.value))){
        input.setAttribute('aria-invalid','true');
        err.textContent=input.labels[0].querySelector('span').textContent+' · '+words.error[langIndex()];
        input.focus();return;
      }
    }
    err.textContent='';
    const recipient=fields.recipient.value;
    const i=['en','ml','hi'].indexOf(fields.language.value);
    const msg=k=>words[k][i];
    const services=JSON.parse(form.dataset.services);
    const service=services.find(s=>s.id===fields.service.value)?.names[i] || msg('general');
    const lines=[msg('greeting'),msg('name')+': '+fields.name.value.trim()];
    for(const key of ['business','phone']){
      if(fields[key].value.trim())lines.push(msg(key)+': '+fields[key].value.trim());
    }
    lines.push(msg('service')+': '+service,msg('language')+': '+fields.language.selectedOptions[0].textContent,msg('details')+': '+fields.details.value.trim());
    const text=lines.join('\n');
    const result=form.nextElementSibling;
    result.hidden=false;
    result.querySelector('textarea').value=text;
    result.querySelector('.mw-open').href='https://wa.me/'+recipient+'?text='+encodeURIComponent(text);
    result.querySelector('.mw-status').textContent='';
    result.querySelector('h3').focus();
  });
  document.addEventListener('input',event=>{
    const form=event.target.closest('#mw-enquiry');
    if(form){
      event.target.removeAttribute('aria-invalid');
      form.querySelector('.mw-error').textContent='';
      form.nextElementSibling.hidden=true;
    }
  });
  function enableEnquiry(){
    const submit=document.querySelector('#mw-enquiry button[type=submit]');
    if(submit)submit.disabled=false;
  }
  enableEnquiry();
  document.addEventListener('mw:pagechange',enableEnquiry);
})();
