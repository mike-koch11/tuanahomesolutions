(()=>{
const strings={
 tr:['Giriş seçenekleri','Geçiş anahtarıyla giriş yap','Geçiş anahtarı ekle','Google ile giriş yap','Google hesabı bağla','Tüm ek giriş yöntemlerini kaldır','İşlem tamamlandı.','İşlem tamamlanamadı. E-posta ve şifrenizle tekrar giriş yapın.','Ek giriş yöntemleri kaldırılsın mı?','Bu işlemi yalnızca kendi cihazınızda yapın.'],
 en:['Sign-in options','Sign in with a passkey','Add a passkey','Sign in with Google','Link Google account','Remove all additional sign-in methods','Done.','Unable to complete. Sign in again with your email and password.','Remove additional sign-in methods?','Only do this on your own device.'],
 es:['Opciones de acceso','Entrar con una llave de acceso','Añadir una llave de acceso','Entrar con Google','Vincular cuenta de Google','Eliminar todos los métodos adicionales','Listo.','No se pudo completar. Vuelve a entrar con tu correo y contraseña.','¿Eliminar los métodos adicionales?','Hazlo solo en tu propio dispositivo.']
};
class TuanaAccess extends HTMLElement{
 connectedCallback(){
 const link=this.hasAttribute('link'),scope=this.hasAttribute('staff')?'staff':'investor',t=strings[document.documentElement.lang]||strings.en;
 const el=(tag,text,parent=this)=>{const n=document.createElement(tag);n.textContent=text||'';parent.append(n);return n};
 this.replaceChildren();
 const box=link?el('details'):this;
 if(link){el('summary',t[0],box);el('small',t[9],box)}
 const status=el('div','',box);status.setAttribute('role','status');
 const call=async(step,method,response)=>{
 const r=await fetch('/api/access',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({scope,step,method,link,response})});
 if(!r.ok)throw Error();return r.json()};
 const finish=async(m,r)=>{try{await call('verify',m,r);if(link)status.textContent=t[6];else location.reload()}catch{status.textContent=t[7]}};
 const button=(label,fn)=>{const b=el('button',label,box);b.type='button';b.onclick=async()=>{b.disabled=true;status.textContent='';try{await fn(b)}catch(e){if(e.name!=='NotAllowedError')status.textContent=t[7]}finally{b.disabled=false}}};
 const P=window.PublicKeyCredential;
 if(P?.parseCreationOptionsFromJSON&&P.parseRequestOptionsFromJSON&&P.prototype.toJSON)button(t[link?2:1],async()=>{
 const o=await call('start','passkey');
 const credential=link?await navigator.credentials.create({publicKey:P.parseCreationOptionsFromJSON(o)}):await navigator.credentials.get({publicKey:P.parseRequestOptionsFromJSON(o)});
 await finish('passkey',credential.toJSON())
 });
 call('config').then(({client})=>{if(client&&this.isConnected)button(t[link?4:3],async b=>{
 if(!window.google?.accounts)await new Promise((ok,no)=>{const s=document.createElement('script');s.onload=ok;s.onerror=no;s.src='https://accounts.google.com/gsi/client';document.head.append(s)});
 const {challenge}=await call('start','google');
 google.accounts.id.initialize({client_id:client,nonce:challenge,callback:r=>finish('google',r.credential)});
 const slot=el('div','',box);google.accounts.id.renderButton(slot,{theme:'outline',size:'large'});b.hidden=true
 })}).catch(()=>{});
 if(link)button(t[5],async()=>{if(confirm(t[8])){await call('clear');status.textContent=t[6]}})
 }}
 customElements.define('tuana-access',TuanaAccess);
 const root=document.getElementById('root');
 if(root){
 const mount=()=>{
 const out=root.querySelector('.staffexit'),form=root.querySelector('main.staff form'),login=form?.querySelector('[autocomplete="current-password"]');
 let a=document.querySelector('body>tuana-access');
 if(a&&!out)a.remove();
 if(out&&!a){a=document.createElement('tuana-access');a.setAttribute('staff','');a.setAttribute('link','');document.body.append(a)}
 if(login&&!form.parentNode.querySelector('tuana-access')){const b=document.createElement('tuana-access');b.setAttribute('staff','');form.after(b)}
 };new MutationObserver(mount).observe(root,{childList:true,subtree:true});mount()
 }
})();
