const N=(v,d=0)=>{let x=parseFloat(v);return isNaN(x)?d:x};
const F=(x,d=2)=>Number(x).toFixed(d);
const R=(zh,en,x={})=>Object.assign({ok:true,zh:zh,en:en},x);
const E=(zh,en)=>({ok:false,zh:[zh],en:[en]});
function compute(i){i=i||{};let vc=N(i.vc),d=N(i.d);if(vc<=0||d<=0)return E('请输入切削速度与刀具直径','Enter cutting speed and tool diameter');
 let rpm=vc*1000/(Math.PI*d);let feed=rpm*N(i.fz)*Math.max(1,N(i.teeth,1));
 return R(['主轴转速：'+F(rpm,0)+' rpm','进给速度：'+F(feed,0)+' mm/min','说明：估算值，上机前按刀具/材料手册复核'],
 ['Spindle speed: '+F(rpm,0)+' rpm','Feed rate: '+F(feed,0)+' mm/min','Note: estimate; verify with tooling handbook before machining.'],{rpm,feed})}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
