(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}function r2(n){return Math.round(n*100)/100;}function err(m){return{ok:false,error:m};}

function compute(input){input=input||{};var m=num(input.monthly),d=num(input.workDays),h=num(input.hoursPerDay),e=num(input.elapsedSec||0);
 if(!(m>0&&d>0&&d<=31&&h>0&&h<=24&&e>=0))return err('invalid_input');
 var perHour=m/(d*h),perMin=perHour/60,perSec=perMin/60,perDay=m/d;
 return{ok:true,perDay:r2(perDay),perHour:r2(perHour),perMinute:Math.round(perMin*10000)/10000,perSecond:Math.round(perSec*1000000)/1000000,earned:r2(perSec*e),
  display:[['日薪(元)','Per day (CNY)',r2(perDay)],['时薪(元)','Per hour (CNY)',r2(perHour)],['分薪(元)','Per minute (CNY)',Math.round(perMin*10000)/10000],['秒薪(元)','Per second (CNY)',Math.round(perSec*1000000)/1000000],['已累计收入(元)','Earned so far (CNY)',r2(perSec*e)]]};}

var api={compute:compute};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
