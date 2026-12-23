const N=(v,d=0)=>{let x=parseFloat(v);return isNaN(x)?d:x};
const F=(x,d=2)=>Number(x).toFixed(d);
const R=(zh,en,x={})=>Object.assign({ok:true,zh:zh,en:en},x);
const E=(zh,en)=>({ok:false,zh:[zh],en:[en]});
function compute(i){i=i||{};let dpi=N(i.dpi),sens=N(i.sens);if(dpi<=0||sens<=0)return E('请输入 DPI 与灵敏度','Enter DPI and sensitivity');
 let edpi=dpi*sens;
 return R(['eDPI：'+F(edpi,0),'参考：职业选手常见约 600-1200（因游戏而异）'],
 ['eDPI: '+F(edpi,0),'Reference: pros often around 600-1200 (varies by game)'],{edpi})}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
