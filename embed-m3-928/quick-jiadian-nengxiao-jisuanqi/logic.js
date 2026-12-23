(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}
function r2(n){return Math.round(n*100)/100;}
function r4(n){return Math.round(n*10000)/10000;}
function err(m){return {ok:false,error:m,lines:[{zh:'输入无效，请检查后重试。',en:'Invalid input, please check and retry.'}]};}
function L(lines,zh,en){lines.push({zh:String(zh),en:String(en)});}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

function compute(input){input=input||{};var p=num(input.power),h=num(input.hours),d=num(input.days),price=num(input.price),p2=num(input.power2)||0;
 if(!(p>0&&h>0&&h<=24&&d>0&&d<=366&&price>=0))return err('invalid');
 var kwh=p/1000*h*d, cost=kwh*price, lines=[];
 L(lines,'年耗电：'+r2(kwh)+' kWh，年电费约 '+r2(cost)+' 元','Annual energy: '+r2(kwh)+' kWh, cost about '+r2(cost));
 L(lines,'10年电费约 '+r2(cost*10)+' 元','10-year cost about '+r2(cost*10));
 var kwh2=null,cost2=null;
 if(p2>0){kwh2=p2/1000*h*d;cost2=kwh2*price;
  L(lines,'对比机型（'+p2+'W）：年耗电 '+r2(kwh2)+' kWh，年电费 '+r2(cost2)+' 元，10年差 '+r2(Math.abs(cost-cost2)*10)+' 元',
    'Comparison ('+p2+'W): '+r2(kwh2)+' kWh/year, '+r2(cost2)+' /year, 10-year difference '+r2(Math.abs(cost-cost2)*10));}
 return {ok:true,kwh:r2(kwh),cost:r2(cost),cost10:r2(cost*10),kwh2:kwh2==null?null:r2(kwh2),lines:lines};}

var api={compute:compute,esc:esc};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
