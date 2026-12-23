const N=(v,d=0)=>{let x=parseFloat(v);return isNaN(x)?d:x};
const F=(x,d=2)=>Number(x).toFixed(d);
const R=(zh,en,x={})=>Object.assign({ok:true,zh:zh,en:en},x);
const E=(zh,en)=>({ok:false,zh:[zh],en:[en]});
function compute(i){i=i||{};let count=Math.min(50,Math.max(1,Math.round(N(i.count,3))));
 let enWords='lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam'.split(' ');
 let zhWords='春风 夏雨 秋月 冬雪 山川 河流 星辰 大海 晨光 晚霞 田野 城市 梦想 远方 时光 故事'.split(' ');
 let words=i.lang2==='zh'?zhWords:enWords;let seed=42;let rnd=()=>{seed=(seed*1103515245+12345)%2147483648;return seed/2147483648};
 let pick=()=>words[Math.floor(rnd()*words.length)];
 let sentence=()=>{let w=Array.from({length:8+Math.floor(rnd()*6)},pick);let s=i.lang2==='zh'?w.join('')+'。':w.join(' ')+'.';return i.lang2==='zh'?s:s[0].toUpperCase()+s.slice(1)};
 let out=[];if(i.mode==='word')out=[Array.from({length:count},pick).join(i.lang2==='zh'?' ':' ')];
 else if(i.mode==='sentence')out=Array.from({length:count},sentence);
 else out=Array.from({length:count},()=>Array.from({length:4},sentence).join(i.lang2==='zh'?'':' '));
 return R(out,out,{text:out.join('\n\n')})}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
