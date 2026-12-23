const N=(v,d=0)=>{let x=parseFloat(v);return isNaN(x)?d:x};
const F=(x,d=2)=>Number(x).toFixed(d);
const R=(zh,en,x={})=>Object.assign({ok:true,zh:zh,en:en},x);
const E=(zh,en)=>({ok:false,zh:[zh],en:[en]});
function compute(i){i=i||{};let dpi=N(i.dpi),sens=N(i.sens),yaw=N(i.yaw);
 if(dpi<=0||sens<=0||yaw<=0)return E('请输入 DPI、灵敏度与 yaw','Enter DPI, sensitivity and yaw');
 let counts=360/(sens*yaw);let inches=counts/dpi;let cm=inches*2.54;
 return R(['cm/360：'+F(cm,2)+' cm','英寸/360：'+F(inches,2)+' in','鼠标垫建议宽度至少：'+F(cm*1.2,0)+' cm'],
 ['cm/360: '+F(cm,2)+' cm','in/360: '+F(inches,2)+' in','Suggested pad width at least: '+F(cm*1.2,0)+' cm'],{cm})}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
