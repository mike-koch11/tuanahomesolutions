(()=>{
const el=document.querySelector('#plan26');if(!el)return;
const lang=document.documentElement.lang.slice(0,2),T=x=>x.split('|')[{en:0,tr:1,es:2}[lang]||0], money=n=>new Intl.NumberFormat(lang==='tr'?'tr-TR':'en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n)
const style=document.createElement('style');style.textContent="#plan26 button{border:1px solid #a6b8ae;background:white;color:#173b34;font:600 15px/1.4 Arial;padding:12px 16px;border-radius:9px;cursor:pointer;text-align:left}#plan26 button:hover,#plan26 button[aria-pressed=true],#plan26 #ask{background:#173b34;color:white}#plan26 button:disabled{opacity:.45}#plan26 .ptabs,#choices{display:flex;gap:8px;flex-wrap:wrap;margin:24px 0}#choices{flex-direction:column}#plan26 #builder:not([hidden]){display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,350px),1fr));gap:24px}#builder>*{min-width:0}#plan26 .pRow{display:grid;grid-template-columns:minmax(0,1fr) 23% 45px;gap:6px;align-items:center}#plan26 input,#plan26 select{width:100%;min-width:0;background:white;color:#14382e;box-sizing:border-box;font-size:16px}#receipt{background:#14382e;color:white;padding:clamp(15px,3vw,30px);border-radius:14px;font:15px/1.55 Arial}#plan26 #receipt p,#plan26 #receipt small{color:#dae6dc;font:14px/1.5 Arial;margin:14px 0}#plan26 #receipt output{display:block;color:#f3d69c;font-size:clamp(23px,2.3vw,34px)}#details div{border-bottom:1px solid #ffffff33;padding:9px 0}#plan26 #receipt button{margin:6px 5px 0 0}#plan26 #ask{border-color:white}#tuanaPrint{display:none}@media print{body:has(#tuanaPrint)>*:not(#tuanaPrint){display:none!important}#tuanaPrint{display:block!important;white-space:pre-wrap;font:14pt/1.7 Georgia;color:#14382e}}";document.head.append(style);
const data=`Vinyl plank|Vinil parke|Vinilo en tablones
Engineered wood|Lamine parke|Madera de ingeniería
Porcelain|Porselen|Porcelanato
Laminate|Laminat|Laminado
Solid hardwood|Masif parke|Madera maciza
Hand-scraped wood|El kazımalı ahşap|Madera raspada a mano
Ceramic|Seramik|Cerámica
Carpet|Halı|Alfombra
Wood refinishing|Sistre ve cila|Restauración de madera
Remove carpet or laminate|Halı veya laminat sökümü|Retirar alfombra o laminado
Remove tile from wood|Ahşaptan fayans sökümü|Retirar azulejo sobre madera
Remove tile from concrete|Betondan fayans sökümü|Retirar azulejo sobre concreto
Stock cabinets|Hazır dolap|Gabinetes prefabricados
Semi-custom cabinets|Yarı özel dolap|Gabinetes semipersonalizados
Custom cabinets|Özel dolap|Gabinetes a medida
Quartz counters|Kuvars tezgâh|Cubiertas de cuarzo
Backsplash|Tezgâh arası kaplama|Salpicadero
Cabinet painting per piece|Parça başına dolap boyası|Pintura de gabinetes por pieza
Cabinet painting per linear foot|Dolap boyama (uzunluk)|Pintura por pie lineal
Walls only (floor area)|Yalnız duvar (zemin alanı)|Solo paredes (área de piso)
Full interior (floor area)|Tam iç boya (zemin alanı)|Interior completo (área de piso)
Ceiling texture removal|Tavan dokusu kazıma|Retirar textura del techo
Remove texture and finish|Kazıma ve son kat|Retirar textura y dar acabado
Recessed lights|Gömme aydınlatma|Luces empotradas
Nonbearing wall removal|Bölme duvar kaldırma|Retirar pared divisoria
Load-bearing opening|Taşıyıcı duvarda açıklık|Abertura en muro de carga
Kitchen refresh|Mutfak yüzey yenileme|Renovación ligera de cocina
Full kitchen|Komple mutfak|Cocina completa
Luxury kitchen|Lüks mutfak|Cocina de lujo
Guest bath|Misafir banyosu|Baño de visitas
Primary bath|Ana banyo|Baño principal
Luxury bath|Lüks banyo|Baño de lujo
Powder room|Misafir tuvaleti|Medio baño
Tub to shower|Küvetten duşa dönüşüm|Cambio de tina a ducha
Interior paint package|İç boya paketi|Paquete de pintura interior
Exterior paint package|Dış boya paketi|Paquete de pintura exterior
Cosmetic rehab|Kozmetik tadilat|Mejoras superficiales
Moderate rehab|Orta kapsamlı tadilat|Renovación intermedia
Heavy rehab|Kapsamlı tadilat|Renovación integral
Light turnover|Hafif bakım|Preparación básica
Standard turnover|Standart hazırlık|Preparación estándar
Heavy turnover|Kapsamlı hazırlık|Preparación completa
Room addition|Oda ilavesi|Habitación adicional
Primary suite addition|Ebeveyn süiti ilavesi|Ampliación con suite principal`.split('\n').map(T)
const rates=[[5,8,"ft²",false,"RH Collective Properties"],[9,13,"ft²",false,"RH Collective Properties"],[10,15,"ft²",false,"RH Collective Properties"],[6,8,"ft²",false,"JBN Flooring"],[12.99,19.99,"ft²",false,"JBN Flooring"],[14.99,22.99,"ft²",false,"JBN Flooring"],[8.99,13.99,"ft²",false,"JBN Flooring"],[4.49,7.99,"ft²",false,"JBN Flooring"],[6,10,"ft²",false,"JBN Flooring"],[1.25,2,"ft²",false,"McKinney Flooring"],[3,5,"ft²",false,"McKinney Flooring"],[3.5,6.5,"ft²",false,"McKinney Flooring"],[150,350,"LF",false,"FinHome Contracting"],[350,650,"LF",false,"FinHome Contracting"],[700,1200,"LF",true,"FinHome Contracting"],[45,85,"ft²",false,"Galaxy Granite Dallas"],[30,70,"ft²",false,"Mason Remodeling"],[85,125,"EA",false,"Alliance Painting"],[40,100,"LF",false,"Stellar Painting"],[2.5,4.5,"ft²",false,"Supreme Painting"],[3.5,6,"ft²",false,"Supreme Painting"],[1,3,"ft²",false,"Texas Pro Remodeling"],[5,8,"ft²",false,"Optimized Painting"],[175,300,"EA",false,"RH Collective Properties"],[1500,4000,"LS",false,"RH Collective Properties"],[6000,12000,"LS",false,"RH Collective Properties"],[12000,25000,"LS",false,"RH Collective Properties"],[35000,55000,"LS",false,"RH Collective Properties"],[60000,110000,"LS",true,"RH Collective Properties"],[12000,20000,"LS",false,"RH Collective Properties"],[22000,38000,"LS",false,"RH Collective Properties"],[40000,75000,"LS",true,"RH Collective Properties"],[5000,9000,"LS",false,"RH Collective Properties"],[8000,14000,"LS",false,"RH Collective Properties"],[5500,9000,"LS",false,"RH Collective Properties"],[6000,11000,"LS",false,"RH Collective Properties"],[15,30,"ft²",false,"Y Axis Construction"],[35,65,"ft²",false,"Y Axis Construction"],[75,130,"ft²",false,"Y Axis Construction"],[400,2000,"LS",false,"Bridge & Build Renovations"],[2000,7500,"LS",false,"Bridge & Build Renovations"],[7500,25000,"LS",false,"Bridge & Build Renovations"],[125,200,"ft²",true,"Granite Guyz"],[175,250,"ft²",true,"Granite Guyz"]]
const projects=[
['Kitchen by item|Kalem kalem mutfak|Cocina por partidas',[[20,12,13,14,18],[40,15],[30,16],[0,0,1,2],[0,23]]],
['Kitchen packages|Mutfak paketleri|Paquetes de cocina',[[1,26,27,28]]],
['Bathroom|Banyo|Baño',[[1,29,30,31,32,33]]],
['Flooring|Zemin|Pisos',[[500,0,1,2,3,4,5,6,7,8],[0,9,10,11]]],
['Painting|Boya|Pintura',[[1500,19,20],[0,21,22],[0,35]]],
['Whole home / Investor rehab|Komple ev / Yatırım tadilatı|Casa completa / Inversión',[[1600,36,37,38]]],
['Wall opening|Duvar açma|Abertura en pared',[[1,24,25]]],
['Addition|Ek yapı|Ampliación',[[250,42,43]]],
['Rental turnover|Kiracı değişimi|Cambio de inquilino',[[1,39,40,41]]],
['Cabinet painting|Dolap boyama|Pintura de gabinetes',[[20,17,18]]],
['Custom scope|Özel proje|Proyecto personalizado',[[0,12,13,14,18],[0,15],[0,16],[0,0,1,2,3,4,5,6,7,8],[0,9,10,11],[0,19,20],[0,23],[0,24,25],[0,33],[0,35]]]
]
const $=q=>el.querySelector(q),note=document.querySelector('#contact-form textarea[name=message]'),button=(id,s)=>'<button type="button" id="'+id+'">'+T(s)+'</button>'
el.querySelectorAll('.pick26,output,small,.act25').forEach(x=>x.remove())
el.insertAdjacentHTML('beforeend',`<div class="ptabs">${button('byjob','Plan a project|Proje planla|Planear un proyecto')}${button('bymoney','Explore my budget|Bütçeme göre ara|Explorar mi presupuesto')}</div>
<div id="ideas" hidden><label>${T('My budget|Bütçem|Mi presupuesto')} (USD)<input id="dollars" type="number" min="1" value="15000"></label><p>${T('Each option stands alone. Check sample quantities before choosing.|Her seçenek ayrı projedir. Seçmeden önce örnek ölçüleri kontrol edin.|Cada opción es independiente. Revisa las cantidades de ejemplo.')}</p><div id="choices"></div></div>
<div id="builder"><div><label>${T('Project|Proje|Proyecto')}<select id="job"></select></label><p>${T('Edit the sample quantities. Enter 0 to skip an item. LF means linear feet.|Örnek miktarları değiştirin. Hariç tutmak için 0 girin. LF doğrusal fit demektir.|Ajusta las cantidades de ejemplo. Usa 0 para excluir una partida. LF significa pies lineales.')}</p><label id="sizes">${T('Unsure of size? Use an example|Ölçüleri bilmiyorsanız örnek seçin|¿Sin medidas? Elige un ejemplo')}<select id="preset"></select></label><div id="lines"></div></div>
<div id="receipt"><b id="projectname"></b><output aria-live="polite"></output><div id="details"></div><p id="match"></p><small id="refs"></small>
<p>${T('Selected work only. Confirm permits, site repairs, utility changes and schedule after a walkthrough.|Yalnızca seçili işler dahildir. Ruhsat, ek onarım, tesisat değişiklikleri ve süre keşifte netleşir.|Solo incluye lo seleccionado. Confirma permisos, reparaciones, cambios de instalaciones y plazo en la visita.')}</p>
${button('pdf','Print / Save PDF|Yazdır / PDF kaydet|Imprimir / Guardar PDF')}${button('ask','Request a free visit|Ücretsiz keşif talep et|Solicitar visita gratuita')}<span role="status"></span></div></div>`)
const job=$('#job'),lines=$('#lines'),budget=$('#dollars'),receipt=$('#receipt'),out=$('output')
projects.forEach(([n],i)=>job.add(new Option(T(n),i)))
let last='',summary='',target=0
function mode(b){$('#ideas').hidden=!b;$('#builder').hidden=b;$('#byjob').setAttribute('aria-pressed',!b);$('#bymoney').setAttribute('aria-pressed',b);if(b)ideas()}
function unit(i){return rates[i][2]==='LS'?T('job|iş|obra'):rates[i][2]==='EA'?T('pcs|adet|pzas'):rates[i][2]}
function range(a,b,p){return money(Math.floor(a))+' – '+money(Math.ceil(b))+(p?'+':'')}
const preset=$('#preset')
;['Small|Küçük|Pequeño','Medium|Orta|Mediano','Large|Büyük|Grande','Custom|Özel|Personalizado'].forEach((s,i)=>preset.add(new Option(T(s),i)))
preset.onchange=()=>{if(+preset.value===3)return;[...lines.children].forEach((row,k)=>{let q=projects[job.value][1][k][0];row.children[1].value=Math.round(q*[.6,1,1.5][preset.value])});update()}
function draw(choice){
$('#sizes').hidden=![0,3,4,5,7,9].includes(+job.value);preset.value=1
lines.replaceChildren()
projects[job.value][1].forEach(([qty,...ids],k)=>{
const row=document.createElement('div');row.className='pRow'
row.innerHTML='<select aria-label="'+T('Item|Kalem|Partida')+' '+(k+1)+'"></select><input type="number" min="0" max="100000" step="any" value="'+qty+'" aria-label="'+T('Quantity|Miktar|Cantidad')+' '+(k+1)+'"><span></span>'
const sel=row.firstChild;ids.forEach(i=>sel.add(new Option(data[i],i)));if(k===0&&choice!=null)sel.value=choice
lines.append(row)
})
update()
}
function update(){
let a=0,b=0,p=false,bad=false,parts=[],sources=new Set()
$('#details').replaceChildren();$('[role=status]').textContent=''
for(const row of lines.children){
const [sel,input,u]=row.children,i=+sel.value,n=input.valueAsNumber,[lo,hi,measure,open,source]=rates[i]
u.textContent=unit(i)
input.step=['EA','LS'].includes(measure)?1:'any'
if(!Number.isFinite(n)||!input.validity.valid){bad=true;continue}
if(!n)continue
a+=lo*n;b+=hi*n;p=p||open;sources.add(source)
const str=data[i]+' × '+n+' '+unit(i)+'   '+range(lo*n,hi*n,open)
parts.push(str);let line=document.createElement('div');line.textContent=str;$('#details').append(line)
}
$('#projectname').textContent=T(projects[job.value][0])
const ok=!bad&&parts.length>0
out.textContent=ok?range(a,b,p):T('Check quantities|Miktarları kontrol edin|Revisa las cantidades')
$('#details').hidden=!ok;$('#pdf').disabled=!ok;$('#ask').disabled=!ok
$('#refs').textContent=ok?[...sources].join(', '):''
$('#match').textContent=target&&ok?money(target)+' · '+(target<a?T('Over budget|Bütçeyi aşıyor|Supera el presupuesto'):target>=b&&!p?T('Within budget|Bütçeye uyuyor|Dentro del presupuesto'):T('May exceed budget|Bütçeyi aşabilir|Puede superar el presupuesto')):''
summary=[$('#projectname').textContent,...parts,T('Estimated range|Tahmini tutar|Estimación')+' '+out.textContent].join('\n')
}
function ideas(){
let box=$('#choices');box.replaceChildren();const dollars=budget.valueAsNumber
if(!(dollars>0)){box.textContent=T('Enter a budget|Bütçe girin|Ingresa un presupuesto');return}
let list=[]
projects.forEach(([name,groups],j)=>{
if(j===0||j===10)return
let [q,...ids]=groups[0]
for(let i of ids){
const [l,h,,plus]=rates[i];if(q*l>dollars)continue
const btn=document.createElement('button');btn.type='button';const fits=q*h<=dollars&&!plus
btn.textContent=data[i]+' × '+q+' '+unit(i)+'   '+range(l*q,h*q,plus)+'   '+(fits?T('Within budget|Bütçeye uyuyor|Dentro del presupuesto'):T('May exceed budget|Bütçeyi aşabilir|Puede superar el presupuesto'))
btn.onclick=()=>{job.value=j;target=dollars;draw(i);mode(false);job.focus()}
list.push([fits,btn])
}})
list.sort((a,b)=>b[0]-a[0]).forEach(x=>box.append(x[1]))
if(!list.length)box.textContent=T('No sample fits. Try a smaller quantity in the planner.|Örnekler bütçeyi aşıyor. Projede miktarı azaltmayı deneyin.|Ningún ejemplo cabe. Prueba una cantidad menor en el planificador.')
}
$('#byjob').onclick=()=>mode(false);$('#bymoney').onclick=()=>mode(true);budget.oninput=ideas
job.onchange=()=>draw();lines.oninput=()=>{preset.value=3;update()};lines.onchange=update
$('#pdf').onclick=()=>{document.getElementById('tuanaPrint')?.remove();const print=document.createElement('div');print.id='tuanaPrint';print.textContent='TUANA HOME SOLUTIONS    /    DFW    /    USD\nwww.tuanahomesolutions.com\n\n'+summary+'\n\n'+el.querySelector('.free27 + p').textContent+'\n'+receipt.querySelector('p:last-of-type').textContent+'\n'+$('#refs').textContent;document.body.append(print);window.addEventListener("afterprint",()=>print.remove(),{once:true});window.print()}
$('#ask').onclick=()=>{
if(!note){location.href=(lang==='en'?'':'/'+lang)+'/remodeling#contact';return}
let next=last&&note.value.includes(last)?note.value.replace(last,summary):[note.value,summary].filter(Boolean).join('\n')
if(note.maxLength>0&&next.length>note.maxLength){$('[role=status]').textContent=T('Shorten the message first.|Önce mesajı kısaltın.|Acorta el mensaje.');return}
last=summary;note.value=next;note.dispatchEvent(new Event('input',{bubbles:true}));note.focus();document.querySelector('#contact').scrollIntoView()
}
mode(false);draw();el.hidden=false
})();