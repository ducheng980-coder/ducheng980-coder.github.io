(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.CourierLogic=factory();})(typeof self!=='undefined'?self:this,function(){'use strict';
function calc(w,fw,fp,ep,len,wid,hei,div){
 if(!isFinite(w)||w<=0||!isFinite(fw)||fw<=0||fp<0||ep<0||!isFinite(fp)||!isFinite(ep))return{error:'invalid'};
 var vol=0;if(len>0&&wid>0&&hei>0&&div>0)vol=len*wid*hei/div;
 var billable=Math.max(w,vol);
 var extra=Math.max(0,Math.ceil(billable-fw-1e-9));
 var fee=Math.round((fp+extra*ep)*100)/100;
 return{billable:billable,volumetric:vol,extraKg:extra,fee:fee};}
return{calc:calc};
});
