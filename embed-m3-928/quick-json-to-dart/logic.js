const N=(v,d=0)=>{let x=parseFloat(v);return isNaN(x)?d:x};
const F=(x,d=2)=>Number(x).toFixed(d);
const R=(zh,en,x={})=>Object.assign({ok:true,zh:zh,en:en},x);
const E=(zh,en)=>({ok:false,zh:[zh],en:[en]});
function compute(i){i=i||{};let obj;try{obj=JSON.parse(String(i.text||''))}catch(e){return E('JSON 解析失败：'+e.message,'Invalid JSON: '+e.message)}
 if(!obj||typeof obj!=='object'||Array.isArray(obj))return E('请输入 JSON 对象','Enter a JSON object');
 let root=String(i.root||'Root').replace(/[^A-Za-z0-9_]/g,'')||'Root';
 let dt=v=>v===null?'dynamic':Array.isArray(v)?'List<'+(v.length?dt(v[0]):'dynamic')+'>':typeof v==='object'?'Map<String, dynamic>':typeof v==='boolean'?'bool':typeof v==='number'?(Number.isInteger(v)?'int':'double'):'String';
 let keys=Object.keys(obj);let lines=['class '+root+' {'];
 keys.forEach(k=>lines.push('  final '+dt(obj[k])+' '+k+';'));
 lines.push('  '+root+'({'+keys.map(k=>'required this.'+k).join(', ')+'});');
 lines.push('  factory '+root+'.fromJson(Map<String, dynamic> json) => '+root+'('+keys.map(k=>k+': json[\''+k+'\']').join(', ')+');');
 lines.push('  Map<String, dynamic> toJson() => {'+keys.map(k=>'\''+k+'\': '+k).join(', ')+'};');lines.push('}');
 return R(lines,lines,{code:lines.join('\n')})}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
