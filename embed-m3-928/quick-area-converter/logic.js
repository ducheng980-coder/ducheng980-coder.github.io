(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}
function r2(n){return Math.round(n*100)/100;}
function r4(n){return Math.round(n*10000)/10000;}
function err(m){return {ok:false,error:m,lines:[{zh:'输入无效，请检查后重试。',en:'Invalid input, please check and retry.'}]};}
function L(lines,zh,en){lines.push({zh:String(zh),en:String(en)});}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

var TO_M2={m2:1,ha:10000,mu:2000/3,km2:1000000,acre:4046.8564224,ft2:0.09290304};
function compute(input){input=input||{};var v=num(input.value);
 if(!(v>=0)||!TO_M2[input.from])return err('invalid');
 var m2=v*TO_M2[input.from];
 var out={m2:m2,ha:m2/10000,mu:m2/(2000/3),km2:m2/1000000,acre:m2/4046.8564224,ft2:m2/0.09290304};
 var lines=[];
 L(lines,'平方米：'+r4(out.m2)+' ㎡','Square metres: '+r4(out.m2)+' m²');
 L(lines,'公顷：'+r4(out.ha)+'，亩：'+r4(out.mu)+'，平方公里：'+r4(out.km2),
   'Hectares: '+r4(out.ha)+', mu: '+r4(out.mu)+', km²: '+r4(out.km2));
 L(lines,'英亩：'+r4(out.acre)+'，平方英尺：'+r4(out.ft2),'Acres: '+r4(out.acre)+', ft²: '+r4(out.ft2));
 return {ok:true,m2:r4(out.m2),ha:r4(out.ha),mu:r4(out.mu),acre:r4(out.acre),lines:lines};}

var api={compute:compute,esc:esc};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
