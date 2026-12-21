const {scrypt,createHmac}=require('node:crypto');
const derive=require('node:util').promisify(scrypt);
const base="https://tuana-investor-crm.mikimayk.chatgpt.site/api/";
const name="__Host-tuana-staff";
module.exports=async(req,res)=>{
 res.setHeader('Cache-Control','private,no-store');res.setHeader('X-Frame-Options','DENY');
 const fail=(n=401)=>res.status(n).json({error:'Oturum veya hesap bilgileri doğrulanamadı.'});
 try{
 const site=process.env.TUANA_CRM_SITE_TOKEN,key=process.env.TUANA_CRM_INTAKE_KEY;
 if(!site||!key)return fail(503);
 if(req.method==='GET'&&req.query?.check==='remodel')return await require('../server/remodel.cjs').health(req,res);
 if(req.method!=='POST'||req.headers.origin!=='https://www.tuanahomesolutions.com'||!req.headers['content-type']?.startsWith('application/json')||req.headers['sec-fetch-site']==='cross-site')return fail(403);
 const {action,email,password,code,body}=req.body||{};
 if(action==='remodel-intake'){
 try{return await require('../server/remodel.cjs').intake(req,res)}catch{console.warn('Remodel intake unavailable. Check Formspree.');return fail(503)}
 }
 const token=(req.headers.cookie||'').match(/(?:^|;\s*)__Host-tuana-staff=([a-f0-9]{64})(?:;|$)/)?.[1];
 const cookie=(v)=>res.setHeader('Set-Cookie',name+'='+v+'; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age='+(v?3600:0));
 async function call(route,b,owner=false){
 const headers={'OAI-Sites-Authorization':'Bearer '+site,'content-type':'application/json','x-tuana-intake-key':key};
 if(owner)headers['x-tuana-owner-session']=token;
 return fetch(base+route,{method:b?'POST':'GET',headers,body:b?JSON.stringify(b):undefined,redirect:'error',signal:AbortSignal.timeout(18000)})
 }
 if(action==='activate'||action==='login'){
 if(typeof password!=='string'||password.length<12||password.length>128||typeof email!=='string'||email.length>320||!email.includes('@')||action==='activate'&&!/^[a-f0-9]{64}$/.test(code))return fail();
 const user=email.trim().toLowerCase();
 const salt=createHmac('sha256',key).update('tuana-staff-v1:'+user).digest();
 const proof=(await derive(password,salt,64,{N:131072,r:8,p:1,maxmem:180000000})).toString('hex');
 const r=await call('staff',{op:action,email:user,code,proof});if(!r.ok)return fail(r.status>=500?503:401);
 const v=await r.json();if(!/^[a-f0-9]{64}$/.test(v.token))return fail();cookie(v.token);return res.json({ok:true})
 }
 if(action==='logout')cookie('');
 if(!token)return fail();
 const r=await call('staff',{op:action==='logout'?'logout':'status',token});
 if(!r.ok)return fail(r.status>=500?503:401);
 const a=await r.json();if(action==='status'||action==='logout')return res.json(a);
 if(a.admin===true&&action==='remodel-admin')return await require('../server/remodel.cjs').admin(body,res,req);
 if(!a.admin||!['crm','portal-admin','staff'].includes(action)||action==='staff'&&!['list','issue','disable'].includes(body?.op))return fail(403);
 const result=await call(action,body,true);return res.status(result.status).json(await result.json());
 }catch{return fail(503)}
};
