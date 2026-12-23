const N=(v,d=0)=>{let x=parseFloat(v);return isNaN(x)?d:x};
const F=(x,d=2)=>Number(x).toFixed(d);
const R=(zh,en,x={})=>Object.assign({ok:true,zh:zh,en:en},x);
const E=(zh,en)=>({ok:false,zh:[zh],en:[en]});
function compute(i){i=i||{};let name=String(i.name||'').trim();if(!name&&!i.strokes)return E('请先手写签名或输入姓名','Draw a signature or type a name first');
 let size=Math.min(160,Math.max(24,N(i.size,72)));let styles=['"Segoe Script","Brush Script MT",cursive','"KaiTi","STKaiti",serif','"FangSong",serif'];
 return R(['姓名：'+name,'字号：'+size+'px','样式数：3（手写体/楷体/仿宋）','导出：透明背景 PNG（点下方按钮）'],
 ['Name: '+name,'Size: '+size+'px','Styles: 3 (script / Kai / FangSong)','Export: transparent PNG (button below)'],{name,size,styles:3})}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
