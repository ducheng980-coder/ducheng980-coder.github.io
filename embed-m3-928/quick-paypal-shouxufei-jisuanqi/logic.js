const N=(v,d=0)=>{let x=parseFloat(v);return isNaN(x)?d:x};
const F=(x,d=2)=>Number(x).toFixed(d);
const R=(zh,en,x={})=>Object.assign({ok:true,zh:zh,en:en},x);
const E=(zh,en)=>({ok:false,zh:[zh],en:[en]});
function compute(i){i=i||{};let amt=N(i.amount);if(amt<=0)return E('请输入金额','Enter amount');
 let p=N(i.pct)/100,fx=N(i.fx)/100,fixed=N(i.fixed);
 if(i.mode==='gross'){let gross=(amt+fixed)/((1-p)*(1-fx));
  return R(['想净到手 '+F(amt)+'，应收约：'+F(gross)],['To net '+F(amt)+', charge about: '+F(gross)],{gross})}
 let net=(amt*(1-p)-fixed)*(1-fx);let fee=amt-net;
 return R(['手续费+汇损约：'+F(fee),'净到手约：'+F(net)],['Fees + FX loss about: '+F(fee),'Net received about: '+F(net)],{net})}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
