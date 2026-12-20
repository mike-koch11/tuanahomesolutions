(()=>{
const lang=document.documentElement.lang,local=(en,tr,es)=>lang==='tr'?tr:lang==='es'?es:en;
for(const slider of document.querySelectorAll('.compare22 input'))slider.oninput=()=>slider.parentElement.style.setProperty('--pos',slider.value+'%');
const cards=[...document.querySelectorAll('[data-rooms]')],count=document.querySelector('#count22');
for(const b of document.querySelectorAll('[data-room22]'))b.onclick=()=>{
 for(const btn of document.querySelectorAll('[data-room22]'))btn.setAttribute('aria-pressed',String(btn===b));
 for(const card of cards)card.hidden=b.dataset.room22!=='all'&&!card.dataset.rooms.split(',').includes(b.dataset.room22);
 count.textContent=cards.filter(x=>!x.hidden).length+' / '+cards.length
};
const host=document.querySelector('[data-album22]');
if(!host)return;
const {album22,extras,rooms,labels,city}=host.dataset;
async function show(){
 try{
 const r=await fetch('/dfw-'+album22.padStart(2,'0')+'.txt');if(!r.ok)throw Error();
 const srcs={...await r.json(),...JSON.parse(extras)},types=JSON.parse(rooms),names=JSON.parse(labels);
 host.replaceChildren();
 for(const [key,src] of Object.entries(srcs)){
 const photo=new Image();photo.alt=city+' · '+names[types[key]]+' · '+(+key+1);photo.loading='lazy';photo.decoding='async';photo.src=src;host.append(photo)
 }
 }catch{const retry=document.createElement('button');retry.textContent=local('Load photos','Fotoğrafları yükle','Cargar fotos');retry.onclick=show;host.replaceChildren(retry)}
}
show()
})();
