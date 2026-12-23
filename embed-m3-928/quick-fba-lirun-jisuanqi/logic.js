const N=(v,d=0)=>{let x=parseFloat(v);return isNaN(x)?d:x};
const F=(x,d=2)=>Number(x).toFixed(d);
const R=(zh,en,x={})=>Object.assign({ok:true,zh:zh,en:en},x);
const E=(zh,en)=>({ok:false,zh:[zh],en:[en]});
function compute(i){i=i||{};let price=N(i.price);if(price<=0)return E('请输入售价','Enter the selling price');
 let referral=price*N(i.referral)/100;let unit=N(i.cost)+N(i.freight)+N(i.fba)+referral+N(i.ads);
 let profit=price-unit;let qty=Math.max(1,Math.round(N(i.qty,1)));
 return R(['佣金/件：'+F(referral),'总成本/件：'+F(unit),'利润/件：'+F(profit),'利润率：'+F(profit/price*100,1)+'%','共 '+qty+' 件总利润：'+F(profit*qty)],
 ['Referral each: '+F(referral),'Total cost each: '+F(unit),'Profit each: '+F(profit),'Margin: '+F(profit/price*100,1)+'%','Total profit for '+qty+': '+F(profit*qty)],{profit})}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
