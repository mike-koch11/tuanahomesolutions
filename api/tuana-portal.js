const bridge=require("../server/bridge.cjs");
// Public project URL + publishable key only. The project service role and CRM
// publication key never enter the website repository or visitor's browser.
const PROJECT = "https://taumjnvcmtekrebmgsyd.supabase.co";
const PUBLIC_KEY = "sb_publishable_hJjmJz2mZ2JBQ9aKV5Xi_A_3FVIKtq3";
const origins = new Set(["https://tuanahomesolutions.com","https://www.tuanahomesolutions.com"]);
const cookieName="__Host-tuana-investor";
const timeout=(ms=12000)=>AbortSignal.timeout(ms);
const cookie=(token,maxAge)=>cookieName+"="+encodeURIComponent(token)+"; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age="+maxAge;
function session(req){const header=req.headers.cookie||"";for(const entry of header.split(";")){const [name,...rest]=entry.trim().split("=");if(name===cookieName){try{const value=decodeURIComponent(rest.join("="));return /^[A-Za-z0-9._-]{20,3800}$/.test(value)?value:""}catch{return ""}}}return ""}
function reply(res,data,status=200){res.status(status).json(data)}
async function remote(path,body,token){
 const headers={"Content-Type":"application/json",apikey:PUBLIC_KEY};if(token)headers.Authorization="Bearer "+token;
 const response=await fetch(PROJECT+path,{method:"POST",headers,body:JSON.stringify(body),redirect:"error",signal:timeout()});
 let data;try{data=await response.json()}catch{data=null}return {status:response.status,ok:response.ok,data};
}
const sendEdge=(body,token)=>remote("/functions/v1/tuana-investor",body,token);
module.exports=async function handler(req,res){
 res.setHeader("Cache-Control","private, no-store, max-age=0");res.setHeader("Pragma","no-cache");res.setHeader("X-Content-Type-Options","nosniff");res.setHeader("X-Frame-Options","DENY");res.setHeader("Referrer-Policy","no-referrer");
 try{
  if(!PROJECT.startsWith("https://")||PUBLIC_KEY.startsWith("__"))return reply(res,{error:"unavailable"},503);
  if(req.method==="GET"){
   const token=session(req);if(!token)return reply(res,{error:"sign-in"},401);
   if(token.startsWith("p_")){try{return reply(res,await bridge({scope:"investor",step:"snapshot",token}))}catch{return reply(res,{error:"sign-in"},401)}}
   const r=await sendEdge({op:"data"},token);
   if(!r.ok){if(r.status===401||r.status===403)res.setHeader("Set-Cookie",cookie("",0));return reply(res,{error:r.status===401||r.status===403?"sign-in":"unavailable"},r.status===401||r.status===403?401:503);}
   return reply(res,{snapshot:r.data.snapshot,updatedAt:r.data.updatedAt});
  }
  if(req.method!=="POST")return reply(res,{error:"invalid"},405);
  if(!origins.has(req.headers.origin)||req.headers["sec-fetch-site"]==="cross-site"||!String(req.headers["content-type"]||"").startsWith("application/json"))return reply(res,{error:"invalid"},403);
  if(Number(req.headers["content-length"]||0)>4096)return reply(res,{error:"invalid"},413);
  const b=typeof req.body==="string"?JSON.parse(req.body):req.body;
  if(!b||typeof b!=="object"||Array.isArray(b)||JSON.stringify(b).length>4096)return reply(res,{error:"invalid"},400);
  if(b.op==="logout"){
   const token=session(req);res.setHeader("Set-Cookie",cookie("",0));
   if(token.startsWith("p_"))await bridge({scope:"investor",step:"end",token}).catch(()=>null);else if(token)await remote("/auth/v1/logout?scope=local",{},token).catch(()=>null);
   return reply(res,{ok:true});
  }
  if(!["login","register"].includes(b.op))return reply(res,{error:"invalid"},400);
  const email=typeof b.email==="string"?b.email.trim().toLowerCase():"",password=b.password;
  if(email.length>320||!/^\S+@\S+\.\S+$/.test(email)||typeof password!=="string"||!password||Buffer.byteLength(password,"utf8")>72)return reply(res,{error:"invalid"},400);
  if(b.op==="register"){
   if(typeof b.code!=="string"||!/^[a-f0-9]{48}$/i.test(b.code.trim())||password.length<12)return reply(res,{error:"invalid"},400);
   const r=await sendEdge({op:"register",email,password,code:b.code.trim()});
   if(!r.ok)return reply(res,{error:r.status===429?"rate-limit":"activation"},r.status===429?429:400);
  }
  const auth=await remote("/auth/v1/token?grant_type=password",{email,password});
  if(!auth.ok||!auth.data?.access_token)return reply(res,{error:auth.status===429?"rate-limit":"credentials"},auth.status===429?429:401);
  const token=auth.data.access_token;
  const access=await sendEdge({op:"data"},token);
  if(!access.ok){await remote("/auth/v1/logout?scope=local",{},token).catch(()=>null);return reply(res,{error:"credentials"},401);}
  // Access token only; no refresh token or secret in browser-readable storage.
  res.setHeader("Set-Cookie",cookie(token,Math.min(3600,Math.max(1,Number(auth.data.expires_in)||3600))));
  return reply(res,{snapshot:access.data.snapshot,updatedAt:access.data.updatedAt});
 }catch{return reply(res,{error:"unavailable"},503)}
};

