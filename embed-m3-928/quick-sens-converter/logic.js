const N=(v,d=0)=>{let x=parseFloat(v);return isNaN(x)?d:x};
const F=(x,d=2)=>Number(x).toFixed(d);
const R=(zh,en,x={})=>Object.assign({ok:true,zh:zh,en:en},x);
const E=(zh,en)=>({ok:false,zh:[zh],en:[en]});
function compute(i){i=i||{};let sens=N(i.sens);if(sens<=0)return E('请输入灵敏度','Enter sensitivity');
 let yaw={cs2:0.022,valorant:0.07,apex:0.022};if(!yaw[i.from]||!yaw[i.to])return E('请选择游戏','Select games');
 let out=sens*yaw[i.from]/yaw[i.to];
 return R([i.from+' 灵敏度 '+sens+' → '+i.to+' 灵敏度 '+F(out,4),'说明：按 yaw 值换算，转身距离保持一致'],
 [i.from+' sens '+sens+' → '+i.to+' sens '+F(out,4),'Note: converted by yaw so turn distance stays the same.'],{out})}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
