(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.TollLogic=factory();})(typeof self!=='undefined'?self:this,function(){'use strict';
var FACTORS={1:1,2:1.5,3:2,4:3};
function calc(km,rate,cls,freePeriod){
 if(!isFinite(km)||!isFinite(rate)||km<0||rate<0||!FACTORS[cls])return{error:'invalid'};
 if(freePeriod&&cls===1)return{free:true,toll:0,factor:1};
 var toll=Math.round(km*rate*FACTORS[cls]*100)/100;
 return{free:false,toll:toll,factor:FACTORS[cls]};}
return{calc:calc,FACTORS:FACTORS};
});
