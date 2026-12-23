(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}
function r2(n){return Math.round(n*100)/100;}
function r4(n){return Math.round(n*10000)/10000;}
function err(m){return {ok:false,error:m,lines:[{zh:'输入无效，请检查后重试。',en:'Invalid input, please check and retry.'}]};}
function L(lines,zh,en){lines.push({zh:String(zh),en:String(en)});}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

function compute(input){input=input||{};var y=num(input.years),idx=num(input.index),avg=num(input.avgWage),bal=num(input.balance);
 if(!(y>0&&idx>0&&avg>0&&bal>=0))return err('invalid');
 var divisors={'50':195,'55':170,'60':139,'63':117,'65':101};
 var div=divisors[String(input.retireAge)]||139;
 var basic=avg*(1+idx)/2*y*0.01, personal=bal/div, total=basic+personal;
 var lines=[];
 L(lines,'基础养老金：'+r2(basic)+' 元/月','Basic pension: '+r2(basic)+' /month');
 L(lines,'个人账户养老金：'+r2(personal)+' 元/月（计发月数 '+div+'）','Personal account pension: '+r2(personal)+' /month (divisor '+div+')');
 L(lines,'合计约 '+r2(total)+' 元/月（未含过渡性养老金等）','Total about '+r2(total)+' /month (transitional pension excluded)');
 return {ok:true,basic:r2(basic),personal:r2(personal),total:r2(total),divisor:div,lines:lines};}

var api={compute:compute,esc:esc};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
