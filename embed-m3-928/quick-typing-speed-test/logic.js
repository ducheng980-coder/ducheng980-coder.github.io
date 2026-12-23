const N=(v,d=0)=>{let x=parseFloat(v);return isNaN(x)?d:x};
const F=(x,d=2)=>Number(x).toFixed(d);
const R=(zh,en,x={})=>Object.assign({ok:true,zh:zh,en:en},x);
const E=(zh,en)=>({ok:false,zh:[zh],en:[en]});
function compute(i){i=i||{};let sample=String(i.sample||''),typed=String(i.typed||''),sec=N(i.seconds);
 if(!sample||!typed||sec<=0)return E('请输入范文、你的输入和用时','Enter sample, your typing and seconds');
 let correct=0;for(let k=0;k<Math.min(sample.length,typed.length);k++)if(sample[k]===typed[k])correct++;
 let acc=typed.length?correct/typed.length*100:0;let words=typed.trim()?typed.trim().split(/\s+/).length:0;
 let wpm=words/(sec/60);let cpm=typed.length/(sec/60);
 return R(['速度：'+F(wpm,1)+' WPM（词/分钟）','字符速度：'+F(cpm,1)+' CPM','准确率：'+F(acc,1)+'%（对 '+correct+' / 打 '+typed.length+' 字）'],
 ['Speed: '+F(wpm,1)+' WPM','Character speed: '+F(cpm,1)+' CPM','Accuracy: '+F(acc,1)+'% ('+correct+' correct of '+typed.length+' typed)'],{wpm,acc})}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
