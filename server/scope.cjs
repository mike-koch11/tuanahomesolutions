const rates=require('./rates.json')
module.exports=function scope(input,locale){
 if(input==null)return null
 const {lines,budget}=input
 if(!Array.isArray(lines)||!lines.length||lines.length>700||!(budget===null||Number.isFinite(budget)&&budget>=0&&budget<=1e10))throw Error('scope')
 let cents=0
 const items=lines.map(({i,q,t,room})=>{
 if(!Number.isInteger(i)||!rates[i]||!Number.isFinite(q)||q<=0||q>1e7||![0,1,2].includes(t)||typeof room!=='string'||room.length>80)throw Error('line')
 const [name,unit,...prices]=rates[i],price=prices[t],amount=Math.round((q*price+1e-8)*100)
 cents+=amount
 const [localized,localUnit]=require("./labels.json")[["tr","en","es"].includes(locale)?locale:"en"][i];return {i,name,unit,localized,localUnit,price,room,q,t,amount:amount/100}
 })
 if(!Number.isSafeInteger(cents))throw Error('amount')
 return {lines:items,total:cents/100,budget}
}
