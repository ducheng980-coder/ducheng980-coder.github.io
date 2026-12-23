function compute(input){input=input||{};let target=Number(input.target);
 let amounts=Array.isArray(input.amounts)?input.amounts.map(Number):String(input.amounts||'').split(/[\s,，;；]+/).filter(Boolean).map(Number);
 amounts=amounts.filter(a=>isFinite(a)&&a>0);
 if(!(target>0)||!amounts.length)return{ok:false,error:'empty',combination:[],sum:0,diff:0,message:'请输入目标与发票金额 / Enter target and amounts'};
 // DP over cents, keep best (fewest invoices) per sum; cap sums at target+max
 let cap=Math.round((target+Math.max(...amounts))*100);
 let dp=new Map([[0,[]]]);
 amounts.forEach((a,idx)=>{let c=Math.round(a*100);[...dp.entries()].forEach(([s,idxs])=>{let ns=s+c;if(ns>cap)return;let cur=dp.get(ns);if(!cur||idxs.length+1<cur.length)dp.set(ns,[...idxs,idx])})});
 let tc=Math.round(target*100),best=null;
 for(let[s,idxs]of dp){if(!idxs.length)continue;let d=Math.abs(s-tc);let cand={s,d,idxs};
  if(!best||d<best.d||(d===best.d&&s<=tc&&best.s>tc)||(d===best.d&&idxs.length<best.idxs.length))best=cand}
 let sum=best.s/100;
 return{ok:true,target,combination:best.idxs.map(i=>amounts[i]),indices:best.idxs,sum:+sum.toFixed(2),diff:+(sum-target).toFixed(2),exact:best.d===0,count:best.idxs.length}}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
