// Build with the dedicated customer's publishable config. Never set a service key.
window.tuanaCustomer={url:'https://taumjnvcmtekrebmgsyd.supabase.co',key:'sb_publishable_hJjmJz2mZ2JBQ9aKV5Xi_A_3FVIKtq3',providers:[]};
window.customerPanel=async function({mast,ui,tab,btn,el,tr,notice,read,store,draw}){
 const cfg=window.tuanaCustomer;if(!cfg.url||!cfg.key||location.protocol!=='https:')return;
 const box=el('div',null,'rowT');ui.prepend(box);
 const warn=()=>notice.textContent=tr('Unable to complete this action. Refresh and retry.','İşlem tamamlanamadı. Yenileyip tekrar deneyin.','No se pudo completar. Actualiza e inténtalo de nuevo.');
 const action=(txt,fn)=>btn(txt,async e=>{e.currentTarget.disabled=true;let b=e.currentTarget;try{await fn()}catch{warn()}finally{b.disabled=false}});
 try{
 const {createClient}=await import('https://esm.sh/@supabase/supabase-js@2.57.4?bundle');
 if(!mast.isConnected)return;
 const db=window.myCustomerClient??=createClient(cfg.url,cfg.key,{auth:{storageKey:'my-tuana-auth-v1',flowType:'pkce',storage:localStorage}});
 const back=location.origin+location.pathname+'?lang='+document.documentElement.lang;
 const {data:{session}}=await db.auth.getSession();
 if(!session){
 const form=el('form',null,'accessT'),email=el('input'),title=el('label',tr('Sign in by email','E-posta ile giriş','Acceder con correo electrónico'));
 const hint=el('small',tr('No password needed. You can also keep planning as a guest.','Şifre gerekmez. Hesap açmadan da planlamaya devam edebilirsin.','No necesitas contraseña. También puedes seguir como invitado.'));
 const send=el('button',tr('Send sign-in link','Giriş bağlantısı gönder','Enviar enlace de acceso'),'main');
 const feedback=el('small');feedback.setAttribute('role','status');
 const guest=btn(tr('Continue as guest','Misafir olarak devam et','Continuar como invitado'),()=>{
 window.tuanaGuestMode=true;box.replaceChildren(btn(tr('Sign in by email','E-posta ile giriş','Acceder con correo electrónico'),()=>{window.tuanaGuestMode=false;box.replaceChildren(form);email.focus()}))
 });
 email.id='tuanaLoginEmail';email.type='email';email.autocomplete='email';email.required=true;email.maxLength=254;email.placeholder=tr('Email address','E-posta adresi','Correo electrónico');title.htmlFor=email.id;
 send.type='submit';form.append(title,hint,email,send,guest,feedback);box.append(form);if(window.tuanaGuestMode&&!new URLSearchParams(location.search).has("code"))guest.click();
 if(new URLSearchParams(location.search).has('code')||location.hash.includes('error='))feedback.textContent=tr('Sign-in was not completed. Request a new link in this browser.','Giriş tamamlanamadı. Bu tarayıcıdan yeni bir bağlantı iste.','No se completó el acceso. Solicita otro enlace en este navegador.');
 form.onsubmit=async e=>{
 e.preventDefault();if(send.disabled||!email.reportValidity())return;
 const address=email.value.trim(),label=send.textContent;
 send.disabled=email.disabled=guest.disabled=true;feedback.textContent='';
 send.textContent=tr('Sending…','Gönderiliyor…','Enviando…');
 try{
 const {error}=await db.auth.signInWithOtp({email:address,options:{emailRedirectTo:back}});
 if(error)throw error;
 try{localStorage.setItem('tuanaReturnTab',JSON.stringify({tab,at:Date.now()}))}catch{}
 title.textContent=tr('Check your inbox','E-postanı kontrol et','Revisa tu correo');
 hint.textContent=address+' · '+tr('Open the link in this browser. Check spam if needed.','Bağlantıyı bu tarayıcıda aç. Gerekirse spam klasörünü kontrol et.','Abre el enlace en este navegador. Revisa también el correo no deseado.');
 feedback.textContent=tr('Link requested.','Bağlantı talep edildi.','Enlace solicitado.');
 const retry=btn(tr('Change email or retry','Adresi değiştir veya tekrar dene','Cambiar correo o reintentar'),()=>{draw()});
 guest.disabled=false;form.replaceChildren(title,hint,retry,guest,feedback);
 }catch(err){
 send.disabled=email.disabled=guest.disabled=false;send.textContent=label;
 feedback.textContent=err?.status===429?tr('Please wait before requesting another link.','Yeni bağlantı istemeden önce biraz bekle.','Espera antes de pedir otro enlace.'):tr('Could not send the link. Check your email address and try again.','Bağlantı gönderilemedi. E-posta adresini kontrol edip tekrar dene.','No se pudo enviar el enlace. Revisa tu correo e inténtalo de nuevo.');
 }
 };
 return
 }
 window.tuanaGuestMode=false;
 const {data:{user},error}=await db.auth.getUser();if(error||!user)throw Error();
 mast.querySelector('small').textContent=user.email+' · '+tr('Only saved plans and favorites sync on request. Photo uploads are optional.','Yalnızca kaydedilen planlar ve favoriler isteğinizle aktarılır. Fotoğraf yüklemek isteğe bağlıdır.','Solo se transfieren planes guardados y favoritos cuando lo solicites. Subir fotos es opcional.');
 const own=()=>db.from('remodel_plans').select('revision,snapshot').eq('owner_id',user.id).maybeSingle();
 const {data:existing,error:err}=await own();if(err)throw err;
 const remote=existing?.snapshot||{plans:[],favs:[]};
 if(!Array.isArray(remote.plans)||!Array.isArray(remote.favs))throw Error();
 const counts=tr('Account','Hesap','Cuenta')+' · '+remote.plans.length+' '+tr('plans','plan','planes')+' · '+remote.favs.length+' '+tr('favorites','favori','favoritos');
 box.append(el('small',counts));
 const saveCloud=async(replace=false)=>{
 const local={plans:read('myTuanaV1',{}).plans||[],favs:read('tuanaSaved',[])};
 if(!replace&&!local.plans.length&&!local.favs.length){notice.textContent=tr('Nothing saved here yet. Import your account copy first.','Bu cihazda kayıt yok. Varsa hesabındaki kayıtları bu cihaza aktar.','No hay datos locales. Importa primero la copia de tu cuenta.');return}
 if(!confirm(user.email+'\n'+(replace?tr('Replace all account plans and favorites with this device’s list? Items missing here will be removed from your account.','Hesaptaki tüm plan ve favoriler bu cihazdaki listeyle değiştirilsin mi? Bu cihazda olmayanlar hesaptan silinecek.','¿Reemplazar todos los planes y favoritos de tu cuenta? Se eliminarán de tu cuenta los que falten en este dispositivo.'):tr('Add this browser’s plans and favorites to your account and keep existing items?','Bu tarayıcıdaki plan ve favoriler, mevcut kayıtlar korunarak hesabına eklensin mi?','¿Añadir los planes y favoritos de este navegador sin borrar los de tu cuenta?'))))return;
 const snapshot=replace?local:{plans:[...new Map([...remote.plans,...local.plans].map(p=>[p.id,p])).values()],favs:[...new Set([...remote.favs,...local.favs])]},revision=crypto.randomUUID();
  const query=existing?db.from('remodel_plans').update({revision,snapshot}).eq('owner_id',user.id).eq('revision',existing.revision):db.from('remodel_plans').insert({owner_id:user.id,revision,snapshot});
 const {data,error}=await query.select('revision').single();if(error||data.revision!==revision)throw Error();
 draw();alert(tr('Saved','Kaydedildi','Guardado'))
 };
 box.append(action(tr('Save to account','Hesaba kaydet','Guardar en la cuenta'),()=>saveCloud()));
 if(existing){
 const settings=el('details');settings.append(el('summary',tr('Manage account copy','Hesap kopyasını yönet','Administrar copia de la cuenta')),action(tr('Replace account copy','Hesap kopyasını değiştir','Reemplazar copia de la cuenta'),()=>saveCloud(true)));box.append(settings)
 }
 if(existing)box.append(action(tr('Import to this browser','Bu tarayıcıya aktar','Importar al navegador'),async()=>{
 if(!confirm(tr('Merge into this browser? Imported copies remain after sign-out.','Bu tarayıcıdaki kayıtlarla birleştirilsin mi? Aktarılan kopyalar çıkıştan sonra da kalır.','¿Combinar con este navegador? Las copias permanecerán tras cerrar sesión.')))return;
 const {favs,plans}=existing.snapshot;
 if(!Array.isArray(favs)||!favs.every(i=>Number.isInteger(i)&&i>=0&&i<=160)||!Array.isArray(plans)||!plans.every(p=>typeof p.name==='string'&&Number.isFinite(p.total)&&Array.isArray(p.R)&&p.R.length&&p.R.every(r=>Number.isInteger(r.k)&&r.k>=0&&r.k<=18&&Object.entries(r.items).every(([k,x])=>/^[1-9]\d{0,2}$/.test(k)&&+k<=350&&Number.isFinite(x.q)&&[0,1,2].includes(x.t)))))throw Error();
 const v=read('myTuanaV1',{plans:[],photos:[]});v.plans.push(...plans.filter(p=>!v.plans.some(a=>a.id===p.id)));
 store('myTuanaV1',v);store('tuanaSaved',[...new Set([...read('tuanaSaved',[]),...favs])]);location.reload()
 }));
 box.append(action(tr('Sign out','Çıkış yap','Cerrar sesión'),async()=>{const {error}=await db.auth.signOut({scope:'local'});if(error)throw error;
 if(confirm(tr('Also clear My Tuana favorites, drafts, plans and photos on this browser?','Bu tarayıcıdaki My Tuana favorileri, taslakları, planları ve fotoğrafları da silinsin mi?','¿Borrar también favoritos, borradores, planes y fotos de My Tuana de este navegador?')))for(const key of ['tuanaSaved','tuanaRooms1','myTuanaV1'])localStorage.removeItem(key);
 location.reload()}));
  if(tab===2){
 const gallery=el('div',null,'picsT');ui.append(el('h3',tr('Account photos','Hesap fotoğrafları','Fotos de la cuenta')),el('small',tr('Only shared photos are visible to the remodeling team.','Tadilat ekibi yalnızca paylaştığınız hesap fotoğraflarını görebilir.','El equipo solo ve las fotos que compartes.')),gallery);
 const {data:photos,error}=await db.from('remodel_photos').select('slot,image,shared,photo_id').eq('owner_id',user.id).order('slot');
 if(error)throw error;
 for(const row of photos){
 const div=el('div'),im=el('img');im.src=row.image;im.alt='My Tuana '+row.slot;
 div.append(im,action(row.shared?tr('Stop sharing','Paylaşımı durdur','Dejar de compartir'):tr('Share with Tuana','Tuana ile paylaş','Compartir con Tuana'),async()=>{
 const {error}=await db.from('remodel_photos').update({shared:!row.shared}).eq('owner_id',user.id).eq('photo_id',row.photo_id).select('slot').single();if(error)throw error;draw()
 }),action(tr('Delete from account','Hesaptan sil','Eliminar de la cuenta'),async()=>{
 if(!confirm(tr('Delete account copy?','Hesaptaki kopya silinsin mi?','¿Eliminar la copia de la cuenta?')))return;
 const {error}=await db.from('remodel_photos').delete().eq('owner_id',user.id).eq('photo_id',row.photo_id);if(error)throw error;draw()
 }));gallery.append(div)
 }
 const local=read('myTuanaV1',{}).photos||[];
 for(const [k,photo] of local.entries()){
 const cell=ui.querySelector('.picsT').children[k];if(!cell||photos.some(r=>r.image===photo.src))continue;
 cell.append(action(tr('Save privately','Hesabıma özel kaydet','Guardar en privado'),async()=>{
 const slot=Array.from({length:12},(_,j)=>j+1).find(n=>!photos.some(p=>p.slot===n));if(!slot||photo.src.length>420000){notice.textContent=tr('Limit: 12 photos, 300 KB each.','Sınır 12 fotoğraf, her biri 300 KB.','Máximo 12 fotos de 300 KB.');return}
 const {error}=await db.from('remodel_photos').insert({owner_id:user.id,slot,image:photo.src,shared:false});if(error)throw error;draw()
 }))
 }
 }

 if(tab>=3){
 const {data,error}=await db.from('remodel_updates').select('details,created_at').eq('owner_id',user.id).eq('kind',['estimate','appointment','progress'][tab-3]).order('created_at',{ascending:false});if(error)throw error;
 ui.lastChild.remove();if(!data.length)ui.append(el('p',tr('No records yet.','Henüz kayıt yok.','Sin registros.')));for(const x of data){const entry=el('div',null,'itemT');entry.append(el('small',new Date(x.created_at).toLocaleString(document.documentElement.lang)),el('p',x.details));ui.append(entry)}
 }
 }catch{warn()}
};
