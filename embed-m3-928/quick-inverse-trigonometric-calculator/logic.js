const N=(v,d=0)=>{let x=parseFloat(v);return isNaN(x)?d:x};
const F=(x,d=2)=>Number(x).toFixed(d);
const R=(zh,en,x={})=>Object.assign({ok:true,zh:zh,en:en},x);
const E=(zh,en)=>({ok:false,zh:[zh],en:[en]});
function compute(i){i=i||{};if(i.x==null||i.x===''||isNaN(parseFloat(i.x)))return E('请输入数值','Enter a number');
 let x=parseFloat(i.x),deg=r=>F(r*180/Math.PI,4)+'°';
 let rows=[['asin',Math.abs(x)<=1?Math.asin(x):NaN],['acos',Math.abs(x)<=1?Math.acos(x):NaN],['atan',Math.atan(x)],['acot',Math.PI/2-Math.atan(x)],['asec',Math.abs(x)>=1?Math.acos(1/x):NaN],['acsc',Math.abs(x)>=1?Math.asin(1/x):NaN]];
 let zh=rows.map(r=>r[0]+'('+x+') = '+(isNaN(r[1])?'无定义':F(r[1],6)+' rad（'+deg(r[1])+'）'));
 let en=rows.map(r=>r[0]+'('+x+') = '+(isNaN(r[1])?'undefined':F(r[1],6)+' rad ('+deg(r[1])+')'));
 return R(zh,en,{asin:rows[0][1],atan:rows[2][1]})}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
