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
     const submitted=new FormData(form);
     const response=await fetch(form.action,{method:'POST',body:submitted,headers:{Accept:'application/json'}});
     const result=await response.json().catch(()=>null);
     if (!response.ok || !result || result.errors || result.ok===false) throw Error('Submission not confirmed');
     try { (window.dataLayer = window.dataLayer || []).push({event:'tuana_form_success',form_type:'investor',language:document.documentElement.lang}); } catch {}
     const payload=JSON.stringify(Object.fromEntries(submitted));
     // Keep email success independent from any CRM outage.
     try {
       const sync=async()=>fetch('/api/investor-intake',{method:'POST',headers:{'Content-Type':'application/json'},body:payload,keepalive:true,signal:AbortSignal.timeout(6500)});
       let synced=false;
       for(let attempt=0;attempt<2&&!synced;attempt++){
         try {const r=await sync();synced=r.ok&&(await r.json()).ok===true;if(r.status>=400&&r.status<500)break;} catch {/* Retry a temporary interruption once. */}
       }
       if(!synced)console.warn('Inquiry emailed; CRM sync not confirmed. Tuana can reconcile from email.');
     }catch{/* Existing email delivery remains confirmed. */}
     form.reset();details.open=false;status.textContent=form.dataset.sent;
   } catch {showError();}
   finally{button.disabled=false;}
 });
})();
