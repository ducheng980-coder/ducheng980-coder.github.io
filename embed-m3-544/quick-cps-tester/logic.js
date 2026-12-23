function compute(input){input=input||{};let clicks=Math.max(0,Math.floor(Number(input.clicks)||0)),dur=Number(input.durationSec);
 if(!clicks||!(dur>0))return{ok:false,error:'empty',clicks:0,cps:0,rank:'-',message:'请先点击测试 / Click to start'};
 let cps=+(clicks/dur).toFixed(2);
 let rank=cps>=10?'S 神速':cps>=8?'A 极快':cps>=6?'B 很快':cps>=4?'C 一般':'D 慢热';
 return{ok:true,clicks,durationSec:dur,cps,avgIntervalMs:Math.round(dur*1000/clicks),rank}}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
