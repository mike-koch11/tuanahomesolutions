// Server-only proxy for the public investor inquiry form. Credentials never reach browser code.
const CRM_URL = "https://tuana-investor-crm.mikimayk.chatgpt.site/api/intake";
const ORIGINS = new Set(["https://www.tuanahomesolutions.com","https://tuanahomesolutions.com","https://tuanahomesolutions-i81a.vercel.app"]);
const FIELDS = new Set(["inquiry_type","website_language","subject","full_name","email","phone","preferred_language","strategy","stage","all_in_budget","property","preferred_areas","availability","notes","available_cash","target_purchase_price","purchase_method","finance_details","additional_reserve","residence","purchase_timing","ownership","experience_and_units","risk_tolerance","desired_return","holding_period","property_requirements","renovation_scope_1","renovation_scope_2","renovation_scope_3","sale_types_1","sale_types_2","sale_types_3","sale_types_4","services_1","services_2","services_3","services_4","services_5","services_6","contact_permission"]);
const reply = (res,status,data) => { res.setHeader("Cache-Control","no-store"); return res.status(status).json(data); };
function validate(body) {
  if (!body||typeof body!=="object"||Array.isArray(body)) return null;
  const clean = {};
  for(const [key,value] of Object.entries(body)){
    if(!FIELDS.has(key)||typeof value!=="string"||value.length>2000)return null;
    if(value.trim())clean[key]=value.trim();
  }
  if(JSON.stringify(clean).length>16000||clean.inquiry_type!=="Investor Inquiry"||!["EN","TR","ES"].includes(clean.website_language)||clean.contact_permission!=="Yes"||!clean.full_name||clean.full_name.length>120||!clean.email||clean.email.length>254||!/^\S+@[^\s@]+\.[^\s@]+$/.test(clean.email))return null;
  return clean;
}
async function relay(data) {
  const token=process.env.TUANA_CRM_SITE_TOKEN, key=process.env.TUANA_CRM_INTAKE_KEY;
  if(!token||!key)return false;
  try{
    const response=await fetch(CRM_URL,{method:"POST",headers:{"Content-Type":"application/json","OAI-Sites-Authorization":"Bearer "+token,"x-tuana-intake-key":key},body:JSON.stringify(data),signal:AbortSignal.timeout(5500),redirect:"error"});
    if(!response.ok)return false;
    const result=await response.json();
    return result?.ok===true;
  }catch{return false;}
}
module.exports=async function handler(req,res){
  // Public health response contains no credentials, PII or CRM details.
  if(req.method==="GET"){const ok=await relay({check:"health"});return reply(res,ok?200:503,{ok});}
  if(req.method!=="POST"){res.setHeader("Allow","GET, POST");return reply(res,405,{ok:false});}
  if(!ORIGINS.has(req.headers.origin)||req.headers["sec-fetch-site"]==="cross-site")return reply(res,403,{ok:false});
  if(!String(req.headers["content-type"]||"").startsWith("application/json"))return reply(res,415,{ok:false});
  let body=req.body;
  if(typeof body==="string"){try{body=JSON.parse(body);}catch{return reply(res,400,{ok:false});}}
  const clean=validate(body);
  if(!clean)return reply(res,400,{ok:false});
  if(await relay(clean))return reply(res,200,{ok:true});
  // The separate, already-confirmed Formspree delivery is not rolled back.
  console.error("Tuana investor intake relay unavailable");
  return reply(res,503,{ok:false});
};
