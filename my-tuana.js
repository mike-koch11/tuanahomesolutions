(()=>{
const D=document, el=(tag,txt,cls)=>{let e=D.createElement(tag);if(txt!=null)e.textContent=txt;if(cls)e.className=cls;return e},
btn=(s,fn,cls)=>{let b=el('button',s,cls);b.type='button';b.onclick=fn;return b},
read=(key,f)=>{try{return JSON.parse(localStorage.getItem(key))??f}catch{return f}},
dlg=el('dialog'),tr=(a,b,c)=>({en:a,tr:b,es:c})[D.documentElement.lang.slice(0,2)]||a,
usd=x=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(x),
store=(k,v)=>localStorage.setItem(k,JSON.stringify(v)),fail=()=>tr('Could not save. Check browser storage.','Kaydedilemedi. Tarayıcı depolamasını kontrol edin.','No se pudo guardar. Revisa el almacenamiento.');
dlg.id='myT';D.body.append(dlg);
let tab=0,source,ui,notice;
const remove=()=>tr('Remove','Kaldır','Quitar'),close=()=>tr('Close','Kapat','Cerrar');
const get=()=>read('myTuanaV1',{plans:[],photos:[]});
function change(fn){try{let data=get();fn(data);store('myTuanaV1',data);draw()}catch{notice.textContent=fail()}}
function draw(){
 const tabs=[tr('Favorites','Favoriler','Favoritos'),tr('Projects & budgets','Projeler ve bütçeler','Proyectos y presupuestos'),tr('My photos','Fotoğraflarım','Mis fotos'),tr('Estimates','Teklifler','Presupuestos recibidos'),tr('Appointments','Randevular','Citas'),tr('Progress','İlerleme','Avance')];
 const data=get(),favs=read('tuanaSaved',[]),mast=el('div',null,'mast'),head=el('div',null,'rowT'),title=el('h2','My Tuana');title.style.marginRight='auto';head.append(title,btn(close()+' ×',()=>dlg.close()));mast.append(head,el('small',tr('Guest · Saved only in this browser. Clearing site data removes your projects.','Misafir · Kayıtlar bu tarayıcıda saklanır. Site verileri silinirse projeleriniz de silinir.','Invitado · Los datos se guardan en este navegador y se pierden al borrar los datos del sitio.')));
 const nav=el('div',null,'rowT');ui=el('div',null,'inner');notice=el('p');notice.setAttribute('role','status');dlg.replaceChildren(mast,ui);ui.append(nav,notice);
 tabs.forEach((v,j)=>{let b=btn(v+(j<3?' ('+[favs.length,data.plans.length,data.photos.length][j]+')':''),()=>{tab=j;draw()});b.setAttribute('aria-pressed',tab===j);nav.append(b)});
 ui.append(el('h3',tabs[tab]));
 if(tab===0){
 if(!favs.length)ui.append(el('p',tr('Tap ♡ on a gallery photo to save it.','Galeride beğendiğiniz fotoğraftaki ♡ simgesine dokunun.','Toca ♡ en una foto de la galería para guardarla.')));
 if(window.portfolioT){let grid=el('div',null,'picsT');ui.append(grid);
 for(let id of favs){let cell=el('div'),photo=btn('',()=>{dlg.close();portfolioT.open(id)});photo.innerHTML=portfolioT.tag(id);photo.append(el('small',portfolioT.name(id)));cell.append(photo,btn(remove(),()=>{portfolioT.remove(id);draw()}));grid.append(cell)}portfolioT.fill(grid);
 ui.append(btn(tr('Explore gallery','Galeriyi gez','Explorar galería'),()=>dlg.close()))}
 else ui.append(btn(tr('Open gallery','Galeriyi aç','Abrir galería'),()=>{if(window.opener&&location.href==='about:blank'){window.opener.focus();dlg.close()}else location.href=(D.documentElement.lang==='en'?'':'/'+D.documentElement.lang)+'/gallery#my-tuana'}))
 }
 if(tab===1){
 if(window.plannerT){const row=el('div',null,'rowT'),inp=el('input');inp.maxLength=64;inp.placeholder=tr('Project name','Proje adı','Nombre del proyecto');inp.setAttribute('aria-label',inp.placeholder);
 row.append(inp,btn(tr('Save a copy','Kopyasını kaydet','Guardar copia'),()=>{if(!inp.value.trim()){inp.focus();return}const snap=plannerT.take();if(!snap.total){notice.textContent=tr('Add a service first.','Önce bir iş kalemi ekleyin.','Agrega un trabajo primero.');return}
 change(v=>v.plans.unshift({...snap,id:crypto.randomUUID(),name:inp.value.trim(),date:Date.now()}))},'main'));ui.append(row)}
 else ui.append(btn(tr('Plan a remodel','Tadilat planla','Planear remodelación'),()=>portfolioT.plan('')))
 for(const p of data.plans){const box=el('div',null,'itemT'),row=el('div',null,'rowT');box.append(el('b',p.name),el('small',new Date(p.date).toLocaleDateString(D.documentElement.lang)),el('div',usd(p.total),'moneyT'));
 if(p.budget){let bar=el('progress');bar.max=p.budget;bar.value=p.total;box.append(bar,el('small',tr('Target','Hedef','Meta')+' '+usd(p.budget)+' · '+usd(Math.abs(p.budget-p.total))+' '+(p.total>p.budget?tr('over budget','bütçe aşımı','por encima'):tr('remaining','kalan','disponibles'))))}
 row.append(btn(tr('Open plan','Planı aç','Abrir plan'),()=>{if(window.plannerT){if(plannerT.load(p))dlg.close()}else portfolioT.plan(p.id)}),btn(remove(),()=>{if(confirm(p.name+' · '+remove()+'?'))change(v=>v.plans=v.plans.filter(x=>x.id!==p.id))}));box.append(row);ui.append(box)}
 }
 if(tab===2){
 const file=el('input');file.type='file';file.accept='image/jpeg,image/png,image/webp';file.multiple=true;
 ui.append(el('p',tr('Private previews on this device. Uploading is optional.','Önizlemeler bu cihazda kalır. Hesaba yüklemek isteğe bağlıdır.','Las vistas previas se quedan en este dispositivo. Subirlas es opcional.')),file);
 file.onchange=async()=>{file.disabled=true;try{for(const f of file.files){if(!/^image\/(jpeg|png|webp)$/.test(f.type)||f.size>16000000||get().photos.length>=12)throw Error();
 const img=await createImageBitmap(f),s=Math.min(1,900/Math.max(img.width,img.height)),c=el('canvas');c.width=img.width*s;c.height=img.height*s;c.getContext('2d').drawImage(img,0,0,c.width,c.height);img.close();let v=get();v.photos.push({id:crypto.randomUUID(),src:c.toDataURL('image/jpeg',.76)});store('myTuanaV1',v)}draw()}catch{draw();notice.textContent=fail()+' JPEG / PNG / WebP · 16 MB · max 12'}};
 let grid=el('div',null,'picsT');for(let p of data.photos){let box=el('div'),im=el('img');im.src=p.src;im.alt=tabs[2];box.append(im,btn(remove(),()=>change(v=>v.photos=v.photos.filter(x=>x.id!==p.id))));grid.append(box)}ui.append(grid)
 }
 if(tab>2)ui.append(el('p',tr('This section needs a connected customer account. No project records are available in guest mode.','Bu bölüm için bağlı müşteri hesabı gerekiyor. Misafir görünümünde proje kayıtları gösterilmez.','Esta sección requiere una cuenta de cliente conectada. No hay registros en el modo invitado.')));
 window.customerPanel?.({mast,ui,tab,btn,el,tr,notice,read,store,draw});dlg.scrollTop=0;
}
window.myTuana=j=>{tab=j;draw();if(!dlg.open)dlg.showModal()};
if(window.tuanaCustomer?.url&&(new URLSearchParams(location.search).has('code')||location.hash.includes('error='))){
 let page=0;
 try{const x=read('tuanaReturnTab',null);if(x&&Number.isInteger(x.tab)&&x.tab>=0&&x.tab<=5&&Date.now()-x.at<3600000)page=x.tab;localStorage.removeItem('tuanaReturnTab')}catch{}
 myTuana(page)
}else if(location.hash==='#my-tuana')myTuana(0)
})();
