const N=(v,d=0)=>{let x=parseFloat(v);return isNaN(x)?d:x};
const F=(x,d=2)=>Number(x).toFixed(d);
const R=(zh,en,x={})=>Object.assign({ok:true,zh:zh,en:en},x);
const E=(zh,en)=>({ok:false,zh:[zh],en:[en]});
function compute(i){i=i||{};let qty=N(i.qty),m=N(i.months);if(qty<=0)return E('请输入件数','Enter quantity');
 let a=qty*(N(i.aIn)+N(i.aStore)*m+N(i.aShip));let b=qty*(N(i.bIn)+N(i.bStore)*m+N(i.bShip));
 let cheaper=a<b?'A':b<a?'B':'same';
 return R(['A 总成本：'+F(a)+'（每件 '+F(a/qty)+'）','B 总成本：'+F(b)+'（每件 '+F(b/qty)+'）','更便宜：'+(cheaper==='same'?'两者相同':cheaper+'，省 '+F(Math.abs(a-b)))],
 ['A total: '+F(a)+' (each '+F(a/qty)+')','B total: '+F(b)+' (each '+F(b/qty)+')','Cheaper: '+(cheaper==='same'?'tie':cheaper+', saves '+F(Math.abs(a-b)))],{a,b,cheaper})}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
