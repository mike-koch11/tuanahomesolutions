module.exports=async body=>{
 const r=await fetch('https://tuana-investor-crm.mikimayk.chatgpt.site/api/staff',{method:'POST',redirect:'error',headers:{'OAI-Sites-Authorization':'Bearer '+process.env.TUANA_CRM_SITE_TOKEN,'content-type':'application/json','x-tuana-intake-key':process.env.TUANA_CRM_INTAKE_KEY},body:JSON.stringify({...body,op:'access'}),signal:AbortSignal.timeout(18000)});
 if(!r.ok)throw Error('denied');return r.json()
}
