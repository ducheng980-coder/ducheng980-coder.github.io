const N=(v,d=0)=>{let x=parseFloat(v);return isNaN(x)?d:x};
const F=(x,d=2)=>Number(x).toFixed(d);
const R=(zh,en,x={})=>Object.assign({ok:true,zh:zh,en:en},x);
const E=(zh,en)=>({ok:false,zh:[zh],en:[en]});
function compute(i){i=i||{};let base=N(i.base);if(base<=0)return E('请输入基础攻击','Enter base ATK');
 let nonCrit=base*N(i.skill)/100*(1+N(i.bonus)/100)*N(i.defFactor,1);
 let crit=nonCrit*(1+N(i.critDmg)/100);let cr=Math.min(100,N(i.critRate))/100;
 let expected=nonCrit*(1-cr)+crit*cr;
 return R(['未暴击伤害：'+F(nonCrit,0),'暴击伤害：'+F(crit,0),'期望伤害：'+F(expected,0)],
 ['Non-crit damage: '+F(nonCrit,0),'Crit damage: '+F(crit,0),'Expected damage: '+F(expected,0)],{nonCrit,crit,expected})}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
