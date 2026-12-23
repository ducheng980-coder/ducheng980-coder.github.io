const N=(v,d=0)=>{let x=parseFloat(v);return isNaN(x)?d:x};
const F=(x,d=2)=>Number(x).toFixed(d);
const R=(zh,en,x={})=>Object.assign({ok:true,zh:zh,en:en},x);
const E=(zh,en)=>({ok:false,zh:[zh],en:[en]});
function compute(i){i=i||{};let obj;try{obj=JSON.parse(String(i.text||''))}catch(e){return E('JSON 解析失败：'+e.message,'Invalid JSON: '+e.message)}
 if(!obj||typeof obj!=='object'||Array.isArray(obj))return E('请输入 JSON 对象','Enter a JSON object');
 let root=String(i.root||'Root').replace(/[^A-Za-z0-9_]/g,'')||'Root';
 let cap=s=>s.replace(/(^|_)([a-z])/g,(m,a,b)=>b.toUpperCase());
 let ct=v=>v===null?'object':Array.isArray(v)?'List<'+(v.length?ct(v[0]):'object')+'>':typeof v==='object'?'object':typeof v==='boolean'?'bool':typeof v==='number'?(Number.isInteger(v)?'long':'double'):'string';
 let lines=['public class '+root,'{'];
 Object.keys(obj).forEach(k=>{lines.push('    [JsonProperty("'+k+'")]');lines.push('    public '+ct(obj[k])+' '+cap(k)+' { get; set; }')});
 lines.push('}');
 return R(lines,lines,{code:lines.join('\n')})}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
