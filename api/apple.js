const {randomBytes,createHmac,createHash,createPublicKey,sign,verify}=require("node:crypto");
const issuer="https://appleid.apple.com",origin="https://www.tuanahomesolutions.com",redirect_uri=origin+"/api/apple";
const staff="__Host-tuana-staff",flow="__Host-tuana-apple";
const enc=o=>Buffer.from(JSON.stringify(o)).toString('base64url');
const decode=s=>JSON.parse(Buffer.from(s,'base64url').toString());
const now=()=>Math.floor(Date.now()/1000);
const random=()=>randomBytes(32).toString('hex');
const mac=(key,x)=>createHmac('sha256',key).update(x).digest('hex');
const cookie=(name,value,life,same)=>name+'='+value+'; Path=/; Max-Age='+life+'; HttpOnly; Secure; SameSite='+same;
async function identity(jwt,id,nonce){
 const parts=jwt.split('.');if(parts.length!==3)throw Error();
 const [h,p,s]=parts,head=decode(h);
 if(head.alg!=='RS256'||typeof head.kid!=='string')throw Error();
 const r=await fetch(issuer+'/auth/keys',{redirect:'error',signal:AbortSignal.timeout(6000)});
 if(!r.ok)throw Error();
 const key=(await r.json()).keys.find(k=>k.kid===head.kid&&k.kty==='RSA'&&k.use==='sig');
 if(!key||!verify('RSA-SHA256',Buffer.from(h+'.'+p),createPublicKey({key,format:'jwk'}),Buffer.from(s,'base64url')))throw Error();
 const a=decode(p);
 if(a.iss!==issuer||a.aud!==id||!Number.isInteger(a.exp)||a.exp<=now()||!Number.isInteger(a.iat)||a.iat>now()+60||a.iat<now()-660||a.nonce!==nonce||typeof a.sub!=='string'||!a.sub)throw Error();
 return createHash('sha256').update(JSON.stringify([issuer,id,a.sub])).digest('hex')
}
module.exports=async(req,res)=>{
 const {TUANA_APPLE_ID:id,TUANA_APPLE_TEAM:team,TUANA_APPLE_KID:kid,TUANA_APPLE_P8:p8,TUANA_APPLE_BRIDGE:key,TUANA_CRM_SITE_TOKEN:site,TUANA_CRM_INTAKE_KEY:intake}=process.env;
 const ready=!!(id&&team&&kid&&p8&&key?.length>=32&&site&&intake);
 res.setHeader('Cache-Control','private,no-store');res.setHeader('Referrer-Policy','no-referrer');res.setHeader('X-Frame-Options','DENY');
 if(req.method==='GET')return res.json({ready});
 if(req.method!=='POST'||!ready)return res.status(403).end();
 const cookies=Object.fromEntries((req.headers.cookie||'').split(/; */).map(c=>c.split('=')));
 const clear=cookie(flow,'',0,'None');
 try{
 if(req.headers.origin===origin&&req.headers['content-type']?.startsWith('application/json')){
 if(req.body?.mode==='confirm'){
 const [v,tag]=cookies[flow].split('.');
 if(mac(key,v)!==tag)throw Error();
 const pending=decode(v),session=cookies[staff];
 if(!pending.subject||!session||pending.expires<=now()||pending.sessionHash!==mac(key,session))throw Error();
 const result=await fetch("https://tuana-investor-crm.mikimayk.chatgpt.site/api/staff",{method:'POST',headers:{'content-type':'application/json','OAI-Sites-Authorization':'Bearer '+site,'x-tuana-intake-key':intake,'x-tuana-apple':key},body:JSON.stringify({op:'appleLink',subject:pending.subject,token:session}),redirect:'error',signal:AbortSignal.timeout(9000)});
 if(!result.ok)throw Error();
 const {token}=await result.json();if(!/^[a-f0-9]{64}$/.test(token))throw Error();
 res.setHeader('Set-Cookie',[clear,cookie(staff,token,3600,'Strict')]);return res.json({ok:true})
 }
 const mode=req.body?.mode;if(!['login','link'].includes(mode))throw Error();
 const session=mode==='link'?cookies[staff]:'';
 if(mode==='link'&&!/^[a-f0-9]{64}$/.test(session))throw Error();
 const state=random(),nonce=random();
 const data=enc({mode,state,nonce,expires:now()+600,sessionHash:mac(key,session)});
 res.setHeader('Set-Cookie',cookie(flow,data+'.'+mac(key,data),600,'None'));
 const params=new URLSearchParams({client_id:id,redirect_uri,response_type:'code',response_mode:'form_post',state,nonce});
 return res.json({url:issuer+'/auth/authorize?'+params})
 }
 if(req.headers.origin!==issuer||!req.headers['content-type']?.startsWith('application/x-www-form-urlencoded'))throw Error();
 const [data,sig]=cookies[flow].split('.');
 if(mac(key,data)!==sig)throw Error();
 const f=decode(data),b=typeof req.body==='string'?Object.fromEntries(new URLSearchParams(req.body)):req.body;
 if(f.expires<=now()||b.state!==f.state||typeof b.code!=='string'||!b.code)throw Error();
 const input=enc({alg:'ES256',kid})+'.'+enc({iss:team,iat:now(),exp:now()+300,aud:issuer,sub:id});
 const client_secret=input+'.'+sign('sha256',Buffer.from(input),{key:p8.replaceAll('\\n','\n'),dsaEncoding:'ieee-p1363'}).toString('base64url');
 const r=await fetch(issuer+'/auth/token',{method:'POST',body:new URLSearchParams({client_id:id,client_secret,redirect_uri,grant_type:'authorization_code',code:b.code}),redirect:'error',signal:AbortSignal.timeout(9000)});
 if(!r.ok)throw Error();
 const subject=await identity((await r.json()).id_token,id,f.nonce);
 if(f.mode==='link'){
 const pending=enc({subject,expires:now()+120,sessionHash:f.sessionHash});
 res.setHeader('Set-Cookie',cookie(flow,pending+'.'+mac(key,pending),120,'Strict'));
 return res.redirect(303,'/admin?apple=confirm')
 }
 const response=await fetch("https://tuana-investor-crm.mikimayk.chatgpt.site/api/staff",{method:'POST',headers:{'content-type':'application/json','OAI-Sites-Authorization':'Bearer '+site,'x-tuana-intake-key':intake,'x-tuana-apple':key},body:JSON.stringify({op:'appleLogin',subject}),redirect:'error',signal:AbortSignal.timeout(9000)});
 if(!response.ok)throw Error();
 const {token}=await response.json();if(!/^[a-f0-9]{64}$/.test(token))throw Error();
 res.setHeader('Set-Cookie',[clear,cookie(staff,token,3600,'Strict')]);return res.redirect(303,'/admin')
 }catch{res.setHeader('Set-Cookie',clear);return res.redirect(303,'/admin?apple=failed')}
};
