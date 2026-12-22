(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.FlexLogic=factory();})(typeof self!=='undefined'?self:this,function(){'use strict';

function calc(o){o=o||{};var base=o.base;
 if((base===null||base===undefined||base==='')&&o.avgWage&&o.tierPercent)base=Number(o.avgWage)*Number(o.tierPercent)/100;
 base=Number(base);if(!isFinite(base)||base<=0)throw new Error('base must be positive');
 var pr=o.pensionRate===null||o.pensionRate===undefined?20:Number(o.pensionRate);
 var mr=o.medicalRate===null||o.medicalRate===undefined?0:Number(o.medicalRate);
 if(!isFinite(pr)||pr<0||pr>100||!isFinite(mr)||mr<0||mr>100)throw new Error('rate must be 0-100');
 var pension=base*pr/100;
 var medical=(o.medicalFixed!==null&&o.medicalFixed!==undefined&&o.medicalFixed!=='')?Number(o.medicalFixed):base*mr/100;
 if(!isFinite(medical)||medical<0)throw new Error('medical amount invalid');
 var total=pension+medical;
 return{base:base,pensionMonthly:pension,medicalMonthly:medical,totalMonthly:total,pensionYearly:pension*12,medicalYearly:medical*12,totalYearly:total*12};}
return{calc:calc,run:calc};

});
