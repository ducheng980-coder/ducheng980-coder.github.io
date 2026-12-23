(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}function r2(n){return Math.round(n*100)/100;}function err(m){return{ok:false,error:m};}

function compute(i){i=i||{};var og=num(i.og),fg=num(i.fg);
 if(!(og>1&&og<1.2&&fg>=0.99&&fg<og))return err('invalid');
 var abv=(og-fg)*131.25,att=(og-fg)/(og-1)*100;
 return{ok:true,abv:r2(abv),attenuation:r2(att),display:[
 ['酒精度 ABV','Alcohol by volume (ABV)',r2(abv)+'%',r2(abv)+'%'],
 ['表观发酵度','Apparent attenuation',r2(att)+'%',r2(att)+'%']]};}

var api={compute:compute};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
