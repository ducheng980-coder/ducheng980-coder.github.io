const N=(v,d=0)=>{let x=parseFloat(v);return isNaN(x)?d:x};
const F=(x,d=2)=>Number(x).toFixed(d);
const R=(zh,en,x={})=>Object.assign({ok:true,zh:zh,en:en},x);
const E=(zh,en)=>({ok:false,zh:[zh],en:[en]});
function compute(i){i=i||{};let title=String(i.title||'');if(!title.trim())return E('请输入 Meta Title','Enter a meta title');
 let chars=[...title].length;let px=0;for(let ch of title){px+=/[\u4e00-\u9fff\u3000-\u30ff]/.test(ch)?16:/[A-Z]/.test(ch)?10:/[a-z0-9]/.test(ch)?8:5}
 let ok=px<=580;
 return R(['字符数：'+chars,'估算像素宽：'+px+'px（SERP 上限约 580px）'+(ok?' ✓ 不截断':' ⚠ 可能被截断'),'SERP 预览：',title],
 ['Characters: '+chars,'Estimated width: '+px+'px (SERP limit about 580px)'+(ok?' OK, no truncation':' may be truncated'),'SERP preview:',title],{chars,px})}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
