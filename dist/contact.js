(() => {
  const langIndex=()=>Math.max(0,['en','ml','hi'].indexOf(document.documentElement.lang.split('-')[0]));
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
    for(const input of form.querySelectorAll('[required]')){
      if(!input.value.trim()){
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
