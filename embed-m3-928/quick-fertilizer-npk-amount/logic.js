(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}function r2(n){return Math.round(n*100)/100;}function err(m){return{ok:false,error:m};}

function compute(i){i=i||{};var area=num(i.area),tn=num(i.targetN),n=num(i.n),p=num(i.p),k=num(i.k);
 if(!(area>0&&tn>0&&n>0&&n<=100&&p>=0&&p<=100&&k>=0&&k<=100))return err('invalid');
 var productG=area*tn/(n/100),pPerM2=productG/area*p/100,kPerM2=productG/area*k/100;
 return{ok:true,productKg:r2(productG/1000),pPerM2:r2(pPerM2),kPerM2:r2(kPerM2),display:[
 ['肥料用量','Fertilizer amount',r2(productG/1000)+' kg',r2(productG/1000)+' kg'],
 ['每平方米用量','Per square metre',r2(productG/area)+' g/m2',r2(productG/area)+' g/m2'],
 ['实际施磷 P2O5','P2O5 applied',r2(pPerM2)+' g/m2',r2(pPerM2)+' g/m2'],
 ['实际施钾 K2O','K2O applied',r2(kPerM2)+' g/m2',r2(kPerM2)+' g/m2']]};}

var api={compute:compute};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
