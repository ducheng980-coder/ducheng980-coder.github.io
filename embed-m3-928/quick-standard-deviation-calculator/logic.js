const N=(v,d=0)=>{let x=parseFloat(v);return isNaN(x)?d:x};
const F=(x,d=2)=>Number(x).toFixed(d);
const R=(zh,en,x={})=>Object.assign({ok:true,zh:zh,en:en},x);
const E=(zh,en)=>({ok:false,zh:[zh],en:[en]});
function compute(i){i=i||{};let nums=String(i.text||'').split(/[\s,，;；]+/).map(parseFloat).filter(x=>!isNaN(x));
 if(!nums.length)return E('请输入至少一个数字','Enter at least one number');
 let n=nums.length,mean=nums.reduce((a,b)=>a+b,0)/n;
 let varP=nums.reduce((a,b)=>a+(b-mean)**2,0)/n;let varS=n>1?nums.reduce((a,b)=>a+(b-mean)**2,0)/(n-1):0;
 let sorted=[...nums].sort((a,b)=>a-b);let median=n%2?sorted[(n-1)/2]:(sorted[n/2-1]+sorted[n/2])/2;
 return R(['个数：'+n,'平均值：'+F(mean,4),'中位数：'+F(median,4),'总体方差：'+F(varP,4)+'，总体标准差：'+F(Math.sqrt(varP),4),'样本方差：'+F(varS,4)+'，样本标准差：'+F(Math.sqrt(varS),4)],
 ['Count: '+n,'Mean: '+F(mean,4),'Median: '+F(median,4),'Population variance: '+F(varP,4)+', SD: '+F(Math.sqrt(varP),4),'Sample variance: '+F(varS,4)+', SD: '+F(Math.sqrt(varS),4)],{mean,sd:Math.sqrt(varP),n})}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
