const N=(v,d=0)=>{let x=parseFloat(v);return isNaN(x)?d:x};
const F=(x,d=2)=>Number(x).toFixed(d);
const R=(zh,en,x={})=>Object.assign({ok:true,zh:zh,en:en},x);
const E=(zh,en)=>({ok:false,zh:[zh],en:[en]});
function compute(i){i=i||{};let w=N(i.weight),months=N(i.months);
 if(w<=0||i.months==null||i.months==='')return E('请输入月龄与体重','Enter age and weight');
 let perKg=months<1?150:months<6?150:months<12?120:100;
 let daily=Math.min(1000,w*perKg);let feeds=Math.max(1,Math.round(N(i.feeds,6)));
 return R(['每日奶量约：'+F(daily,0)+' ml','每顿约：'+F(daily/feeds,0)+' ml（'+feeds+' 顿）','说明：估算参考，以儿科医生建议和宝宝实际需求为准'],
 ['Daily milk about: '+F(daily,0)+' ml','Per feed about: '+F(daily/feeds,0)+' ml ('+feeds+' feeds)','Note: estimate only; follow pediatrician advice and baby cues.'],{daily,perFeed:daily/feeds})}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
