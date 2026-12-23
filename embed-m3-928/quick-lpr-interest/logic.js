(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}
function r2(n){return Math.round(n*100)/100;}
function r4(n){return Math.round(n*10000)/10000;}
function err(m){return {ok:false,error:m,lines:[{zh:'输入无效，请检查后重试。',en:'Invalid input, please check and retry.'}]};}
function L(lines,zh,en){lines.push({zh:String(zh),en:String(en)});}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

function dparse(s){var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s||''));if(!m)return null;
 var d=new Date(Date.UTC(+m[1],+m[2]-1,+m[3]));return isNaN(d)?null:d;}
function compute(input){input=input||{};var p=num(input.principal),lpr=num(input.lpr),mult=num(input.mult);
 var s=dparse(input.start),e=dparse(input.end);
 if(!(p>0&&lpr>=0&&mult>0&&s&&e&&e>=s))return err('invalid');
 var days=Math.round((e-s)/86400000);
 var rate=lpr/100*mult, interest=p*rate*days/365;
 var lines=[];
 L(lines,'计息天数：'+days+' 天，年利率 '+r4(rate*100)+'%（LPR '+lpr+'% × '+mult+'）','Days: '+days+', annual rate '+r4(rate*100)+'% (LPR '+lpr+'% x '+mult+')');
 L(lines,'利息：'+r2(interest)+' 元，本息合计 '+r2(p+interest)+' 元','Interest: '+r2(interest)+', total '+r2(p+interest));
 return {ok:true,days:days,interest:r2(interest),total:r2(p+interest),lines:lines};}

var api={compute:compute,esc:esc};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
