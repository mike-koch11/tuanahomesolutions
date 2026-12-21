(()=>{
 const ref=new URLSearchParams(location.search).get('planRef');
 if(!ref||!/^[a-f0-9-]{36}$/.test(ref))return;
 const key='tuanaQuote:'+ref,form=document.getElementById('contact-form'),wrap=document.createElement('section');
 form.prepend(wrap);wrap.style.cssText='padding:16px;background:#e9f1e9;color:#163d31;margin:10px 0 22px;border-radius:8px;overflow-wrap:anywhere';
 const lang=document.documentElement.lang,T=(a,b,c)=>({tr:a,en:b,es:c})[lang]||b,el=(t,s)=>{let n=document.createElement(t);n.textContent=s;return n},money=n=>new Intl.NumberFormat(lang,{style:'currency',currency:'USD'}).format(n);
 try{
 const p=JSON.parse(sessionStorage.getItem(key));if(!p?.lines?.length)throw Error();
 const info=el('details',''),list=el('div','');list.style.cssText='max-height:250px;overflow:auto';
 info.append(el('summary',T('İş listesini incele','Review scope','Revisar trabajos')+' ('+p.lines.length+')'),list);
 for(const l of p.lines)list.append(el('p',l.room+' · '+l.name+' · '+['Economy','Standard','Premium'][l.t]+' · '+l.q+' '+l.unit+' × '+money(l.price)+' = '+money(l.price*l.q)));
 const label=el('label',T('Hedef bütçemi de paylaş','Include my target budget','Compartir mi presupuesto')+' '+money(p.budget)),share=el('input','');share.type='checkbox';share.style.width='auto';label.prepend(share);
 const detach=el('button',T('Planı çıkar','Remove plan','Quitar plan'));detach.type='button';
 wrap.append(el('b',T('Ekli plan · tahmini','Attached plan · estimate','Plan adjunto · estimado')+' '+money(p.total)),info);
 if(p.budget>0)wrap.append(label);
 wrap.append(detach);
 window.getTuanaQuote=()=>({lines:p.lines.map(({i,t,q,room})=>({i,t,q,room})),budget:share.checked?p.budget:null});
 window.clearTuanaQuote=detach.onclick=()=>{sessionStorage.removeItem(key);wrap.remove();window.getTuanaQuote=null;let u=new URL(location.href);u.searchParams.delete('planRef');history.replaceState(null,'',u)};
 }catch{wrap.textContent=T('Plan yüklenemedi. Hesaplayıcıdan yeniden ekleyin.','Plan unavailable. Please reattach it from the planner.','El plan no está disponible. Vuelve a adjuntarlo desde la calculadora.')}
})();
