(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;} function r2(n){return Math.round(n*100)/100;} function err(m){return {ok:false,error:m};}

function compute(input){input=input||{};var inc=num(input.income);
 if(!(inc>=0)||input.income===''||input.income==null)return err('empty_or_invalid');
 var emp=input.employees!=null&&input.employees!==''?num(input.employees):null;
 var assets=input.assets!=null&&input.assets!==''?num(input.assets):null;
 var eligible=inc<=3000000&&(emp==null||emp<=300)&&(assets==null||assets<=50000000);
 var rate=eligible?0.05:0.25, tax=r2(inc*rate);
 return {ok:true,income:inc,eligible:eligible,effectiveRate:rate*100,tax:tax,afterTax:r2(inc-tax),
  savingVs25:r2(inc*0.25-tax),note:eligible?'25% included x 20% rate = 5%':'standard 25%'};}

var api={compute:compute}; if(typeof module!=='undefined'&&module.exports)module.exports=api; g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
