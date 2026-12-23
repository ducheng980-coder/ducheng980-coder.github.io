const N=(v,d=0)=>{let x=parseFloat(v);return isNaN(x)?d:x};
const F=(x,d=2)=>Number(x).toFixed(d);
const R=(zh,en,x={})=>Object.assign({ok:true,zh:zh,en:en},x);
const E=(zh,en)=>({ok:false,zh:[zh],en:[en]});
function compute(i){i=i||{};let w=N(i.w),h=N(i.h);if(w<=0||h<=0)return E('请输入宽和高','Enter width and height');
 let g=(a,b)=>b?g(b,a%b):a;let d=g(Math.round(w),Math.round(h));let ratio=w/h;let nw=N(i.newW);
 let presets=[[16,9],[4,3],[1,1],[9,16],[21,9],[3,2]].map(p=>p[0]+':'+p[1]+' → '+Math.round(w)+'×'+Math.round(w*p[1]/p[0]));
 return R(['比例：'+(w/d)+':'+(h/d)+'（'+F(ratio,3)+'）',nw>0?'新宽 '+nw+' 对应高：'+F(nw/ratio,1):'','常用预设（按当前宽）：'+presets.join('；')],
 ['Ratio: '+(w/d)+':'+(h/d)+' ('+F(ratio,3)+')',nw>0?'Height for width '+nw+': '+F(nw/ratio,1):'','Presets at current width: '+presets.join('; ')],{ratio})}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
