function compute(input){input=input||{};let p=Number(input.probability);if(p>1)p=p/100;
 let pulls=Math.max(0,Math.floor(Number(input.pulls)||0)),pity=Math.max(0,Math.floor(Number(input.pity)||0)),cur=Math.max(0,Math.floor(Number(input.currentPity)||0));
 if(!(p>0&&p<=1)||!pulls)return{ok:false,error:'empty',probability:0,pulls:0,atLeastOne:0,message:'请输入概率与抽数 / Enter probability and pulls'};
 let atLeastOne=pity&&cur+pulls>=pity?1:1-Math.pow(1-p,pulls);
 // seeded simulation (mulberry32) for reproducibility
 let seed=(Number(input.seed)||42)>>>0;let rnd=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 let hits=0,since=cur,firstHit=-1,pityHits=0;
 for(let i=1;i<=pulls;i++){since++;let hit=rnd()<p;if(pity&&since>=pity){hit=true;pityHits++}if(hit){hits++;if(firstHit<0)firstHit=i;since=0}}
 return{ok:true,probability:p,pulls,pity,expectedPulls:+(1/p).toFixed(2),atLeastOne:+atLeastOne.toFixed(6),atLeastOnePct:+(atLeastOne*100).toFixed(2),expectedHits:+(pulls*p).toFixed(2),simulatedHits:hits,firstHit,pityHits}}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
