(() => {
 const form=document.getElementById('investor-intake');
 const details=document.getElementById('ip-details');
 if (!form || !details) return;
 function syncProfileLinks() {
   const current=location.hash;
   const target=['#walkthrough','#talep','#investor-profile'].includes(current)?'#investor-profile':(['#proje','#hesap'].includes(current)?current:'');
   document.querySelectorAll('.languages a').forEach(a=>{a.hash=target;});
 }
 syncProfileLinks();window.addEventListener('hashchange',syncProfileLinks);
 // Same endpoint as the existing consultation form; no private data is stored in browser storage.
 const status=form.querySelector('[role=status]'),button=form.querySelector('[type=submit]');
 function showError() {
   status.textContent=form.dataset.error+' ';
   const mail=document.createElement('a');mail.href='mailto:mike@tuanahomesolutions.com';mail.textContent='mike@tuanahomesolutions.com';status.append(mail);
 }
 form.addEventListener('submit',async event=>{
   event.preventDefault();
   if (button.disabled) return;
   button.disabled=true;status.textContent=form.dataset.sending;
   try {
     const response=await fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});
     const result=await response.json().catch(()=>null);
     if (!response.ok || !result || result.errors || result.ok===false) throw Error('Submission not confirmed');
     form.reset();details.open=false;status.textContent=form.dataset.sent;
   } catch {showError();}
   finally{button.disabled=false;}
 });
})();
