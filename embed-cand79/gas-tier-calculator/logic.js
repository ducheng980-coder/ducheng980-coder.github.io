(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.GasTierLogic=factory();})(typeof self!=='undefined'?self:this,function(){'use strict';
function calc(usage,l1,l2,p1,p2,p3){
 var v=[usage,l1,l2,p1,p2,p3];for(var i=0;i<v.length;i++)if(!isFinite(v[i]))return{error:'invalid'};
 if(usage<0||l1<=0||l2<=l1||p1<0||p2<0||p3<0)return{error:'invalid'};
 var v1=Math.min(usage,l1),v2=Math.min(Math.max(usage-l1,0),l2-l1),v3=Math.max(usage-l2,0);
 var tiers=[{volume:v1,price:p1,amount:v1*p1},{volume:v2,price:p2,amount:v2*p2},{volume:v3,price:p3,amount:v3*p3}];
 var total=tiers.reduce(function(s,t){return s+t.amount;},0);
 var gap=usage<l1?l1-usage:(usage<l2?l2-usage:null);
 return{tiers:tiers,total:Math.round(total*100)/100,nextTierGap:gap};}
return{calc:calc};
});
