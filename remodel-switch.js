(async()=>{
 try{
 const r=await fetch('/api/staff',{method:'POST',headers:{'Content-Type':'application/json'},body:'{"action":"status"}'});
 if(!r.ok||(await r.json()).admin!==true)return;
 const a=document.createElement('a');a.href='/remodel-crm';a.textContent='Tadilat CRM ↗';a.style.cssText='position:fixed;top:14px;right:114px;z-index:10;font:600 13px Arial;background:#153c33;color:white;padding:10px 14px;border-radius:8px;text-decoration:none';document.body.append(a)
}catch{} })().catch(()=>{})
