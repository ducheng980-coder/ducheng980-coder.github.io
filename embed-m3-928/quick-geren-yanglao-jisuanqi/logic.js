const N=(v,d=0)=>{let x=parseFloat(v);return isNaN(x)?d:x};
const F=(x,d=2)=>Number(x).toFixed(d);
const R=(zh,en,x={})=>Object.assign({ok:true,zh:zh,en:en},x);
const E=(zh,en)=>({ok:false,zh:[zh],en:[en]});
function compute(i){i=i||{};let yearly=Math.min(12000,N(i.yearly));if(yearly<=0)return E('请输入每年缴存金额','Enter yearly deposit');
 let years=Math.max(1,Math.round(N(i.years,1))),r=N(i.rate)/100;
 let saved=yearly*N(i.tax)/100;let fv=r>0?yearly*((Math.pow(1+r,years)-1)/r)*(1+r):yearly*years;
 let after=fv*(1-N(i.withdrawTax,3)/100);
 return R(['每年节税约：'+F(saved,0)+' 元','累计缴存：'+F(yearly*years,0)+' 元','退休时账户约：'+F(fv,0)+' 元','扣领取税后约：'+F(after,0)+' 元','说明：估算，政策与收益以实际为准'],
 ['Tax saved per year: about '+F(saved,0)+' CNY','Total deposited: '+F(yearly*years,0)+' CNY','Balance at retirement: about '+F(fv,0)+' CNY','After withdrawal tax: about '+F(after,0)+' CNY','Note: estimate only; actual policy and returns vary.'],{saved,fv})}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
