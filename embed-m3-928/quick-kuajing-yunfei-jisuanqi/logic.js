(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}
function r2(n){return Math.round(n*100)/100;}
function r4(n){return Math.round(n*10000)/10000;}
function err(m){return {ok:false,error:m,lines:[{zh:'输入无效，请检查后重试。',en:'Invalid input, please check and retry.'}]};}
function L(lines,zh,en){lines.push({zh:String(zh),en:String(en)});}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

function compute(input){input=input||{};var w=num(input.weight),l=num(input.len),wd=num(input.wid),h=num(input.hei),div=num(input.divisor);
 var rates=[num(input.rate1),num(input.rate2),num(input.rate3)];
 if(!(w>0&&l>0&&wd>0&&h>0&&div>0&&rates.every(function(x){return x>=0;})))return err('invalid');
 var vol=l*wd*h/div,charge=Math.max(w,vol);
 var costs=rates.map(function(r){return r2(charge*r);});
 var best=costs.indexOf(Math.min.apply(null,costs));
 var lines=[];
 L(lines,'体积重：'+r2(vol)+' kg，实重 '+w+' kg，计费重 '+r2(charge)+' kg','Volumetric: '+r2(vol)+' kg, actual '+w+' kg, chargeable '+r2(charge)+' kg');
 ['A','B','C'].forEach(function(n,i){L(lines,'渠道'+n+'：'+costs[i]+' 元','Channel '+n+': '+costs[i]);});
 L(lines,'最便宜：渠道'+'ABC'[best]+'（'+costs[best]+' 元，未含附加费）','Cheapest: channel '+'ABC'[best]+' ('+costs[best]+', surcharges excluded)');
 return {ok:true,volWeight:r2(vol),chargeable:r2(charge),costs:costs,best:'ABC'[best],lines:lines};}

var api={compute:compute,esc:esc};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
