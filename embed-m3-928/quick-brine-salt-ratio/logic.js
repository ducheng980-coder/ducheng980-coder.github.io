(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}function r2(n){return Math.round(n*100)/100;}function err(m){return{ok:false,error:m};}

function compute(i){i=i||{};var w=num(i.water),s=num(i.salt);
 if(!(w>0&&s>0&&s<=30))return err('invalid');
 var saltG=w*1000*s/100,total=w*1000+saltG;
 return{ok:true,saltG:r2(saltG),totalG:r2(total),display:[
 ['需加盐','Salt needed',r2(saltG)+' g',r2(saltG)+' g'],
 ['盐水总重','Total brine weight',r2(total)+' g',r2(total)+' g'],
 ['每升水加盐','Salt per litre of water',r2(saltG/w)+' g/L',r2(saltG/w)+' g/L']]};}

var api={compute:compute};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
