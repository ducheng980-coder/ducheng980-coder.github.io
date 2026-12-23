const N=(v,d=0)=>{let x=parseFloat(v);return isNaN(x)?d:x};
const F=(x,d=2)=>Number(x).toFixed(d);
const R=(zh,en,x={})=>Object.assign({ok:true,zh:zh,en:en},x);
const E=(zh,en)=>({ok:false,zh:[zh],en:[en]});
function compute(i){i=i||{};let fa=N(i.father),mo=N(i.mother);if(fa<100||mo<100)return E('请输入父母身高（cm）','Enter both parents heights in cm');
 let mid=i.sex==='girl'?(fa+mo-13)/2:(fa+mo+13)/2;let lo=mid-6,hi=mid+6;
 return R(['预测中值：'+F(mid,1)+' cm','参考区间：'+F(lo,1)+' – '+F(hi,1)+' cm','说明：遗传约占七成，营养睡眠运动同样重要，仅供参考'],
 ['Predicted midpoint: '+F(mid,1)+' cm','Reference range: '+F(lo,1)+' – '+F(hi,1)+' cm','Note: genetics is only part; nutrition, sleep and exercise matter. Reference only.'],{mid,lo,hi})}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
