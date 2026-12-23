const N=(v,d=0)=>{let x=parseFloat(v);return isNaN(x)?d:x};
const F=(x,d=2)=>Number(x).toFixed(d);
const R=(zh,en,x={})=>Object.assign({ok:true,zh:zh,en:en},x);
const E=(zh,en)=>({ok:false,zh:[zh],en:[en]});
function compute(i){i=i||{};let fixed=N(i.cost)+N(i.ship);if(fixed<=0)return E('请输入产品成本与运费','Enter product cost and shipping');
 let variable=(N(i.feePct)+N(i.adsPct))/100;
 if(variable>=1)return E('费率+广告占比不能超过 100%','Fees + ads must be under 100%');
 let breakeven=fixed/(1-variable);
 let denom=1-variable-N(i.margin)/100;let target=denom>0?fixed/denom:null;
 return R(['保本售价：'+F(breakeven),target?'目标利润率售价：'+F(target):'目标利润率过高，无法达成'],
 ['Break-even price: '+F(breakeven),target?'Target-margin price: '+F(target):'Target margin unreachable'],{breakeven,target})}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
