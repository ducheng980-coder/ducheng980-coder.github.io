(function(root){
"use strict";
var L={};

L.monthly=function(p,annualRate,months){
 var r=annualRate/100/12;
 if(r===0)return p/months;
 return p*r*Math.pow(1+r,months)/(Math.pow(1+r,months)-1);
};
L.calc=function(p,rate,months,extra){
 p=Math.max(0,+p||0);months=Math.max(1,Math.round(+months||1));
 extra=Math.max(0,Math.min(p,+extra||0));
 var m0=L.monthly(p,rate,months),interest0=m0*months-p;
 var p2=p-extra;
 var m1=L.monthly(p2,rate,months),interest1=m1*months-p2;
 // 缩短年限：月供不变
 var r=rate/100/12,months2=months;
 if(p2>0&&m0>0){
  if(r===0)months2=Math.ceil(p2/m0);
  else months2=Math.ceil(-Math.log(1-p2*r/m0)/Math.log(1+r));
 }
 var interest2=m0*months2-p2;
 return {monthly0:m0,interest0:interest0,monthly1:m1,interest1:interest1,
  savedReduce:interest0-interest1,months2:months2,interest2:interest2,
  savedShorten:interest0-interest2};
};
L.run=function(v){
 var r=L.calc(v.principal,v.rate,v.months,v.extra);
 var f=function(x){return x.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g,",")};
 return "当前月供："+f(r.monthly0)+"元，剩余总利息约"+f(r.interest0)+"元\n\n"+
  "方案A 减少月供（年限不变）：新月供"+f(r.monthly1)+"元，省利息约"+f(r.savedReduce)+"元\n"+
  "方案B 缩短年限（月供不变）：剩余约"+r.months2+"个月，省利息约"+f(r.savedShorten)+"元\n\n"+
  "注：等额本息估算，未计提前还款违约金与银行规则，以银行还款计划为准。";
};

var _origRun=L.run;
L.run=function(v,H,lang){if(lang!=='en')return _origRun(v,H,lang);
return (async function(){

var r=L.calc(v.principal,v.rate,v.months,v.extra);
var f=function(x){return x.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g,",")};
return "Current monthly payment: "+f(r.monthly0)+" CNY, remaining interest about "+f(r.interest0)+" CNY\n\n"+
 "Option A lower payment (same term): new payment "+f(r.monthly1)+" CNY, saves about "+f(r.savedReduce)+" CNY interest\n"+
 "Option B shorter term (same payment): about "+r.months2+" months left, saves about "+f(r.savedShorten)+" CNY interest\n\n"+
 "Note: equal-installment estimate; prepayment penalties and bank rules are not included. Use your bank's repayment schedule.";

})();
};

if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
