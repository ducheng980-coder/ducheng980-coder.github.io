const N=(v,d=0)=>{let x=parseFloat(v);return isNaN(x)?d:x};
const F=(x,d=2)=>Number(x).toFixed(d);
const R=(zh,en,x={})=>Object.assign({ok:true,zh:zh,en:en},x);
const E=(zh,en)=>({ok:false,zh:[zh],en:[en]});
function compute(i){i=i||{};let w=N(i.weight);if(w<=0)return E('请输入宠物体重','Enter pet weight');
 let total=w*1000*N(i.pct,2.5)/100;
 let parts=[['肌肉肉',0.7,'Muscle meat'],['生骨',0.1,'Raw bone'],['肝脏',0.05,'Liver'],['其他内脏',0.05,'Other organs'],['蔬果',0.1,'Veg/fruit']];
 return R(['每日总量约：'+F(total,0)+' g',...parts.map(p=>p[0]+' '+Math.round(p[1]*100)+'%：'+F(total*p[1],0)+' g'),'说明：参考配比，请咨询兽医'],
 ['Daily total about: '+F(total,0)+' g',...parts.map(p=>p[2]+' '+Math.round(p[1]*100)+'%: '+F(total*p[1],0)+' g'),'Note: reference ratios; consult a vet.'],{total})}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
