const N=(v,d=0)=>{let x=parseFloat(v);return isNaN(x)?d:x};
const F=(x,d=2)=>Number(x).toFixed(d);
const R=(zh,en,x={})=>Object.assign({ok:true,zh:zh,en:en},x);
const E=(zh,en)=>({ok:false,zh:[zh],en:[en]});
function compute(i){i=i||{};let title=String(i.title||''),desc=String(i.desc||'');
 if(!title&&!desc)return E('请输入标题或描述','Enter title or description');
 let tLen=[...title].length,dLen=[...desc].length;
 let tOk=tLen>=10&&tLen<=60,dOk=dLen>=50&&dLen<=160;
 return R(['标题：'+tLen+' 字（建议 10-60）'+(tOk?' ✓':' ⚠'),'描述：'+dLen+' 字（建议 50-160）'+(dOk?' ✓':' ⚠'),'SERP 预览：',title,desc],
 ['Title: '+tLen+' chars (suggested 10-60)'+(tOk?' OK':' warning'),'Description: '+dLen+' chars (suggested 50-160)'+(dOk?' OK':' warning'),'SERP preview:',title,desc],{tLen,dLen})}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
