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
 const save=el('button','Kaydet');save.className='primary';c.append(save);
 act(save,async()=>{const body={op:'save',id:j.id,revision:j.revision};
 for(let [k,x] of Object.entries(input)){if(!x.reportValidity())return;body[k]=x.type==='number'?x.value===''&&k==='quote'?null:+x.value:k==='visit'?x.value?new Date(x.value).toISOString():null:x.value}
 Object.assign(j,await request(body));if(selected===j)open(j);say('Kaydedildi.');});
 if(!j.owner_id){c.append(el('p','Misafir başvurusu. Doğrulanmış portal hesabına bağlı değil.'));return}
 const details=el('details'),area=el('div'),kind=el('select'),msg=el('textarea'),post=el('button','Portalda paylaş'),history=el('button','Geçmiş'),pics=el('button','Paylaşılan fotoğraflar');
 details.append(el('summary','Müşteri portalı · '+j.email));kind.add(new Option('Teklif','estimate'));kind.add(new Option('Randevu','appointment'));kind.add(new Option('İlerleme','progress'));msg.maxLength=3000;msg.placeholder='Yalnızca müşterinin göreceği metni yazın.';details.append(kind,msg,post,history,pics,area);c.append(details);
 act(post,async()=>{if(!msg.value.trim()||!confirm(j.email+' hesabında yayınlansın mı?\n'+msg.value))return;await request({op:'publish',id:j.id,kind:kind.value,details:msg.value});msg.value='';say('Portalda yayınlandı.')});
 for(const [b,op] of [[history,'history'],[pics,'photos']])act(b,async()=>{const rows=await request({op,id:j.id});area.replaceChildren();if(!rows.length)area.textContent='Henüz kayıt yok.';for(const r of rows){if(op==='history')area.append(el('p',r.kind+' · '+r.details));else{const img=el('img');img.src=r.image;img.alt='Fotoğraf '+r.slot;area.append(img)}}})
}
async function load(n){if(!clear())return;let arr=await request({op:'list',offset:n});jobs=arr;offset=n;$('app').hidden=false;open(jobs[0]);say('');$('prev').disabled=!n;$('next').disabled=jobs.length<50}
$('filter').onchange=$('search').oninput=paint;$('prev').onclick=()=>load(Math.max(0,offset-50)).catch(e=>say(e.message));$('next').onclick=()=>load(offset+50).catch(e=>say(e.message));load(0).catch(e=>say(e.message));
})();
