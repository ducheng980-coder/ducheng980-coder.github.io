const N=(v,d=0)=>{let x=parseFloat(v);return isNaN(x)?d:x};
const F=(x,d=2)=>Number(x).toFixed(d);
const R=(zh,en,x={})=>Object.assign({ok:true,zh:zh,en:en},x);
const E=(zh,en)=>({ok:false,zh:[zh],en:[en]});
function compute(i){i=i||{};let base=N(i.base);if(base<=0)return E('请输入基准载流量','Enter base ampacity');
 let amps=base*N(i.temp,1)*N(i.install,1)*N(i.group,1);let v=N(i.volt,380),pf=N(i.pf,0.85);
 let kw=(i.phase==='1'?v*amps*pf:Math.sqrt(3)*v*amps*pf)/1000;
 return R(['修正后载流量：'+F(amps,1)+' A','可带功率约：'+F(kw,1)+' kW','说明：估算，选型须按规范与厂家手册复核'],
 ['Corrected ampacity: '+F(amps,1)+' A','Load capacity about: '+F(kw,1)+' kW','Note: estimate; verify sizing per code and manufacturer data.'],{amps,kw})}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
