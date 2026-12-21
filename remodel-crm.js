(()=>{
const $=id=>document.getElementById(id),el=(tag,text)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;return e},stages=['Yeni başvuru','İlk görüşme','Keşif','Teklif','Onay','Uygulama','Teslim','Beklemede','Kapalı'];
let jobs=[],offset=0,selected=null,dirty=false;
const say=s=>$('status').textContent=s;
async function request(body){
 const r=await fetch('/api/staff',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'remodel-admin',body}),cache:'no-store'});
 if(!r.ok)throw Error(r.status===409?'Kayıt başka bir yerde değişti. Yeniden yükleyin.':r.status===401||r.status===403?'Yönetici girişi gerekiyor. /admin üzerinden giriş yapın.':'CRM bağlantısı kurulamadı. Formspree gelen kutusunu kontrol edin.');
 return r.json()
}
function act(b,fn){b.onclick=async()=>{b.disabled=true;try{await fn()}catch(e){say(e.message)}finally{b.disabled=false}}}
function options(e,arr){for(let v of arr)e.add(new Option(v,v))}
options($('filter'),['Tüm aşamalar',...stages]);
const clear=()=>!dirty||confirm('Kaydedilmemiş değişikliklerden vazgeçilsin mi?');
const money=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(n);
let book,editing=false;
const keyFor=l=>l.i+'_'+l.t;
const panel=el('details'),summary=el('summary','Şirket içi maliyet kütüphanesi'),query=el('input'),rowsBox=el('div'),commit=el('button','Maliyetleri kaydet'),count=el('p');
panel.id='costBook';query.placeholder='İş adı veya numarası ara';commit.className='primary';
panel.append(summary,el('p','Her iş için malzeme ve işçilik dahil birim maliyetinizi USD olarak girin. Boş alanlar hesaplanmaz. Kaydedilmiş tekliflerin tutarı değişmez.'),query,count,rowsBox,commit);
$('app').prepend(panel);
function showBook(){
 let draft={...book.costs};
 const tally=()=>count.textContent=Object.keys(draft).length+' / '+book.catalog.length*3+' birim maliyet girildi'+(editing?' · Kaydedilmedi':'');
 const draw=()=>{
 rowsBox.replaceChildren();tally();
 for(let {id,name,unit} of book.catalog){
 if(!(id+' '+name).toLocaleLowerCase('tr').includes(query.value.trim().toLocaleLowerCase('tr')))continue;
 const row=el('div');row.append(el('b',id+' · '+name+' / '+unit));
 ['Economy','Standard','Premium'].forEach((tier,t)=>{
 let k=id+'_'+t,x=el('input'),lab=el('label',tier);
 x.type='number';x.step='.01';x.min=0;x.max=999999999;x.placeholder='—';x.value=draft[k]??'';
 x.oninput=()=>{editing=true;if(x.validity.badInput)draft[k]=NaN;else if(x.value==='')delete draft[k];else draft[k]=+x.value;tally()};
 lab.append(x);row.append(lab)
 });rowsBox.append(row)
 }}
 query.oninput=draw;draw();
 act(commit,async()=>{
 if(!editing)return;
 if(!Object.values(draft).every(v=>Number.isFinite(v)&&v>=0&&v<=999999999&&+v.toFixed(2)===v))return say('Geçerli, en fazla iki ondalıklı maliyet girin.');
 rowsBox.inert=true;query.disabled=true;
 try{Object.assign(book,await request({op:'saveBook',revision:book.revision,costs:draft}));editing=false;tally();say('Maliyetler kaydedildi. Açık plandaki eksikleri doldurabilirsiniz.')}
 finally{rowsBox.inert=false;query.disabled=false}
 })
}
window.addEventListener('beforeunload',e=>{if(editing||dirty){e.preventDefault();e.returnValue=''}});
function paint(){
 const m=$('metrics');m.replaceChildren();
 for(let [key,value] of [['Bu sayfadaki kayıtlar',jobs.length],['Teklif toplamı',money(jobs.reduce((s,j)=>s+(j.quote||0),0))],['Tahsil edilen',money(jobs.reduce((s,j)=>s+(j.paid||0),0))]]){
 let e=el('div',key);e.append(el('b',value));m.append(e)}
 const l=$('list');l.replaceChildren();for(let job of jobs){
 if($('filter').selectedIndex&&job.stage!==$('filter').value||![job.customer,job.city,job.email].join(' ').toLowerCase().includes($('search').value.toLowerCase().trim()) )continue;
 let b=el('button',job.customer);b.append(el('small',[job.city,job.service,job.stage].filter(Boolean).join(' · ')));if(selected===job)b.className='sel';b.onclick=()=>{if(clear())open(job)};l.append(b)}
 if(!l.childElementCount)l.append(el('p','Eşleşen başvuru yok.'))
}
function open(j){
 selected=j;dirty=false;paint();const c=$('card');c.replaceChildren();if(!j){c.append(el('p','Başvuru seçin.'));return}
 c.append(el('small',new Date(j.created_at).toLocaleString('tr-TR')+' · '+j.locale),el('h2',j.customer),el('p',[j.email,j.phone,j.city].filter(Boolean).join(' · ')),el('b',j.service),el('p',j.message));
 const fields=el('div');fields.className='pair';c.append(fields);const input={};
 for(const [k,name,type] of [['stage','Aşama','select'],['visit','Keşif · cihaz saati','datetime-local'],['quote','Teklif ($)','number'],['paid','Alınan ödeme ($)','number'],['progress','Tamamlanma (%)','number'],['notes','İç not · müşteriye görünmez','textarea']]){
 let l=el('label',name),x=input[k]=el(['select','textarea'].includes(type)?type:'input');
 if(type==='select')options(x,stages);else if(type!=='textarea')x.type=type;
 if(type==='number'){x.min=0;x.step=k==='progress'?1:.01;if(k==='progress')x.max=100}
 if(k==='visit'&&j.visit){let d=new Date(j.visit);x.value=new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,16)}else x.value=j[k]??'';
 x.oninput=()=>dirty=true;l.append(x);fields.append(l)}
 let pricing;
 if(j.scope?.lines?.length){
 const scope=j.scope,block=el('section'),table=el('div'),out=el('p'),costs=[];
 block.className='calc';table.className='scopeList';
 block.append(el('h2','Müşterinin planı'),el('p',scope.lines.length+' kalem · Tahmin '+money(scope.total)+(scope.budget!=null?' · Hedef '+money(scope.budget):' · Hedef paylaşılmadı')),el('b','Şirket içi birim maliyetler'),table);
 function num(n,label,max=999999999){let x=el('input');x.type='number';x.setAttribute('aria-label',label);x.placeholder='Birim maliyet';x.min=0;x.max=max;x.step='.01';x.value=n??'';x.oninput=()=>{dirty=true;calc()};return x}
 scope.lines.forEach((l,k)=>{
 let row=el('div'),name=el('div',l.name),x=num(j.pricing?j.pricing.costs[k]:book?.costs[keyFor(l)],l.name+' birim maliyeti');
 name.append(el('small',l.room+' · '+['Economy','Standard','Premium'][l.t]+' · '+l.q+' '+l.unit+' × '+money(l.price)+' = '+money(l.amount)));
 costs.push(x);row.append(name,x);table.append(row)
 });
 let extra=num(j.pricing?.extra??0,'Ek maliyet'),margin=num(j.pricing?.margin??0,'Brüt marj',99.99),pair=el('div');pair.className='pair';
 for(let [v,x] of [['Ek maliyet ($)',extra],['Hedef brüt marj (%)',margin]]){let lab=el('label',v);lab.append(x);pair.append(lab)}
 const use=el('button','Teklif tutarına aktar'),print=el('button','Müşteri teklifini yazdır / PDF');
 let target;
 function calc(){
 const missing=costs.filter(x=>!x.value).length;
 use.disabled=true;
 if(missing||![...costs,margin,extra].every(x=>x.value!==''&&x.validity.valid)){out.textContent=missing?missing+' kalemin maliyeti eksik.':'Tutarları ve marjı kontrol edin.';return}
 const cost=costs.reduce((a,x,k)=>a+Math.round(scope.lines[k].q*Number(x.value)*100),Math.round(Number(extra.value)*100))/100;
 target=Math.round(cost*100/(1-Number(margin.value)/100))/100;
 use.disabled=target>=1e10||target===0;
 out.textContent='Maliyet '+money(cost)+' · Önerilen teklif '+money(target)+' · Brüt kâr '+money(target-cost);
 if(input.quote.valueAsNumber>0)out.textContent+='\nMevcut teklifin brüt marjı %'+((1-cost/input.quote.valueAsNumber)*100).toFixed(2)
 }
 input.quote.addEventListener('input',calc);
 use.onclick=()=>{input.quote.value=target.toFixed(2);dirty=true;calc();say('Teklif alanı güncellendi. Kaydetmeyi unutmayın.')};
 pricing=()=>({costs:costs.map(x=>x.value===''?null:+x.value),margin:+margin.value,extra:+extra.value});
 print.onclick=()=>{
 if(!(input.quote.valueAsNumber>0&&input.quote.validity.valid))return say('Önce geçerli bir teklif tutarı girin.');
 const paper=el('section');paper.id='clientQuote';
 const T=(en,tr,es)=>({tr,es})[j.locale]||en;
 const title=el('h1','TUANA');title.append(el('small','HOME SOLUTIONS'));
 paper.append(title,el('h2',T('Remodeling estimate','Tadilat teklifi','Presupuesto de remodelación')),el('p',j.customer+' · '+j.city+' · '+new Date().toISOString().slice(0,10)),el('b',T('Estimated total','Teklif tutarı','Total estimado')+'   '+money(input.quote.valueAsNumber)),el('p',T('Subject to site verification.','Yerinde inceleme ile kesinleşir.','Sujeto a verificación en sitio.')));
 for(const l of scope.lines)paper.append(el('div',l.room+' · '+(l.localized||l.name)+' · '+['Economy','Standard','Premium'][l.t]+' · '+l.q+' '+(l.localUnit||l.unit)));
 document.body.append(paper);try{window.print()}finally{paper.remove()}
 };
 const fill=el('button','Eksik maliyetleri kütüphaneden doldur');
 fill.onclick=()=>{let n=0;costs.forEach((x,k)=>{const v=book?.costs[keyFor(scope.lines[k])];if(!x.value&&v!=null){x.value=v;n++;dirty=true}});calc();say(n+' maliyet eklendi. Mevcut değerler korundu.')};
 block.append(fill,pair,out,use,print);c.insertBefore(block,fields);calc()
 }

 const save=el('button','Kaydet');save.className='primary';c.append(save);
 act(save,async()=>{if([...c.querySelectorAll('.calc input')].some(x=>!x.reportValidity()))return;const body={pricing:pricing?.(),op:'save',id:j.id,revision:j.revision};
 for(let [k,x] of Object.entries(input)){if(!x.reportValidity())return;body[k]=x.type==='number'?x.value===''&&k==='quote'?null:+x.value:k==='visit'?x.value?new Date(x.value).toISOString():null:x.value}
 Object.assign(j,await request(body));if(selected===j)open(j);say('Kaydedildi.');});
 if(!j.owner_id){c.append(el('p','Misafir başvurusu. Doğrulanmış portal hesabına bağlı değil.'));return}
 const details=el('details'),area=el('div'),kind=el('select'),msg=el('textarea'),post=el('button','Portalda paylaş'),history=el('button','Geçmiş'),pics=el('button','Paylaşılan fotoğraflar');
 details.append(el('summary','Müşteri portalı · '+j.email));kind.add(new Option('Teklif','estimate'));kind.add(new Option('Randevu','appointment'));kind.add(new Option('İlerleme','progress'));msg.maxLength=3000;msg.placeholder='Yalnızca müşterinin göreceği metni yazın.';details.append(kind,msg,post,history,pics,area);c.append(details);
 act(post,async()=>{if(!msg.value.trim()||!confirm(j.email+' hesabında yayınlansın mı?\n'+msg.value))return;await request({op:'publish',id:j.id,kind:kind.value,details:msg.value});msg.value='';say('Portalda yayınlandı.')});
 for(const [b,op] of [[history,'history'],[pics,'photos']])act(b,async()=>{const rows=await request({op,id:j.id});area.replaceChildren();if(!rows.length)area.textContent='Henüz kayıt yok.';for(const r of rows){if(op==='history')area.append(el('p',r.kind+' · '+r.details));else{const img=el('img');img.src=r.image;img.alt='Fotoğraf '+r.slot;area.append(img)}}})
}
async function load(n){if(!clear())return;let arr=await request({op:'list',offset:n});if(!book){book=await request({op:'book'});showBook()}jobs=arr;offset=n;$('app').hidden=false;open(jobs[0]);say('');$('prev').disabled=!n;$('next').disabled=jobs.length<50}
$('filter').onchange=$('search').oninput=paint;$('prev').onclick=()=>load(Math.max(0,offset-50)).catch(e=>say(e.message));$('next').onclick=()=>load(offset+50).catch(e=>say(e.message));load(0).catch(e=>say(e.message));
})();
