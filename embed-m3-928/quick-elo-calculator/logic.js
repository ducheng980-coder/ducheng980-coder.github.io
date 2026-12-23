const N=(v,d=0)=>{let x=parseFloat(v);return isNaN(x)?d:x};
const F=(x,d=2)=>Number(x).toFixed(d);
const R=(zh,en,x={})=>Object.assign({ok:true,zh:zh,en:en},x);
const E=(zh,en)=>({ok:false,zh:[zh],en:[en]});
function compute(i){i=i||{};if(i.ra==null||i.rb==null||i.ra===''||i.rb==='')return E('请输入双方积分','Enter both ratings');
 let ra=N(i.ra),rb=N(i.rb),k=N(i.k,32),score=parseFloat(i.result);
 let expected=1/(1+Math.pow(10,(rb-ra)/400));let change=k*(score-expected);
 return R(['预期胜率：'+F(expected*100,1)+'%','积分变化：'+(change>=0?'+':'')+F(change,1),'新积分：'+F(ra+change,1)],
 ['Expected score: '+F(expected*100,1)+'%','Rating change: '+(change>=0?'+':'')+F(change,1),'New rating: '+F(ra+change,1)],{expected,change,newRating:ra+change})}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
