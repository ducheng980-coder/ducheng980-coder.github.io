(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}
function r2(n){return Math.round(n*100)/100;}
function r4(n){return Math.round(n*10000)/10000;}
function err(m){return {ok:false,error:m,lines:[{zh:'输入无效，请检查后重试。',en:'Invalid input, please check and retry.'}]};}
function L(lines,zh,en){lines.push({zh:String(zh),en:String(en)});}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

function compute(input){input=input||{};
 var parts=[num(input.material)||0,num(input.labor)||0,num(input.pack)||0,num(input.ship)||0,num(input.overhead)||0];
 var margin=num(input.margin),qty=num(input.qty)||1;
 if(parts.some(function(x){return x<0;})||!(margin>=0&&margin<100)||!(qty>0))return err('invalid');
 var unit=parts.reduce(function(s,x){return s+x;},0);
 var price=unit/(1-margin/100);
 var lines=[];
 L(lines,'单位成本：'+r2(unit)+' 元','Unit cost: '+r2(unit));
 L(lines,'毛利率 '+margin+'% 售价：'+r2(price)+' 元，单件毛利 '+r2(price-unit)+' 元',
   'Price at '+margin+'% margin: '+r2(price)+', gross profit per unit '+r2(price-unit));
 L(lines,qty+' 件总成本 '+r2(unit*qty)+' 元，总毛利约 '+r2((price-unit)*qty)+' 元',
   qty+' units: total cost '+r2(unit*qty)+', total gross profit about '+r2((price-unit)*qty));
 return {ok:true,unitCost:r2(unit),price:r2(price),profit:r2(price-unit),lines:lines};}

var api={compute:compute,esc:esc};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
