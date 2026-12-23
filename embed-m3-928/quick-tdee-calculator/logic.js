(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}
function r2(n){return Math.round(n*100)/100;}
function r4(n){return Math.round(n*10000)/10000;}
function err(m){return {ok:false,error:m,lines:[{zh:'输入无效，请检查后重试。',en:'Invalid input, please check and retry.'}]};}
function L(lines,zh,en){lines.push({zh:String(zh),en:String(en)});}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

function compute(input){input=input||{};var age=num(input.age),w=num(input.weight),h=num(input.height),act=num(input.activity);
 if(!(age>0&&age<120&&w>0&&h>0&&act>=1&&act<=2.5))return err('invalid');
 var bmr=10*w+6.25*h-5*age+(input.sex==='female'?-161:5);
 var tdee=bmr*act, lines=[];
 L(lines,'基础代谢 BMR：约 '+Math.round(bmr)+' 千卡/天','BMR: about '+Math.round(bmr)+' kcal/day');
 L(lines,'每日总消耗 TDEE：约 '+Math.round(tdee)+' 千卡/天','TDEE: about '+Math.round(tdee)+' kcal/day');
 L(lines,'减脂参考（-500）：'+Math.round(tdee-500)+' 千卡/天；增肌参考（+300）：'+Math.round(tdee+300)+' 千卡/天',
   'Cut reference (-500): '+Math.round(tdee-500)+' kcal/day; bulk reference (+300): '+Math.round(tdee+300)+' kcal/day');
 return {ok:true,bmr:Math.round(bmr),tdee:Math.round(tdee),cut:Math.round(tdee-500),bulk:Math.round(tdee+300),lines:lines};}

var api={compute:compute,esc:esc};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
