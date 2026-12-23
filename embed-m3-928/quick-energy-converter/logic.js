(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}
function r2(n){return Math.round(n*100)/100;}
function r4(n){return Math.round(n*10000)/10000;}
function err(m){return {ok:false,error:m,lines:[{zh:'输入无效，请检查后重试。',en:'Invalid input, please check and retry.'}]};}
function L(lines,zh,en){lines.push({zh:String(zh),en:String(en)});}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

var TO_J={j:1,kj:1000,cal:4.1868,kcal:4186.8,kwh:3600000,ev:1.602176634e-19};
function compute(input){input=input||{};var v=num(input.value);
 if(!(v>=0)||!TO_J[input.from])return err('invalid');
 var j=v*TO_J[input.from];
 var out={j:j,kj:j/1000,cal:j/4.1868,kcal:j/4186.8,kwh:j/3600000,ev:j/1.602176634e-19};
 var lines=[];
 L(lines,'焦耳：'+r4(out.j)+' J，千焦：'+r4(out.kj)+' kJ','Joules: '+r4(out.j)+' J, kilojoules: '+r4(out.kj)+' kJ');
 L(lines,'卡路里：'+r4(out.cal)+' cal，千卡：'+r4(out.kcal)+' kcal','Calories: '+r4(out.cal)+' cal, kilocalories: '+r4(out.kcal)+' kcal');
 L(lines,'千瓦时：'+r4(out.kwh)+' kWh，电子伏特：'+out.ev.toExponential(4)+' eV',
   'kWh: '+r4(out.kwh)+', electronvolts: '+out.ev.toExponential(4)+' eV');
 return {ok:true,j:r4(out.j),kj:r4(out.kj),kcal:r4(out.kcal),kwh:r4(out.kwh),lines:lines};}

var api={compute:compute,esc:esc};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
