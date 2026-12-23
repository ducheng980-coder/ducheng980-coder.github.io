(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}function r2(n){return Math.round(n*100)/100;}function err(m){return{ok:false,error:m};}

function compute(i){i=i||{};var z={'90':1.645,'95':1.96,'99':2.576}[String(i.confidence)],e=num(i.margin)/100,pop=num(i.population),p=num(i.p)/100;
 if(!z||!(e>0&&e<1&&p>0&&p<1&&pop>=0))return err('invalid');
 var n0=z*z*p*(1-p)/(e*e),n=pop>0?n0/(1+(n0-1)/pop):n0;
 return{ok:true,sample:Math.ceil(n),display:[
 ['所需样本量','Required sample size',Math.ceil(n)+' 份',Math.ceil(n)+' responses'],
 ['无限总体样本量','Infinite-population size',Math.ceil(n0)+' 份',Math.ceil(n0)+' responses']]};}

var api={compute:compute};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
