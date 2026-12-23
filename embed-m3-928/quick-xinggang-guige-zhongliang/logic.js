(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}
function r2(n){return Math.round(n*100)/100;}
function r4(n){return Math.round(n*10000)/10000;}
function err(m){return {ok:false,error:m,lines:[{zh:'输入无效，请检查后重试。',en:'Invalid input, please check and retry.'}]};}
function L(lines,zh,en){lines.push({zh:String(zh),en:String(en)});}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

function compute(input){input=input||{};var a=num(input.a),b=num(input.b)||0,c=num(input.c)||0,d=num(input.d)||0,len=num(input.length)||1;
 if(!(a>0&&len>0))return err('invalid');
 var area;
 if(input.type==='angle'){if(!(b>0&&b<a))return err('invalid');area=b*(2*a-b);}
 else if(input.type==='channel'||input.type==='ibeam'){
   if(!(b>0&&c>0&&d>0&&a>2*d))return err('invalid');
   area=input.type==='channel'?(a*c+2*b*d-2*c*d):(a*c+2*b*d-2*c*d);
 }else{area=Math.PI*a*a/4;}
 var perM=area*0.00785, lines=[];
 L(lines,'截面积约 '+r2(area)+' mm²，每米理论重量约 '+r2(perM)+' kg/m',
   'Section area about '+r2(area)+' mm², theoretical weight about '+r2(perM)+' kg/m');
 L(lines,len+' 米约 '+r2(perM*len)+' kg，每吨约 '+r2(1000/perM)+' 米',
   len+' m weighs about '+r2(perM*len)+' kg; about '+r2(1000/perM)+' m per tonne');
 return {ok:true,area:r2(area),perMeter:r2(perM),totalKg:r2(perM*len),lines:lines};}

var api={compute:compute,esc:esc};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
