(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}function r2(n){return Math.round(n*100)/100;}function err(m){return{ok:false,error:m};}

function depth(v){if(!v||typeof v!=='object')return 0;var d=0;for(var k in v)d=Math.max(d,depth(v[k]));return d+1;}
function countKeys(v){if(!v||typeof v!=='object')return 0;var n=Array.isArray(v)?0:Object.keys(v).length;for(var k in v)n+=countKeys(v[k]);return n;}
function compute(input){input=input||{};var text=String(input.text==null?'':input.text);if(!text.trim())return err('empty');
 var mode=input.mode||'format';
 if(mode==='escape')return{ok:true,output:JSON.stringify(text),display:[['转义结果','Escaped',JSON.stringify(text)]]};
 if(mode==='unescape'){try{var u=JSON.parse(text);if(typeof u!=='string')return err('not_a_string');
   return{ok:true,output:u,display:[['反转义结果','Unescaped',u]]};}catch(e){return err('invalid: '+e.message);}}
 var v;try{v=JSON.parse(text);}catch(e){return{ok:false,error:String(e.message),valid:false,display:[['校验','Validation','无效/Invalid: '+e.message]]};}
 var ind=Math.min(8,Math.max(0,num(input.indent)||2));
 var out=mode==='minify'?JSON.stringify(v):JSON.stringify(v,null,ind);
 return{ok:true,valid:true,output:out,depth:depth(v),keys:countKeys(v),type:Array.isArray(v)?'array':typeof v,
  display:[['结果','Result',out],['类型','Type',Array.isArray(v)?'数组/array':typeof v],['嵌套深度','Depth',depth(v)],['键总数','Total keys',countKeys(v)]]};}

var api={compute:compute};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
