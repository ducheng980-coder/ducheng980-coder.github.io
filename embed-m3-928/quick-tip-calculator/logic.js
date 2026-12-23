const N=(v,d=0)=>{let x=parseFloat(v);return isNaN(x)?d:x};
const F=(x,d=2)=>Number(x).toFixed(d);
const R=(zh,en,x={})=>Object.assign({ok:true,zh:zh,en:en},x);
const E=(zh,en)=>({ok:false,zh:[zh],en:[en]});
function compute(i){i=i||{};let bill=N(i.bill),pct=N(i.pct),p=Math.max(1,Math.round(N(i.people,1)));if(bill<=0)return E('请输入账单金额','Enter the bill amount');
 let tip=bill*pct/100,total=bill+tip;
 return R(['小费：'+F(tip),'总计：'+F(total),'每人（含小费）：'+F(total/p),'每人小费：'+F(tip/p)],
 ['Tip: '+F(tip),'Total: '+F(total),'Per person (incl. tip): '+F(total/p),'Tip per person: '+F(tip/p)],{tip,total,per:total/p})}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
