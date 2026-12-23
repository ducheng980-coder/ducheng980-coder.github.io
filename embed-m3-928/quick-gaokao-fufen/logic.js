(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}
function r2(n){return Math.round(n*100)/100;}
function r4(n){return Math.round(n*10000)/10000;}
function err(m){return {ok:false,error:m,lines:[{zh:'输入无效，请检查后重试。',en:'Invalid input, please check and retry.'}]};}
function L(lines,zh,en){lines.push({zh:String(zh),en:String(en)});}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

function compute(input){input=input||{};var raw=num(input.raw),rh=num(input.rawHigh),rl=num(input.rawLow),ah=num(input.assignHigh),al=num(input.assignLow);
 if(![raw,rh,rl,ah,al].every(isFinite)||rh<=rl||ah<al||raw<rl||raw>rh)return err('invalid');
 var assigned=al+(raw-rl)/(rh-rl)*(ah-al);
 var lines=[];
 L(lines,'原始分 '+raw+' 位于区间 '+rl+'–'+rh+'，赋分区间 '+al+'–'+ah,
   'Raw '+raw+' in band '+rl+'–'+rh+', assigned band '+al+'–'+ah);
 L(lines,'线性转换赋分约 '+r2(assigned)+' 分（取整 '+Math.round(assigned)+' 分）',
   'Converted score about '+r2(assigned)+' (rounded '+Math.round(assigned)+')');
 return {ok:true,assigned:r2(assigned),rounded:Math.round(assigned),lines:lines};}

var api={compute:compute,esc:esc};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
