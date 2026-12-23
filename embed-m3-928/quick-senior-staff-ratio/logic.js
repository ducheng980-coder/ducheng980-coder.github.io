const N=(v,d=0)=>{let x=parseFloat(v);return isNaN(x)?d:x};
const F=(x,d=2)=>Number(x).toFixed(d);
const R=(zh,en,x={})=>Object.assign({ok:true,zh:zh,en:en},x);
const E=(zh,en)=>({ok:false,zh:[zh],en:[en]});
function compute(i){i=i||{};let s=N(i.self),m=N(i.semi),u=N(i.full);
 if(s+m+u<=0)return E('请输入入住人数','Enter resident counts');
 let need=(n,r)=>n>0?Math.ceil(n/Math.max(1,N(r,1))):0;
 let a=need(s,i.rSelf),b=need(m,i.rSemi),c=need(u,i.rFull);let total=a+b+c;
 return R(['自理需护理员：'+a,'半失能需护理员：'+b,'失能需护理员：'+c,'合计护理员：'+total,'说明：估算，须按当地民政标准与排班复核'],
 ['Independent carers: '+a,'Semi-dependent carers: '+b,'Fully-dependent carers: '+c,'Total carers: '+total,'Note: estimate; verify per local standards and shifts.'],{total})}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
