(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}
function r2(n){return Math.round(n*100)/100;}
function r4(n){return Math.round(n*10000)/10000;}
function err(m){return {ok:false,error:m,lines:[{zh:'输入无效，请检查后重试。',en:'Invalid input, please check and retry.'}]};}
function L(lines,zh,en){lines.push({zh:String(zh),en:String(en)});}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

function compute(input){input=input||{};var bpd=num(input.bpd),hc=num(input.hc),ac=num(input.ac),fl=num(input.fl);
 if(![bpd,hc,ac,fl].every(function(x){return x>0&&x<60;}))return err('invalid');
 var log10w=1.3596-0.00386*ac*fl+0.0064*hc+0.00061*bpd*ac+0.0424*ac+0.174*fl;
 var grams=Math.pow(10,log10w), lines=[];
 L(lines,'估算胎儿体重：约 '+Math.round(grams)+' 克（'+r2(grams/1000)+' kg，约 '+r2(grams/500)+' 斤）',
   'Estimated fetal weight: about '+Math.round(grams)+' g ('+r2(grams/1000)+' kg)');
 L(lines,'参考区间（±10%）：'+Math.round(grams*0.9)+'–'+Math.round(grams*1.1)+' 克','Reference range (±10%): '+Math.round(grams*0.9)+'–'+Math.round(grams*1.1)+' g');
 return {ok:true,grams:Math.round(grams),kg:r2(grams/1000),lines:lines};}

var api={compute:compute,esc:esc};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
