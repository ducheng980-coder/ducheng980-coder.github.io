const N=(v,d=0)=>{let x=parseFloat(v);return isNaN(x)?d:x};
const F=(x,d=2)=>Number(x).toFixed(d);
const R=(zh,en,x={})=>Object.assign({ok:true,zh:zh,en:en},x);
const E=(zh,en)=>({ok:false,zh:[zh],en:[en]});
function compute(i){i=i||{};let text=String(i.text||'');if(!text.trim())return E('请输入文章文本','Enter article text');
 let stop=new Set('the a an and or of to in is are for on with as by at from this that it be 的 了 和 是 在 我 有 他 这 中 大 来 上 个 国 到 说 们 为 子'.split(' '));
 let tokens=text.toLowerCase().match(/[a-z0-9]+|[\u4e00-\u9fff]{2,4}/g)||[];
 let freq={};tokens.forEach(t=>{if(!stop.has(t))freq[t]=(freq[t]||0)+1});
 let total=Object.values(freq).reduce((a,b)=>a+b,0);
 let top=Object.entries(freq).sort((a,b)=>b[1]-a[1]).slice(0,10);
 let kw=String(i.keyword||'').trim();let kwCount=kw?text.split(kw).length-1:0;
 let zh=['总词数（过滤停用词后）：'+total,'高频词：'+top.map(e=>e[0]+'×'+e[1]+'（'+F(e[1]/total*100,1)+'%）').join('，')];
 let en=['Total words (after stop words): '+total,'Top words: '+top.map(e=>e[0]+' x'+e[1]+' ('+F(e[1]/total*100,1)+'%)').join(', ')];
 if(kw){zh.push('关键词「'+kw+'」出现 '+kwCount+' 次');en.push('Keyword "'+kw+'" appears '+kwCount+' times')}
 return R(zh,en,{total,top,kwCount})}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
