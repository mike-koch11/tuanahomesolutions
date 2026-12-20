const bridge=require('../server/bridge.cjs');
const random=()=>require('node:crypto').randomBytes(32).toString('hex');
const rpID='www.tuanahomesolutions.com',origin='https://'+rpID;
let jwks;
module.exports=async(req,res)=>{
 res.setHeader('Cache-Control','private, no-store');
 const deny=()=>res.status(401).json({error:'denied'});
 try{
 if(req.method!=='POST'||req.headers.origin!==origin||!/^application\/json(?:;|$)/i.test(req.headers['content-type'])||JSON.stringify(req.body).length>40000)return deny();
 const {scope,method,step,response}=req.body,link=req.body.link===true;
 if(!['staff','investor'].includes(scope))return deny();
 const client=process.env.TUANA_GOOGLE_CLIENT_ID||'';
 if(step==='config')return res.json({client});
 const name='__Host-tuana-'+scope,flowName=name+'-flow';
 const cookie=n=>(req.headers.cookie||'').split(/;\s*/).find(x=>x.startsWith(n+'='))?.slice(n.length+1);
 const set=(n,v,t)=>n+'='+v+'; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age='+t;
 const token=link?cookie(name):undefined;
 if(link&&!token)return deny();
 if(step==='clear'&&link)return res.json(await bridge({scope,token,step}));
 if(method!=='passkey'&&!(method==='google'&&client))return deny();
 const w=require('@simplewebauthn/server');
 const ctx={scope,method,link,token};
 if(step==='start'){
 const flow=random();
 const options=method==='google'?{challenge:random()}:link?await w.generateRegistrationOptions({rpName:'Tuana Home Solutions',rpID,userName:scope+'-'+random().slice(0,8),authenticatorSelection:{residentKey:'required',userVerification:'required'},attestationType:'none'}):await w.generateAuthenticationOptions({rpID,userVerification:'required'});
 await bridge({...ctx,step,flow,challenge:options.challenge});
 res.setHeader('Set-Cookie',set(flowName,flow,300));return res.json(options)
 }
 const flow=cookie(flowName);
 if(step!=='verify'||!flow||!response)return deny();
 res.setHeader('Set-Cookie',set(flowName,'',0));
 const jose=method==='google'?await import('jose'):null;
 const subject=jose?jose.decodeJwt(response).sub:response.id;
 if(typeof subject!=='string'||!subject||subject.length>1500)return deny();
 const f=await bridge({...ctx,step:'take',flow,subject});
 const check={expectedOrigin:origin,expectedRPID:rpID,expectedChallenge:f.challenge,requireUserVerification:true,response};
 let value=random();
 if(jose){
 jwks??=jose.createRemoteJWKSet(new URL('https://www.googleapis.com/oauth2/v3/certs'));
 const {payload}=await jose.jwtVerify(response,jwks,{issuer:['https://accounts.google.com','accounts.google.com'],audience:client,algorithms:['RS256'],requiredClaims:['exp','iat','sub','nonce'],maxTokenAge:'5m'});
 if(payload.sub!==subject||payload.nonce!==f.challenge||!payload.email_verified)return deny()
 }else if(link){
 const v=await w.verifyRegistrationResponse(check);
 if(!v.verified)return deny();
 const {id,publicKey,counter}=v.registrationInfo.credential;
 if(id!==subject)return deny();
 value=JSON.stringify({id,publicKey:Buffer.from(publicKey).toString('base64url'),counter,revision:random()})
 }else{
 const k=JSON.parse(f.value);
 if(k.id!==subject)return deny();
 const v=await w.verifyAuthenticationResponse({...check,credential:{...k,publicKey:new Uint8Array(Buffer.from(k.publicKey,'base64url'))}});
 if(!v.verified)return deny();
 value=JSON.stringify({...k,counter:v.authenticationInfo.newCounter,revision:random()})
 }
 const r=await bridge({...ctx,step:'finish',subject,previous:f.value,principal:f.principal,value});
 if(!link){
 if(!/^(p_)?[0-9a-f]{64}$/.test(r.token))return deny();
 res.setHeader('Set-Cookie',[set(flowName,'',0),set(name,r.token,3600)])
 }
 return res.json({ok:true})
 }catch{return deny()}
}
