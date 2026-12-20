(()=>{
const el=document.querySelector('#plan26');if(!el)return;
const lang=document.documentElement.lang,L=(s)=>s.split('|')[{en:0,tr:1,es:2}[lang]],money=n=>n.toLocaleString(lang==='tr'?'tr-TR':'en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
const level=['Standard|Standart|Estándar','Premium|Premium|Superior','Luxury|Lüks|Lujo'];
const items=[
['Kitchen remodel|Mutfak tadilatı|Remodelación de cocina',level,[[35000,65000],[65000,100000],[100000,150000,1]],'Genco Construction'],
['Bathroom remodel|Banyo tadilatı|Remodelación de baño',level,[[18000,40000],[40000,65000],[65000,100000,1]],'Genco Construction'],
['Whole home · 2,500 ft²|Komple ev · 2.500 ft²|Casa completa · 2,500 pies²',['Paint + 1,500 ft² of vinyl flooring|Boya ve 1.500 ft² vinil zemin|Pintura y 1,500 pies² de piso vinílico','Plus kitchen and two baths|Ek olarak mutfak ve iki banyo|También cocina y dos baños','Gut renovation|Kapsamlı söküm ve yenileme|Renovación integral desde la estructura'],[[12000,26000],[75000,180000],[205000,268000,1]],'NovaStar Remodeling'],
['Installed flooring|Montaj dahil zemin|Piso instalado',['Vinyl plank|Vinil parke|Vinilo en tablones','Engineered wood|Lamine parke|Madera de ingeniería','Porcelain tile|Porselen karo|Porcelanato'],[[5,8],[9,13],[10,15]],'RH Collective · 2026–27'],
['Interior painting|İç cephe boyası|Pintura interior',['Typical home|Tipik bir ev|Vivienda típica','High-end finishes|Üst segment uygulama|Acabados de alta gama'],[[5500,9000],[10000,16000,1]],'RH Collective · 2026–27'],
['Home addition|Eve ek alan|Ampliación',['Small extension|Küçük genişletme|Extensión pequeña','Attic conversion|Çatı arasını odaya çevirme|Adaptación del ático','Ground-level addition|Zemin kata ek yapı|Ampliación en planta baja','Second story|İkinci kat|Segundo piso'],[[50000,125000],[75000,175000],[125000,250000,1],[150000,300000,1]],'Genco Construction'],
['Investment property|Yatırım evi|Propiedad de inversión',['Rental turnover|Kiracı değişimi için hazırlık|Preparación para otro inquilino','Extensive turnover|Kapsamlı kiracı değişimi hazırlığı|Preparación extensa','Investor rehab|Yatırım amaçlı renovasyon|Rehabilitación integral'],[[2000,7500],[7500,25000],[25000,200000,1]],'Bridge & Build']
];
const [project,scope]=el.querySelectorAll('select'),area=el.querySelector('input'),out=el.querySelector('output'),source=el.querySelector('small'),send=el.querySelector('button'),note=document.querySelector('#contact-form textarea[name=message]'),state=el.querySelector('[role=status]');
items.forEach(([name],i)=>project.add(new Option(L(name),i)));
let summary='',last='';
function update(){
 const i=+project.value,[name,options,ranges,ref]=items[i],j=+scope.value,[lo,hi,plus]=ranges[j],n=i===3?area.valueAsNumber:1;
 area.parentElement.hidden=i!==3;state.textContent='';source.textContent=L('Market reference|Piyasa referansı|Referencia de mercado')+' · '+ref;
 send.disabled=!note||!Number.isInteger(n)||n<1||n>100000;
 out.textContent=send.disabled?L('Enter 1–100,000 whole ft²|1–100.000 arasında tam sayı girin|Ingresa de 1 a 100,000 pies² enteros'):money(lo*n)+' – '+money(hi*n)+(plus?'+':'');
 summary=[L(name),L(options[j]),...(i===3?[n+' ft²']:[]),L('Planning range|Ön bütçe|Presupuesto orientativo')+' '+out.textContent].join(' · ');
}
function change(){scope.replaceChildren();items[+project.value][1].forEach((x,i)=>scope.add(new Option(L(x),i)));update()}
project.onchange=change;scope.onchange=update;area.oninput=update;change();el.hidden=false;
send.onclick=()=>{
 const old=note.value,next=last&&old.includes(last)?old.replace(last,summary):[old,summary].filter(Boolean).join('\n');
 if(note.maxLength>0&&next.length>note.maxLength){state.textContent=L('Shorten your message first.|Önce mesajınızı kısaltın.|Acorta el mensaje primero.');return}
 note.value=next;last=summary;note.dispatchEvent(new Event('input',{bubbles:true}));const dest=document.querySelector('#contact');dest.tabIndex=-1;dest.focus();dest.scrollIntoView()
};
})();
