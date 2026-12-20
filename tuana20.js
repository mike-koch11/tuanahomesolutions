(()=>{
const q=s=>document.querySelector(s),lang=document.documentElement.lang,T=(en,tr,es)=>({en,tr,es})[lang]||en;
q('#lang20').onchange=e=>location.assign(e.target.value+location.search+location.hash);
const menu=q('#hamburger'),nav=q('#mobile-menu');
if(!document.body.dataset.legacy)menu.onclick=()=>{menu.setAttribute('aria-expanded',String(nav.classList.toggle('visible')))};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('visible'))menu.click()});
const money=x=>x.toLocaleString({tr:'tr-TR',en:'en-US',es:'es-US'}[lang],{style:'currency',currency:'USD',maximumFractionDigits:0});
function bindNote(send,target,status,fields,names,out,intro,budget){
 let previous='';
 send.onclick=()=>{
 if(!fields.every(x=>x.validity.valid)){fields.find(x=>!x.validity.valid).reportValidity();return}
 const summary=intro+' (USD)\n'+fields.map((x,i)=>names.split('|')[i]+' '+x.value).join(' · ')+'\n'+out.innerText;
 const old=target.value,updated=previous&&old.includes(previous)?old.replace(previous,summary):[old,summary].filter(Boolean).join('\n\n');
 if(target.maxLength>0&&updated.length>target.maxLength){status.textContent=T('Shorten the note to fit the calculation.','Hesabı eklemek için notunuzu kısaltın.','Acorta la nota para incluir el cálculo.');return}
 target.value=updated;previous=summary;target.dispatchEvent(new Event('input',{bubbles:true}));
 const dest=q(budget?'#contact':'#investor-profile');dest.scrollIntoView({block:'start'});dest.setAttribute('tabindex','-1');dest.focus({preventScroll:true});
 };
}
for(const id of ['satis','kira']){
 const el=q('#'+id),target=q('#investor-intake textarea[name=notes]');if(!el||!target)continue;
 const row=document.createElement('div'),send=document.createElement('button'),status=document.createElement('span');
 row.className='act25';send.type='button';send.textContent=T('Add to investor inquiry','Yatırım talebime ekle','Añadir a mi consulta');status.setAttribute('role','status');row.append(send,status);el.append(row);
 const fields=[...el.querySelectorAll('input')];
 if(fields.length)bindNote(send,target,status,fields,fields.map(x=>x.parentElement.textContent).join('|'),el.querySelector('output'),el.querySelector('h3').textContent,false)
}
function model(id,names,values,run){
 const el=q('#'+id);if(!el)return;
 const form=el.querySelector('.grid20'),out=el.querySelector('output');
 const fields=names.split('|').map((n,i)=>{const l=document.createElement('label'),a=document.createElement('input');l.textContent=n;a.type='number';a.min=0;a.step='any';a.required=true;a.max=n.includes('%')?100:999999999;a.value=values[i];l.append(a);form.append(l);return a});
 function update(){out.innerText=fields.every(a=>a.validity.valid)?run(...fields.map(a=>a.valueAsNumber)):T('Check all fields','Alanları kontrol edin','Revise los campos')}

 const budget=id==='budget20',target=q(budget?'#contact-form textarea[name=message]':'#investor-intake textarea[name=notes]');
 const row=document.createElement('div'),send=document.createElement('button'),reset=document.createElement('button'),status=document.createElement('span');
 row.className='act25';send.type=reset.type='button';status.setAttribute('role','status');
 send.textContent=budget?T('Add range to estimate request','Aralığı teklif talebime ekle','Añadir el rango a mi solicitud'):T('Add scenario to investor inquiry','Senaryoyu yatırım talebime ekle','Añadir el escenario a mi consulta');
 reset.textContent=T('Reset example','Örneği sıfırla','Restablecer ejemplo');
 if(target)row.append(send);row.append(reset,status);el.append(row);
 const refresh=()=>{update();send.disabled=!fields.every(a=>a.validity.valid)||fields[0].valueAsNumber<=0||(budget&&fields[1].valueAsNumber>fields[2].valueAsNumber);status.textContent=''};
 reset.onclick=()=>{fields.forEach((x,i)=>x.value=values[i]);refresh()};
 const intro=budget?T('Remodeling scenario','Tadilat senaryosu','Escenario de obra'):T('Cash purchase scenario','Peşin alım senaryosu','Escenario de compra al contado');
 if(target)bindNote(send,target,status,fields,names,out,intro,budget);
 form.oninput=refresh;refresh()
}
model('budget20',T('Area (ft²)|Low quote ($/ft²)|High quote ($/ft²)|Other costs ($)|Contingency (%)','Alan (ft²)|Düşük teklif ($/ft²)|Yüksek teklif ($/ft²)|Diğer giderler ($)|Beklenmeyen gider (%)','Superficie (ft²)|Presupuesto bajo ($/ft²)|Presupuesto alto ($/ft²)|Otros costos ($)|Imprevistos (%)'),[1000,20,30,0,10],(a,b,c,d,e)=>c<b||!a?T('Check the range','Aralığı kontrol edin','Revise el rango'):money((a*b+d)*(1+e/100))+' – '+money((a*c+d)*(1+e/100)));
model('rent20',T('Purchase price|Closing (%)|Coordination (%)|Renovation|Monthly rent|Vacancy (%)|Management (%)|Annual tax|Annual insurance|Monthly HOA|Monthly maintenance|Tenant placement, year 1|Other annual costs','Alım fiyatı|Tapu ve kapanış (%)|Organizasyon (%)|Tadilat|Aylık kira|Boş kalma (%)|Yönetim (%)|Yıllık emlak vergisi|Yıllık sigorta|Aylık aidat|Aylık bakım|İlk yıl kiracı bulma|Diğer yıllık giderler','Precio de compra|Cierre (%)|Coordinación (%)|Renovación|Alquiler mensual|Vacancia (%)|Administración (%)|Impuesto anual|Seguro anual|HOA mensual|Mantenimiento mensual|Colocación inicial|Otros gastos anuales'),[250000,2,1,25000,2300,5,8,5000,3000,0,100,1000,0],(p,c,a,r,m,v,g,t,i,h,b,l,o)=>{
 const total=p*(1+(c+a)/100)+r;
 if(!total||!p)return '—';
 const percent=n=>(n*100/total).toLocaleString(lang,{maximumFractionDigits:2})+'%';
 return T('Total cash','Toplam yatırım','Inversión total')+'  '+money(total)+'\n'+T('Annual net · Year 1 net / yield · Recurring yield','Yıllık net · İlk yıl net / getiri · Sonraki yılların getirisi','Neto anual · Neto año 1 / rendimiento · Rendimiento recurrente')+'\n'+[-1,0,1].map((s,j)=>{
 const n=12*m*(1+.05*s)*(1-Math.max(0,Math.min(100,v-2*s))/100)*(1-g/100)-(t+i+12*(h+b)+o)*(1-.05*s);
 return T(['Conservative','Base','Optimistic'],['Temkinli','Baz','İyimser'],['Prudente','Base','Optimista'])[j]+'   '+money(n)+' · '+money(n-l)+' / '+percent(n-l)+' · '+percent(n)}).join('\n')
});
const form=q('#contact-form');
if(form){
 const groups=[...form.children].filter(e=>e.matches('.form-row,.form-group,.form20'));
 if(groups.length>=4){
 const next=document.createElement('button'),prev=document.createElement('button'),submit=form.querySelector('[type=submit]'),note=document.createElement('p');
 let step=0;next.type=prev.type='button';next.className=prev.className='btn btn-gold';next.textContent=T('Next','Devam','Siguiente');prev.textContent=T('Back','Geri','Atrás');form.prepend(note);submit.before(prev,next);
 const show=()=>{groups.forEach((g,i)=>g.style.display=(Math.floor(i*3/groups.length)===step?'':'none'));note.textContent=(step+1)+' / 3';prev.style.display=step?'':'none';next.style.display=step===2?'none':'';submit.style.display=step===2?'':'none'};
 note.setAttribute('role','status');note.tabIndex=-1;const move28=()=>{show();note.focus({preventScroll:true});form.scrollIntoView({block:'start'})};next.onclick=()=>{for(const x of form.elements)if(x.offsetWidth&&!x.reportValidity())return;step++;move28()};prev.onclick=()=>{step--;move28()};form.addEventListener('submit',e=>{if(step<2){e.preventDefault();e.stopImmediatePropagation();next.click()}},true);form.addEventListener('reset',()=>{step=0;show()});show()
 }}
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;const event=a.protocol==='tel:'?'call':a.pathname==='/portal'?'portal':a.hash==='#contact'?'estimate':a.hash==='#investor-profile'?'investor':null;if(event&&Array.isArray(window.dataLayer))window.dataLayer.push({event:'tuana_'+event,language:lang})})
})();

;(()=>{
const projects={"colleyville-project": "Colleyville", "dallas-i-project": "Dallas I", "lewisville-project": "Lewisville", "dallas-ii-project": "Dallas II", "fairview-project": "Fairview", "plano-i-project": "Plano I", "mckinney-project": "McKinney", "benbrook-project": "Benbrook", "heath-project": "Heath", "garland-i-project": "Garland I", "denton-project": "Denton", "garland-ii-project": "Garland II", "plano-ii-project": "Plano II"},slug=location.pathname.split('/').pop().replace(/\.html$/,'');
if(Object.hasOwn(projects,slug)){
 for(const a of document.querySelectorAll('main a[href$="remodeling#contact"]')){
 const u=new URL(a.href);u.searchParams.set('project',slug);a.href=u.href
 }}
const source=new URLSearchParams(location.search).get('project'),field=document.querySelector('#contact-form textarea[name=message]');
if(field&&!field.value&&Object.hasOwn(projects,source)){
const name=projects[source];
field.value=({en:'I liked the '+name+' project. I’d like an estimate for similar work.',tr:name+' projesini beğendim. Benzer bir tadilat için teklif almak istiyorum.',es:'Me gustó el proyecto de '+name+'. Quisiera una cotización para un trabajo similar.'})[document.documentElement.lang]||'';
}
})();

(()=>{
 const menu=document.querySelector('#mobile-menu'),button=document.querySelector('#hamburger');
 if(!menu||!button)return;
 document.addEventListener('click',e=>{
 if(menu.classList.contains('visible')&&!button.contains(e.target)&&(e.target.closest('a')||!menu.contains(e.target))){
 menu.classList.remove('visible');button.classList.remove('open');button.setAttribute('aria-expanded','false')
 }});
})();
