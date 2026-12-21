const base='https://taumjnvcmtekrebmgsyd.supabase.co';
const stages=['Yeni başvuru','İlk görüşme','Keşif','Teklif','Onay','Uygulama','Teslim','Beklemede','Kapalı'];
const uuid=s=>typeof s==='string'&&/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(s);
async function api(path,method='GET',data,userToken){
 const key=process.env.TUANA_REMODEL_SERVER_KEY;
 if(!key)throw Error('config');
 const headers={apikey:key,'content-type':'application/json',Prefer:'return=representation'};
 if(userToken||!key.startsWith('sb_secret_'))headers.Authorization='Bearer '+(userToken||key);
 const r=await fetch(base+path,{method,headers,body:data&&JSON.stringify(data),redirect:'error',signal:AbortSignal.timeout(7000)});
 if(!r.ok)throw Error('db');return r.json()
}
const rest=(p,...args)=>api('/rest/v1/remodel_'+p,...args);
async function intake(req,res){
 const data=req.body?.fields||{},id=req.body?.id;
 const field=(s,n=180)=>typeof data[s]==='string'?data[s].trim().slice(0,n):'';
 const email=field('email',320).toLowerCase(),customer=(field('first_name')+' '+field('last_name')).trim();
 if(!uuid(id)||!customer||!/^\S+@\S+\.\S+$/.test(email))return res.status(400).json({ok:false});
 let scope=null;
 try{scope=require('./scope.cjs')(req.body.scope,field("locale",2))}catch{return res.status(400).json({ok:false})}
 let owner_id=null;
 if(req.headers.authorization?.startsWith('Bearer ')){
 const user=await api('/auth/v1/user','GET',null,req.headers.authorization.slice(7));
 if(user.email_confirmed_at&&user.email?.toLowerCase()===email&&uuid(user.id))owner_id=user.id
 }
 const sent=await fetch('https://formspree.io/f/mykqwore',{method:'POST',headers:{Accept:'application/json','Content-Type':'application/json'},body:JSON.stringify({first_name:field('first_name'),last_name:field('last_name'),email,phone:field('phone'),project_city:field('project_city'),service:field('service'),message:field('message',9000),reference:id,...(scope?{plan:JSON.stringify(scope)}:{})}),redirect:'error',signal:AbortSignal.timeout(12000)});
 if(!sent.ok)return res.status(502).json({ok:false});
 try{await rest('jobs','POST',{id,customer,email,owner_id,scope,phone:field('phone'),city:field('project_city'),service:field('service'),message:field('message',9000),locale:field('locale',2)})}catch{console.warn('Remodel CRM copy unavailable, recover from Formspree',id)}
 return res.json({ok:true})
}
async function admin(b,res){
 const bad=()=>res.status(400).json({ok:false});
 if(b?.op==='book'||b?.op==='saveBook'){
 const path='cost_book?id=eq.1',rates=require('./rates.json');
 if(b.op==='book')return res.json({... (await rest(path))[0],catalog:Object.entries(rates).map(([id,[name,unit]])=>({id,name,unit}))});
 const {costs,revision}=b;
 if(!uuid(revision)||!costs||Array.isArray(costs)||typeof costs!=='object'||!Object.entries(costs).every(([k,v])=>/^[1-9]\d{0,2}_[012]$/.test(k)&&rates[k.split('_')[0]]&&Number.isFinite(v)&&v>=0&&v<=999999999&&+v.toFixed(2)===v))return bad();
 const [row]=await rest(path+'&revision=eq.'+revision,'PATCH',{costs,revision:require('node:crypto').randomUUID(),updated_at:new Date().toISOString()});
 return row?res.json(row):res.status(409).json({ok:false})
 }
 if(b?.op==='list'){
 const offset=Number.isSafeInteger(b.offset)&&b.offset>=0?b.offset:0;
 return res.json(await rest('jobs?order=created_at.desc,id.desc&limit=50&offset='+offset))
 }
 if(!uuid(b?.id))return bad();
 const path='jobs?id=eq.'+b.id;
 if(b.op==='save'){
 const {stage,quote,paid,visit,notes,progress}=b;
 const pricing=b.pricing;
 if(pricing!==undefined&&(!pricing||!Array.isArray(pricing.costs)||pricing.costs.length>700||!pricing.costs.every(x=>x===null||Number.isFinite(x)&&x>=0&&x<1e9)||!Number.isFinite(pricing.margin)||pricing.margin<0||pricing.margin>=100||!Number.isFinite(pricing.extra)||pricing.extra<0||pricing.extra>=1e10))return bad();
 if(!uuid(b.revision)||!stages.includes(stage)||typeof notes!=='string'||notes.length>6000||![quote,paid].every(x=>x===null||Number.isFinite(x)&&x>=0&&x<1e10)||!Number.isInteger(progress)||progress<0||progress>100||visit!==null&&(typeof visit!=='string'||!Number.isFinite(Date.parse(visit))))return bad();
 const rows=await rest(path+'&revision=eq.'+b.revision,'PATCH',{stage,quote,paid,visit,notes,progress,pricing:pricing&&{costs:pricing.costs,margin:pricing.margin,extra:pricing.extra},revision:require('node:crypto').randomUUID()});
 return rows.length?res.json(rows[0]):res.status(409).json({ok:false})
 }
 const [job]=await rest(path);
 if(!job?.owner_id)return bad();
 const owner=job.owner_id;
 if(b.op==='photos')return res.json(await rest('photos?select=image,slot&shared=eq.true&owner_id=eq.'+owner));
 if(b.op==='history')return res.json(await rest('updates?select=kind,details,created_at&order=created_at.desc&owner_id=eq.'+owner));
 if(b.op==='publish'&&['estimate','appointment','progress'].includes(b.kind)&&typeof b.details==='string'&&b.details.trim()&&b.details.length<3000){
 await rest('updates','POST',{owner_id:owner,kind:b.kind,details:b.details.trim()});return res.json({ok:true})
 }
 return bad()
}
module.exports={intake,admin}
