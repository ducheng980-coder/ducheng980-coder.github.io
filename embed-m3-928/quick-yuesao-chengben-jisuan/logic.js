const N=(v,d=0)=>{let x=parseFloat(v);return isNaN(x)?d:x};
const F=(x,d=2)=>Number(x).toFixed(d);
const R=(zh,en,x={})=>Object.assign({ok:true,zh:zh,en:en},x);
const E=(zh,en)=>({ok:false,zh:[zh],en:[en]});
function compute(i){i=i||{};let days=N(i.days),daily=N(i.daily);if(days<=0||daily<=0)return E('请输入天数与日薪','Enter days and daily rate');
 let total=days*daily+N(i.agency)+N(i.food);let self=days*N(i.selfDaily);
 return R(['请月嫂总价：'+F(total,0)+' 元','自己带隐性成本约：'+F(self,0)+' 元','差额：'+F(total-self,0)+' 元'],
 ['Hiring total: '+F(total,0)+' CNY','DIY hidden cost about: '+F(self,0)+' CNY','Difference: '+F(total-self,0)+' CNY'],{total,self})}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
