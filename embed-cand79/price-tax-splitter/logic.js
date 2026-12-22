(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.TaxSplitLogic=factory();})(typeof self!=='undefined'?self:this,function(){'use strict';
function r2(x){return Math.round(x*100)/100;}
function calc(amount,ratePct,mode){
 if(!isFinite(amount)||amount<0||!isFinite(ratePct)||ratePct<0||ratePct>100)return{error:'invalid'};
 var r=ratePct/100,net,gross;
 if(mode==='net'){net=amount;gross=amount*(1+r);}
 else{gross=amount;net=amount/(1+r);}
 net=r2(net);gross=r2(gross);
 return{net:net,gross:gross,tax:r2(gross-net)};}
return{calc:calc};
});
