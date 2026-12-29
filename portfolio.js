(()=>{
const {names,notes,rooms,groups}={"names": ["Colleyville", "Dallas I", "Lewisville", "Dallas II", "Fairview", "Plano I", "McKinney", "Benbrook", "Heath", "Garland I", "Denton", "Garland II", "Plano II"], "notes": [["Gray cabinetry frames the island. Tall living room windows bring daylight into the open interior.", "Dark counters trace both sides of the kitchen against white cabinets.", "A window above the sink and a wide opening toward the living area define the kitchen.", "A wood ceiling and dark window frames give the bright living room its character.", "From the entry, the curved staircase frames a view across the wood floor toward the backyard.", "A stone fireplace anchors the living room. A generous kitchen island combines prep space and seating.", "Choose Before & after to compare the living room, primary bath and pool deck.", "Tuana designed and built this renovation for an investor preparing to resell. We removed the load-bearing wall between the kitchen and living room and raised the sunken floor with concrete. We opened up the primary bath and reworked the two-bath layout into three en suite bathrooms and a guest powder room.", "The island looks across the dining space toward the fireplace. In the primary bath, a freestanding tub sits beside a glass shower.", "Wood flooring connects the white kitchen to the dining space. A round mirror and patterned wall tile draw the eye in the bath.", "In this renovation for resale, the dark kitchen island echoes the exposed beams in the living room.", "In this home renovated for resale, the kitchen island separates the prep area from the open living space.", "This renovation for resale features a kitchen sink overlooking the yard and two distinct bathroom layouts."], ["Ada etrafındaki gri dolaplar ve beyaz duvarlar, salondaki yüksek pencerelerden gelen ışığı mutfağa taşıyor.", "Beyaz dolapların arasındaki koyu renkli tezgâh, mutfağın iki yanını da belirginleştiriyor.", "Mutfakta pencereli evye köşesi ve oturma alanına açılan geniş geçiş öne çıkıyor.", "Ahşap tavan ve koyu renkli pencere çerçeveleri, açık renkli salonun en belirgin detayları.", "Girişte kıvrılan merdiven, ahşap zemin ve arka bahçeye uzanan görüş hattı aynı karede buluşuyor.", "Taş şömine duvarı salonun odak noktası. Mutfakta geniş ada, çalışma ve oturma alanlarını bir araya getiriyor.", "Salon, ana banyo ve havuz terasındaki değişimi görmek için Öncesi ve sonrası seçeneğini kullanın.", "Bu yatırım evinin planını Tuana tasarladı ve tüm tadilatı üstlendi. Mutfakla salon arasındaki taşıyıcı duvarı kaldırdık. Alçak salon döşemesini betonla diğer odalarla aynı seviyeye getirdik. Ana banyadaki bölmeleri açtık. İki banyolu evi, her yatak odasına özel birer banyo ve misafirler için ayrı bir tuvalet olacak şekilde yeniden düzenledik.", "Mutfak adasından yemek alanına ve şömineye kadar açık bir görüş hattı var. Ana banyoda bağımsız küvet ile cam duş yan yana.", "Ahşap zemin, beyaz dolaplı mutfağı yemek alanına bağlıyor. Banyoda duvar karoları ve yuvarlak ayna öne çıkıyor.", "Satış için yenilediğimiz evde salonun koyu tavan kirişleriyle mutfak adası aynı renk kontrastını taşıyor.", "Satışa hazırlanan evde mutfak adası, açık yaşam alanıyla çalışma bölümünün sınırını çiziyor.", "Bu yatırım projesinde mutfağın bahçeye bakan evyesini ve iki farklı banyo düzenini yakından inceleyebilirsiniz."], ["Gabinetes grises enmarcan la isla. Las ventanas altas de la sala aportan luz al interior abierto.", "Las encimeras oscuras contrastan con los gabinetes blancos a ambos lados de la cocina.", "Destacan la ventana sobre el fregadero y la abertura amplia hacia la sala.", "El techo de madera y los marcos oscuros de las ventanas definen la luminosa sala.", "Desde la entrada, la escalera curva enmarca la vista sobre el piso de madera hacia el patio.", "Una chimenea de piedra domina la sala. La amplia isla de cocina combina área de preparación y asientos.", "Seleccione Antes y después para comparar la sala, el baño principal y la terraza de la piscina.", "Tuana diseñó y ejecutó esta renovación para un inversionista que preparaba la reventa. Retiramos el muro de carga entre la cocina y la sala y elevamos el piso hundido con concreto. Ampliamos el baño principal y convertimos la distribución de dos baños en tres baños privados y un medio baño para visitas.", "Desde la isla se ve el comedor y la chimenea. En el baño principal, una bañera independiente se encuentra junto a una ducha de cristal.", "El piso de madera conecta la cocina blanca con el comedor. Un espejo redondo y azulejos estampados destacan en el baño.", "En esta renovación para reventa, la isla oscura de la cocina armoniza con las vigas expuestas de la sala.", "En esta casa renovada para reventa, la isla separa el área de preparación de la sala abierta.", "Esta renovación para reventa incluye un fregadero con vista al jardín y dos distribuciones de baño distintas."]], "rooms": [0, 0, 0, 0, 0, 0, 2, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 0, 0, 1, 1, 1, 1, 1, 2, 2, 2, 2, 3, 4, 4, 4, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 3, 3, 4, 4, 0, 0, 0, 1, 1, 1, 2, 2, 2, 3, 3, 4, 4, 0, 0, 0, 1, 1, 1, 2, 2, 2, 2, 3, 4, 4, 0, 0, 0, 1, 1, 1, 2, 2, 3, 3, 4, 4, 0, 0, 0, 0, 1, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 5, 5, 5, 5, 1, 1, 1, 3, 0, 2, 1, 1, 1, 2, 2, 1, 1, 3, 2, 3, 3, 2, 1, 4, 1, 1, 1, 0, 4, 2, 3, 0, 2, 1, 1, 3, 1], "groups": [[1, 8, 16, 21, 23, 29, 36, 41], [4, 11, 19, 27, 38], [5, 10, 18, 34], [2, 9, 14, 24, 31, 35, 152, 153, 154, 155, 156, 157, 158, 159, 160], [6, 7, 15, 20, 22, 25, 26, 32, 33, 40, 137, 138, 139, 140, 141, 142, 143, 144], [0, 12, 17, 28, 37, 145, 146, 147, 148, 149, 150, 151], [3, 13, 30, 39, 122, 123, 124, 125, 126, 127, 128, 129, 130, 131, 132, 133, 134, 135, 136], [42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56], [57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70], [71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83], [84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96], [97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108], [109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121]]};
const local=location.protocol==='file:',query=new URLSearchParams(location.search),langs=['en','tr','es'],lang=local?(langs.includes(query.get('lang'))?query.get('lang'):'tr'):document.documentElement.lang.slice(0,2),l=langs.indexOf(lang),t=(...s)=>s[l],prefix=lang==='en'?'':'/'+lang,site='https://www.tuanahomesolutions.com',base=local?site:'',q=s=>document.querySelector(s),root=q('#folio'),d=q('#tour');
if(local)document.documentElement.lang=lang;
const cat=t(['Kitchens','Bathrooms','Living & dining','Bedrooms & more','Outdoors','Before & after'],['Mutfak','Banyo','Yaşam ve yemek alanı','Yatak odası ve diğer','Dış mekân','Öncesi ve sonrası'],['Cocinas','Baños','Salas y comedores','Dormitorios y más','Exteriores','Antes y después']),all=t('All homes','Tüm evler','Todas las casas'),like=t('Saved','Favoriler','Favoritos'),photos=t('photos','fotoğraf','fotos'),open=t('Explore the home','Evi gez','Recorrer la casa'),before=t('Before','Önce','Antes'),after=t('After','Sonra','Después'),plan=t('Estimate my remodel','Tadilat bütçemi hesapla','Calcular mi presupuesto'),contact=t('Request an estimate','Teklif iste','Pedir presupuesto');
let fav=new Set(),mode=-1,current=0,idx=0,list=[],cache={},touch;
try{fav=new Set(JSON.parse(localStorage.tuanaSaved||'[]').filter(x=>Number.isInteger(x)&&x>=0&&x<=160))}catch{}
const specific={15:10,33:15,34:15,35:15,39:15,131:5,141:11,142:7,143:6,144:10,154:6,159:6};
const custom={5:t('Walk-in closet','Giyinme odası','Vestidor'),6:t('Laundry room','Çamaşır odası','Lavandería'),7:t('Dining room','Yemek odası','Comedor'),10:t('Stairs','Merdiven','Escaleras'),11:t('Entry','Giriş','Entrada'),15:t('Pool','Havuz','Piscina')};
groups[6]=groups[6].filter(i=>i!==124) // Keep the original bathroom in Before & After only.
const cover=[1,4,5,14,137,17,123,43,64,72,91,103,111],order=[4,6,7,8,0,3,5,1,2,9,10,11,12],owner=i=>i===124?6:groups.findIndex(g=>g.includes(i)),pair=i=>i>=122&&i<=127,label=i=>custom[specific[i]]||(pair(i)?[cat[2],cat[1],t('Pool','Havuz','Piscina')][Math.floor((i-122)/2)]+' · '+(i%2?after:before):cat[rooms[i]]),tag=i=>'<img data-p="'+i+'" alt="'+names[owner(i)]+' · '+label(i)+'">';
async function bundle(h){
 const url='/dfw-'+String(h).padStart(2,'0')+'.txt';
 for(let attempt=0;attempt<3;attempt++){
  const controller=new AbortController(), timer=setTimeout(()=>controller.abort(),[9000,18000,35000][attempt]);
  try{
   const r=await fetch(url,{signal:controller.signal,cache:attempt?'reload':'default'});
   if(!r.ok)throw Error(r.status);
   const data=await r.json();
   if(!groups[h].every(i=>i>127||/^data:image\//.test(data[i])))throw Error('Incomplete album');
   return data
  }catch(err){if(attempt===2)throw err}
  finally{clearTimeout(timer)}
 }
}
async function loadPhoto(im){
 const i=+im.dataset.p,h=owner(i);
 const fail=()=>{im.alt+=' · '+t('Reload','Yeniden yükleyin','Recargar')};
 im.onerror=fail;
 if(window.pics){im.src=window.pics[i];return}
 if(i>127){
  let [s,n]=i<137?['mckinney-extra-',127]:i<145?['fairview-local',136]:i<152?['plano-i',144]:['dallas-ii',151];
  const url=base+'/'+s+'%20-%20'+(i-n)+'.jpeg';
  im.onerror=()=>{im.onerror=fail;im.src=url+'?retry=1'};
  im.src=url;return
 }
 const request=cache[h]??=bundle(h);
 try{im.src=(await request)[i]}catch{if(cache[h]===request)delete cache[h];fail()}
}
const observer=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
 for(const e of entries)if(e.isIntersecting){observer.unobserve(e.target);loadPhoto(e.target)}
},{rootMargin:'220px'}):null;
function fill(el){
 for(const im of el.querySelectorAll('[data-p]')){
  if(im.dataset.started)continue;
  im.dataset.started='1';
  if(!observer||window.pics||el===d||im.closest('.cover,.stage,.strip'))loadPhoto(im);
  else observer.observe(im)
 }
}
root.innerHTML=`<div class="lead"><button class="cover" aria-label="Fairview">${tag(15)}</button><div class="intro"><small>FAIRVIEW, TX &nbsp; / &nbsp; DFW</small><h1>${t('A whole home, reimagined','Fairview’de evin tamamını yeniledik','Una casa renovada por completo')}</h1><div class="facts">4,416 ft² &nbsp; · &nbsp; $150,000 ${t('budget','bütçe','de presupuesto')} &nbsp; · &nbsp; ${t('10 weeks','10 hafta','10 semanas')}</div><button class="go">${open} &nbsp; →</button></div></div>
<div class="line"><h2>${t('Explore our work','Projeleri keşfet','Explora los proyectos')}</h2>13 ${t('homes','ev','casas')} · ${groups.flat().length} ${photos}</div><div class="bar" id="filters"></div><div id="result" aria-live="polite"></div><div class="cards"></div>`;
const hub=document.createElement('button');hub.className='myOpen';hub.textContent='My Tuana ↗';hub.onclick=()=>myTuana(0);q('#folio .line').append(hub);
window.portfolioT={tag,fill,name:i=>names[owner(i)]+' · '+label(i),open:i=>show(i,true),remove:i=>{if(fav.has(i))toggle(i)},plan:id=>{
 let qs='lang='+lang+'&plan='+encodeURIComponent(id);
 if(!local)return location.assign('/remodeling-cost-calculator?'+qs);
 let w=window.open('','_blank');if(!w)return;w.document.open();w.document.write(window.calc.replaceAll('new URLSearchParams(location.search)',"new URLSearchParams('"+qs+"')"));w.document.close()
}};
fill(root);q('#folio .cover').onclick=q('#folio .go').onclick=()=>show(15,true);
function heart(i){return '<button class="heart" title="'+t('Save or remove favorite','Favorilere ekle veya çıkar','Guardar o quitar de favoritos')+'" aria-label="'+like+' · '+names[owner(i)]+'" aria-pressed="'+fav.has(i)+'">'+(fav.has(i)?'♥':'♡')+'</button>'}
function toggle(i){fav.has(i)?fav.delete(i):fav.add(i);try{localStorage.tuanaSaved=JSON.stringify([...fav])}catch{}draw()}
const [scopes,rates]=[{"0": [1, {"25": 18, "28": 42, "32": 18, "33": 6, "37": 1, "38": 1, "67": 1, "71": 1}], "1": [1, {"25": 18, "28": 42, "32": 18, "33": 6, "37": 1, "38": 1, "67": 1, "71": 1}], "2": [1, {"25": 18, "29": 28, "37": 1, "78": 4, "85": 1}], "3": [1, {"25": 18, "28": 42, "38": 1, "67": 1, "71": 1, "78": 4}], "4": [1, {"25": 18, "28": 42, "29": 28, "32": 18, "37": 1, "67": 1, "71": 1, "88": 12}], "5": [1, {"25": 18, "28": 42, "29": 28, "37": 1, "38": 1, "67": 1, "71": 1}], "7": [2, {"60": 1, "61": 1, "67": 1}], "8": [2, {"54": 90, "59": 1, "60": 1, "67": 1, "69": 1, "78": 4}], "9": [2, {"52": 100, "53": 1, "54": 90, "55": 15, "60": 1, "61": 1, "67": 1, "191": 1}], "10": [2, {"54": 90, "59": 1, "61": 2, "67": 2, "191": 1}], "11": [2, {"54": 90, "59": 1, "60": 1, "61": 1, "67": 1, "69": 1}], "12": [2, {"52": 100, "53": 1, "54": 90, "55": 15, "56": 1, "59": 1, "189": 1}], "13": [2, {"54": 90, "60": 1, "61": 1, "67": 1, "69": 1, "189": 1}], "42": [1, {"25": 18, "28": 42, "29": 28, "32": 18, "33": 6, "37": 1, "67": 1, "71": 1}], "43": [1, {"28": 20, "33": 6, "38": 1, "67": 1, "71": 1}], "44": [2, {"54": 90, "59": 1, "60": 1, "61": 1, "67": 1, "69": 1, "219": 1}], "45": [2, {"54": 90, "59": 1, "60": 1, "61": 1, "67": 1, "69": 1, "219": 1}], "46": [2, {"54": 90, "59": 1, "60": 1, "61": 1, "67": 1}], "47": [2, {"60": 1, "61": 1, "67": 1}], "48": [2, {"54": 90, "60": 1, "61": 1, "67": 1, "193": 1}], "57": [1, {"25": 18, "28": 42, "29": 28, "32": 18, "33": 6, "67": 1, "71": 1}], "58": [1, {"25": 18, "28": 42, "29": 28, "32": 18, "33": 6, "67": 1, "71": 1}], "59": [1, {"25": 18, "28": 42, "33": 6, "78": 4}], "60": [2, {"54": 90, "59": 1, "60": 1, "61": 1, "67": 1, "69": 1, "219": 1}], "61": [2, {"54": 90, "59": 1, "60": 1, "61": 1, "67": 1, "69": 1, "219": 1}], "62": [2, {"54": 90, "56": 1, "59": 1, "60": 1, "61": 1, "66": 1, "67": 1, "219": 1}], "63": [2, {"54": 90, "59": 1, "60": 1, "61": 1, "67": 1}], "71": [1, {"25": 18, "28": 42, "29": 28, "32": 18, "67": 1, "71": 1, "88": 12}], "72": [1, {"25": 18, "28": 42, "29": 28, "32": 18, "67": 1, "71": 1, "88": 12}], "73": [1, {"25": 18, "28": 42, "29": 28, "37": 1, "88": 12}], "74": [2, {"54": 90, "55": 15, "60": 1, "61": 1, "67": 1, "189": 1}], "75": [2, {"60": 1, "61": 1, "67": 1}], "76": [2, {"54": 90, "66": 1, "189": 1}], "84": [1, {"25": 18, "28": 42, "33": 6, "37": 1, "67": 1, "71": 1, "78": 4}], "85": [1, {"25": 18, "28": 42, "33": 6, "37": 1, "67": 1, "71": 1, "78": 4}], "86": [1, {"25": 18, "28": 42, "33": 6, "78": 4}], "87": [2, {"54": 90, "60": 1, "61": 1, "67": 1, "193": 1}], "88": [2, {"60": 1, "61": 1, "66": 1, "67": 2, "219": 1}], "89": [2, {"54": 90, "60": 1, "61": 1, "67": 1, "69": 1, "189": 1}], "97": [1, {"25": 18, "28": 42, "33": 6, "78": 4}], "98": [1, {"25": 18, "28": 42, "33": 6, "78": 4}], "99": [1, {"25": 18, "28": 42, "33": 6, "78": 4}], "100": [2, {"54": 90, "60": 1, "61": 1, "67": 1, "69": 1, "189": 1}], "101": [2, {"52": 100, "53": 1, "54": 90, "55": 15, "189": 1}], "102": [2, {"60": 1, "61": 1, "67": 1}], "109": [1, {"25": 18, "28": 42, "29": 28, "78": 4, "348": 1}], "110": [1, {"25": 18, "28": 42, "29": 28, "78": 4, "348": 1}], "111": [1, {"28": 8, "67": 1, "71": 1}], "112": [1, {"25": 18, "29": 28, "348": 1}], "113": [2, {"54": 90, "66": 1, "69": 1, "189": 1}], "114": [2, {"60": 1, "61": 1, "67": 1}], "115": [2, {"54": 90, "59": 1, "60": 1, "61": 1, "67": 1, "189": 1}], "124": [2, {"54": 90, "59": 1, "69": 1, "78": 4}], "125": [2, {"54": 90, "59": 1, "69": 1, "78": 4}], "128": [2, {"54": 90, "59": 1, "69": 1, "78": 4}], "129": [2, {"54": 90, "59": 1, "69": 1, "191": 1}], "130": [2, {"54": 90, "59": 1, "69": 1, "78": 4}], "132": [1, {"25": 18, "28": 42, "38": 1, "67": 1, "71": 1, "78": 4}], "134": [2, {"54": 90, "60": 1, "61": 1, "67": 1, "69": 1, "189": 1}], "135": [2, {"54": 90, "68": 1, "69": 1}], "136": [2, {"60": 1, "61": 1, "67": 1}], "139": [2, {"54": 90, "59": 1, "60": 1, "61": 1, "67": 1}], "140": [2, {"60": 1, "61": 2, "67": 2}], "146": [2, {"52": 100, "53": 1, "54": 90, "55": 15, "56": 1, "59": 1, "189": 1}], "148": [2, {"52": 100, "53": 1, "54": 90, "55": 15, "189": 1}], "149": [2, {"244": 1}], "150": [2, {"60": 1, "61": 1, "67": 1}], "151": [1, {"25": 18, "28": 42, "37": 1, "78": 4}], "155": [1, {"25": 18, "28": 42, "29": 28, "38": 1, "67": 1, "71": 1}], "157": [2, {"60": 1, "61": 1, "67": 1}], "158": [2, {"52": 100, "53": 1, "54": 90, "55": 15, "189": 1}], "160": [2, {"54": 90, "67": 1, "69": 1}]}, {"25": [["Stock cabinets installed", "Hazır dolap montaj dahil", "Gabinetes prefabricados instalados"], "fit", 250], "28": [["Quartz installed", "Kuvars montaj dahil", "Cuarzo instalado"], "ft²", 70], "29": [["Backsplash", "Tezgâh arası kaplama", "Salpicadero"], "ft²", 50], "32": [["Pulls", "Kulplar", "Tiradores"], "adet", 13.95], "33": [["Island base", "Ada dolabı", "Base de isla"], "fit", 387.5], "37": [["Range hood", "Davlumbaz", "Campana extractora"], "adet", 174], "38": [["Dishwasher", "Bulaşık makinesi", "Lavavajillas"], "adet", 179], "52": [["Shower membrane", "Duş membranı", "Membrana para ducha"], "ft²", 10], "53": [["Shower base", "Duş tabanı", "Base de ducha"], "adet", 872], "54": [["Wall tile", "Duvar fayansı", "Azulejo de pared"], "ft²", 26.4], "55": [["Shower floor mosaic", "Duş zemini mozaik", "Mosaico de ducha"], "ft²", 32.5], "56": [["Niche", "Niş", "Nicho"], "adet", 367.5], "59": [["Frameless shower glass", "Çerçevesiz duş camı", "Vidrio sin marco"], "adet", 1600], "60": [["Vanity", "Lavabo dolabı", "Mueble de baño"], "adet", 943], "61": [["Mirror", "Ayna", "Espejo"], "adet", 279.5], "66": [["Toilet", "Klozet", "Inodoro"], "adet", 596], "67": [["Faucet", "Batarya", "Grifo"], "adet", 505], "68": [["Single-handle shower valve & trim", "Tek kollu duş vanası ve trim", "Válvula y acabado de ducha monomando"], "adet", 1551], "69": [["Tub install", "Küvet montajı", "Instalar tina"], "adet", 2094], "71": [["Kitchen sink", "Evye", "Fregadero"], "adet", 801.5], "78": [["Recessed LED", "Gömme LED", "LED empotrado"], "adet", 237.5], "85": [["Chandelier", "Avize", "Lámpara de araña"], "adet", 539], "88": [["Under-cabinet LED", "Dolap altı LED", "LED bajo gabinete"], "fit", 67.5], "189": [["Showerhead installed", "Duş başlığı montaj dahil", "Regadera instalada"], "adet", 264], "191": [["Rain shower set", "Yağmur duşu seti", "Ducha de lluvia"], "adet", 725], "193": [["Semi-frameless slider", "Yarı çerçevesiz sürgülü duş kapısı", "Corrediza con marco parcial"], "adet", 700], "219": [["Vanity light", "Banyo ayna aydınlatması", "Luz de lavabo"], "adet", 225], "244": [["Barn door", "Raylı ahır kapısı", "Puerta de granero"], "adet", 850], "348": [["Install microwave", "Mikrodalga fırın montajı", "Instalar microondas"], "adet", 185]}]
const compare=t('Compare','Karşılaştır','Comparar'),similar=t('Similar designs','Benzer tasarımlar','Diseños similares'),cost=t('What would this cost?','Bu tasarım ne kadara mal olur?','¿Cuánto costaría este diseño?')
const selected=[],popup=document.createElement('dialog')
const floating=document.createElement('button');floating.id='compareTray';floating.dataset.viewcmp='';floating.hidden=true;root.append(floating)
popup.id='designCompare';document.body.append(popup)
const calc=i=>'/remodeling-cost-calculator?lang='+lang+'&room='+scopes[i][0]+'&inspiration='+i
const usd=x=>new Intl.NumberFormat(['en-US','tr-TR','es-US'][l],{style:'currency',currency:'USD',maximumFractionDigits:2}).format(x)
function related(i){
 const a=scopes[i]?.[1]||{}
 const score=j=>{const b=scopes[j]?.[1]||{};return Object.keys(a).filter(k=>k in b).length/Math.max(1,Object.keys({...a,...b}).length)}
 return Array.from({length:161},(_,n)=>n).filter(j=>j!==124&&j!==i&&(scopes[i]?scopes[j]?.[0]===scopes[i][0]:label(j)===label(i))).sort((x,y)=>score(y)-score(x)||Number(owner(x)===owner(i))-Number(owner(y)===owner(i)))
}
function choose(i){
 if(selected.includes(i))selected.splice(selected.indexOf(i),1)
 else if(selected.length<3)selected.push(i)
 syncCompare()
}
function syncCompare(){
 document.querySelectorAll('[data-compare]').forEach(b=>{
 const i=+b.dataset.compare,on=selected.includes(i)
 b.disabled=!on&&selected.length===3;b.setAttribute('aria-pressed',on)
 b.textContent=(on?'✓ ':'+ ')+compare
 })
 document.querySelectorAll('[data-viewcmp]').forEach(b=>{b.hidden=!selected.length;b.textContent=compare+' ('+selected.length+'/3) →'})
}
const calcFallback=i=>'/remodeling-cost-calculator?lang='+lang+'&room='+(specific[i]||(pair(i)?(i<124?3:i<126?2:15):[1,2,3,4,14][rooms[i]]))
function actions(el,i){
 const box=document.createElement('div');box.className='designLinks'
 if(scopes[i])box.innerHTML='<a href="'+calc(i)+'">'+cost+' ↗</a><button data-compare="'+i+'"></button>'
 if(related(i).length)box.insertAdjacentHTML('beforeend','<button data-related="'+i+'">'+similar+' →</button>')
 if(!scopes[i])box.innerHTML+='<a href="'+calcFallback(i)+'">'+cost+' ↗</a>'
 el.append(box)
}
function inspect(i){
 const ids=i==null?selected:[i],compareMode=i==null
 const suggestions=related(ids[0]).filter(j=>!ids.includes(j))
 const head=compareMode?t('Compare designs','Tasarım karşılaştırma','Comparar diseños'):similar
 popup.innerHTML='<header><strong id="cmpTitle">'+head+'</strong><button data-dismiss>'+t('Close','Kapat','Cerrar')+' ×</button></header>'
 popup.setAttribute('aria-labelledby','cmpTitle')
 if(compareMode){
 const keys=[...new Set(ids.flatMap(j=>Object.keys(scopes[j][1])))]
 popup.insertAdjacentHTML('beforeend','<p>'+t('Standard · Sample quantities. Totals cover the listed work only. A dash means the item is excluded.','Standard · Örnek miktarlar. Yalnızca listedeki işler fiyatlandırıldı. Çizgi, işin hesaba katılmadığını gösterir.','Standard · Cantidades de ejemplo. Solo se incluyen los trabajos indicados. Una raya indica que el trabajo no está incluido.')+'</p><div class="cmpScroll"><table><thead><tr><th>'+t('Scope','İş kalemi','Trabajo')+'</th>'+ids.map(j=>{
 const items=scopes[j][1],total=Object.keys(items).reduce((v,k)=>v+rates[k][2]*items[k],0)
 return '<th>'+tag(j)+names[owner(j)]+' #'+j+'<b>'+usd(total)+'</b><a href="'+calc(j)+'">'+t('Customize','Düzenle','Personalizar')+' ↗</a><button data-drop="'+j+'">'+t('Remove','Kaldır','Quitar')+'</button></th>'
 }).join('')+'</tr></thead><tbody>'+keys.map(k=>'<tr><th>'+rates[k][0][l]+'</th>'+ids.map(j=>{
 const n=scopes[j][1][k],u=rates[k][1]
 return '<td>'+(n?n+' '+(u==='adet'?t('ea','adet','ud.'):u==='fit'?'ft':u)+'<br>'+usd(n*rates[k][2]):'—')+'</td>'
 }).join('')+'</tr>').join('')+'</tbody></table></div>')
 }
 if(!compareMode||ids.length<3){
 popup.insertAdjacentHTML('beforeend','<h3>'+(compareMode?t('Add another design','Bir tasarım daha ekle','Agregar otro diseño'):names[owner(i)]+' #'+i+' · '+label(i))+'</h3><div class="cmpGrid"></div>')
 const grid=popup.querySelector('.cmpGrid')
 for(let j of suggestions.slice(0,compareMode?9:6)){
 const item=document.createElement('div')
 item.innerHTML='<button data-photo="'+j+'">'+tag(j)+names[owner(j)]+' #'+j+'</button>'+(scopes[j]?'<button data-compare="'+j+'"></button>':'')
 grid.append(item)
 }
 }
 if(!compareMode&&scopes[i])popup.insertAdjacentHTML('beforeend','<footer><button data-compare="'+i+'"></button><button data-viewcmp></button></footer>')
 popup.dataset.source=String(i);popup.dataset.mode=compareMode?'table':'ideas'
 if(!popup.open)popup.showModal()
 fill(popup);syncCompare();popup.scrollTop=0;popup.querySelector('[data-dismiss]').focus({preventScroll:true})
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return
 const v=b.dataset
 if('compare'in v){if(popup.open&&popup.dataset.mode==='ideas'&&!selected.length&&b.closest('.cmpGrid')&&scopes[popup.dataset.source])choose(+popup.dataset.source);choose(+v.compare);if(popup.open&&popup.dataset.mode==='table')inspect(null)}
 else if('related'in v)inspect(+v.related)
 else if('viewcmp'in v&&selected.length)inspect(null)
 else if('drop'in v){choose(+v.drop);if(selected.length)inspect(null);else popup.close()}
 else if('dismiss'in v)popup.close()
 else if('photo'in v&&popup.contains(b)){popup.close();show(+v.photo,true)}
})

const pairName=i=>[t('Living room','Salon','Sala'),cat[1],t('Pool & deck','Havuz ve teras','Piscina y terraza')][Math.floor((i-122)/2)]
function draw(){
 const f=q('#filters'),cards=q('#folio .cards');cards.replaceChildren();f.replaceChildren();
 [all,...cat,like+' ('+fav.size+')'].forEach((v,k)=>{let b=document.createElement('button');b.textContent=v;b.setAttribute('aria-pressed',k-1===mode);b.onclick=()=>{mode=k-1;draw();f.children[k].focus({preventScroll:true})};f.append(b)});
 if(!local){const a=document.createElement('a');a.href='#ideas';a.textContent=t('Design ideas','Tasarım fikirleri','Ideas de diseño')+' ↓';a.onclick=()=>{active='ideas';renderGallery()};f.append(a)}
 let ids=mode===6?[...fav]:mode===5?[123,125,127]:mode===-1?order.map(h=>cover[h]):order.flatMap(h=>groups[h].filter(i=>rooms[i]===mode));
 q('#result').textContent=mode===6&&!ids.length?t('Tap ♡ on a photo to save it here.','Beğendiğiniz fotoğraftaki ♡ simgesine dokunun.','Pulsa ♡ para guardar una foto.'):mode===5?t('Different angles, paired by space.','Aynı alanı farklı açılardan karşılaştırın.','Compara cada espacio desde distintos ángulos.'):mode>=0?ids.length+' '+photos:'';
 if(mode===6&&ids.length){const a=document.createElement('a');a.className='go';a.textContent=t('Draft email to Tuana','Tuana’ya e-posta hazırla','Preparar correo para Tuana');a.href='mailto:mike@tuanahomesolutions.com?subject='+encodeURIComponent(like+' · Tuana')+'&body='+encodeURIComponent(ids.map(i=>names[owner(i)]+' · '+label(i)+' '+site+prefix+'/gallery?project='+owner(i)+'&photo='+i).join('\n'));f.append(a)}
 cards.classList.toggle('paired',mode===5)
 ids.forEach(i=>{let h=owner(i),el=document.createElement('div');el.className='tile';el.innerHTML='<button><span class="shot">'+tag(i)+'</span><strong>'+names[h]+' ↗</strong><span class="sub">'+(mode===-1?groups[h].length+' '+photos:label(i))+'</span></button>'+heart(i);if(mode===5)el.firstChild.innerHTML='<span class="pairThumb">'+[i-1,i].map(j=>'<span>'+tag(j)+'<b>'+(j===i?after:before)+'</b></span>').join('')+'</span><strong>'+pairName(i)+' ↗</strong><span class="sub">'+names[h]+' · TX</span>'
 el.firstChild.onclick=()=>show(i);el.lastChild.onclick=()=>toggle(i);actions(el,i);cards.append(el)})
 f.insertAdjacentHTML('beforeend','<button data-viewcmp></button>');syncCompare();fill(cards)
}
function show(i,whole=false){
 if(i===124){list=[123,125,127];idx=1;d.showModal();paint();return}
 current=owner(i);list=whole||mode===-1?groups[current]:mode===6?[...fav]:mode===5?[123,125,127]:groups[current].filter(j=>rooms[j]===mode);idx=list.indexOf(i);d.showModal();paint()
}
function move(n){idx=(idx+n+list.length)%list.length;paint()}
function paint(){
 let i=list[idx],h=current=owner(i),duo=pair(i)&&list.length===3&&list[0]===123,room=specific[i]||(pair(i)?(i<124?3:i<126?2:15):[1,2,3,4,14][rooms[i]]);
 d.innerHTML=`<div class="bar"><b style="margin-right:auto">${names[h]} · ${idx+1} / ${list.length}</b><button id="prev" aria-label="${t('Previous','Önceki','Anterior')}">←</button><button id="next" aria-label="${t('Next','Sonraki','Siguiente')}">→</button><button id="exit">${t('Close','Kapat','Cerrar')} ×</button></div>
 <div class="stage ${duo?'duo':''}">${duo?[i-i%2,i-i%2+1].map(j=>'<div class="pair">'+tag(j)+'<b>'+label(j)+'</b></div>').join(''):tag(i)}</div>
 <div class="strip">${list.map((j,k)=>'<button aria-current="'+(idx===k)+'">'+tag(j)+'</button>').join('')}</div>
 <div class="story"><h2>${names[h]} · ${label(i)}</h2>${notes[l][h]}<div class="bar">${heart(i)}<button id="homeTour">${open}</button><a href="${base}/remodeling-cost-calculator?lang=${lang}&room=${room}${room===1||room===2?'&inspiration='+i:''}">${plan} →</a><a href="${base+prefix}/remodeling#contact">${contact}</a></div></div>`;
 const interest=document.createElement('button');interest.className='myOpen';interest.textContent=t('I want something like this','Ben de böyle bir şey istiyorum','Quiero algo así');
const bar=q('#tour .story .bar');bar.before(interest);
if(pair(i)){
 const first=i-i%2,stage=q('#tour .stage'),switcher=document.createElement('div')
 switcher.className='bar pairSwitch'
 stage.before(switcher)
 function switchView(v){
 stage.classList.toggle('duo',v===1)
 stage.innerHTML=(v===1?[first,first+1]:[first+(v===2?1:0)]).map(j=>'<div class="pair">'+tag(j)+'<b>'+(j===first?before:after)+'</b></div>').join('')
 Array.from(switcher.children).forEach((b,k)=>b.setAttribute('aria-pressed',String(k===v)))
 fill(stage)
 }
 ;[before,t('Side by side','Birlikte gör','Ver ambas'),after].forEach((txt,v)=>{const b=document.createElement('button');b.textContent=txt;b.onclick=()=>switchView(v);switcher.append(b)})
 switchView(duo?1:i%2?2:0)
 q('#tour .story h2').textContent=names[h]+' · '+pairName(i)
}
if(scopes[i])bar.querySelector('a').textContent=cost+' →';
if(related(i).length)bar.insertAdjacentHTML('beforeend','<button data-related="'+i+'">'+similar+'</button>');
if(scopes[i])bar.insertAdjacentHTML('beforeend','<button data-compare="'+i+'"></button><button data-viewcmp></button>');
syncCompare();
const ask=bar.querySelectorAll('a')[1];ask.href=base+prefix+'/remodeling?tuanaPhoto='+i+'#contact';
ask.textContent=t('Request a free consultation','Ücretsiz görüşme iste','Solicitar una consulta gratuita');
const choice=document.createElement('div');choice.className='bar';choice.style.display='none';interest.after(choice);
interest.onclick=()=>{choice.style.display=choice.style.display==='none'?'flex':'none';choice.replaceChildren();
let b=document.createElement('button');b.textContent=fav.has(i)?'♥ '+like:t('♡ Save to favorites','♡ Favorilere ekle','♡ Guardar en favoritos');b.onclick=()=>{if(!fav.has(i))q('#tour .heart').click();b.textContent='♥ '+like};
let estimate=document.createElement('button');estimate.textContent=plan;estimate.onclick=()=>bar.querySelector('a').click();let consult=document.createElement('button');consult.textContent=ask.textContent;consult.onclick=()=>ask.click();choice.append(b,estimate,consult)};
if(local){ask.onclick=e=>{e.preventDefault();const note=document.createElement('p');note.textContent=t('Preview only. No request was sent.','Önizleme. Görüşme talebi gönderilmedi.','Vista previa. No se envió la solicitud.')+' · '+names[h]+' · '+label(i)+' (#'+i+')';bar.after(note)}}
if(local&&window.calc){
 const button=bar.querySelector('a');
 button.onclick=e=>{e.preventDefault();const w=window.open('','_blank');if(!w){location.href=button.href;return}w.document.open();w.document.write(window.calc.replace('<head>', '<head><base href="https://www.tuanahomesolutions.com/">').replaceAll('new URLSearchParams(location.search)',"new URLSearchParams('lang="+lang+"&room="+room+"')"));w.document.close()}
 }
 if(h===6&&!duo){const cmp=document.createElement('button');cmp.textContent=cat[5];cmp.onclick=()=>{list=[123,125,127];idx=pair(i)?Math.floor((i-122)/2):room===2?1:room===15?2:0;paint()};q('#homeTour').after(cmp)}
 q('#prev').onclick=()=>move(-1);q('#next').onclick=()=>move(1);q('#exit').onclick=()=>d.close();q('#homeTour').onclick=()=>{list=groups[h];idx=list.indexOf(i);paint()};
 q('#tour .heart').onclick=e=>{toggle(i);e.currentTarget.setAttribute('aria-pressed',fav.has(i));e.currentTarget.textContent=fav.has(i)?'♥':'♡'};[...q('#tour .strip').children].forEach((b,k)=>b.onclick=()=>{idx=k;paint()});fill(d);let s=q('#tour .strip');s.scrollLeft=s.children[idx].offsetLeft-s.clientWidth/2;d.scrollTop=0;q('#exit').focus({preventScroll:true})
}
d.onkeydown=e=>{if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1)};
d.onclick=e=>{if(e.target===d)d.close()};
d.ontouchstart=e=>touch=e.target.closest('.stage')&&e.touches.length===1?e.touches[0]:null;
d.ontouchend=e=>{if(!touch)return;let x=e.changedTouches[0],dx=x.clientX-touch.clientX;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(x.clientY-touch.clientY))move(dx<0?1:-1);touch=null};
if(query.get('view')==='before-after'){mode=5;requestAnimationFrame(()=>q('#filters').scrollIntoView({block:'start'}))}
draw();let p=query.get('project'),h=p==='mckinney'?6:Number(p),i=Number(query.get('photo'));if(p&&groups[h])show(query.has('photo')&&groups[h].includes(i)?i:cover[h],true)
})();
