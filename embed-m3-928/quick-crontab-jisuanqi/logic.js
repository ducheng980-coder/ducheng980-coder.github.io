const N=(v,d=0)=>{let x=parseFloat(v);return isNaN(x)?d:x};
const F=(x,d=2)=>Number(x).toFixed(d);
const R=(zh,en,x={})=>Object.assign({ok:true,zh:zh,en:en},x);
const E=(zh,en)=>({ok:false,zh:[zh],en:[en]});
function compute(i){i=i||{};let expr=String(i.expr||'').trim();let p=expr.split(/\s+/);
 if(p.length!==5)return E('请输入 5 段 Cron 表达式，如 30 9 * * 1-5','Enter a 5-field cron expression, e.g. 30 9 * * 1-5');
 let namesZh=['分钟','小时','日期','月份','星期'],namesEn=['Minute','Hour','Day','Month','Weekday'];
 let zh=p.map((v,k)=>namesZh[k]+'：'+(v==='*'?'每'+namesZh[k]:v));
 let en=p.map((v,k)=>namesEn[k]+': '+(v==='*'?'every':v));
 function match(field,val){if(field==='*')return true;return field.split(',').some(part=>{
   if(part.includes('/')){let[a,s]=part.split('/');let base=a==='*'?0:parseInt(a);return val>=base&&(val-base)%parseInt(s)===0}
   if(part.includes('-')){let[a,b]=part.split('-').map(Number);return val>=a&&val<=b}
   return parseInt(part)===val})}
 let next=null;let base=i.now?new Date(i.now):new Date();let t=new Date(base);t.setSeconds(0,0);t.setMinutes(t.getMinutes()+1);
 for(let k=0;k<527040;k++){if(match(p[0],t.getMinutes())&&match(p[1],t.getHours())&&match(p[2],t.getDate())&&match(p[3],t.getMonth()+1)&&match(p[4],t.getDay())){next=t;break}t.setMinutes(t.getMinutes()+1)}
 zh.push('下一次运行约：'+(next?next.toLocaleString():'一年内未找到'));en.push('Next run about: '+(next?next.toLocaleString():'none within a year'));
 return R(zh,en,{next:next?next.toISOString():null})}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
