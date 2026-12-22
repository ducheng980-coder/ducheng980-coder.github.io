(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.CetLogic=factory();})(typeof self!=='undefined'?self:this,function(){'use strict';

function normRate(v){v=Number(v);if(!isFinite(v))throw new Error('rate invalid');if(v>1)v=v/100;if(v<0||v>1)throw new Error('rate must be 0-100%');return v;}
function estimate(o){o=o||{};var l=normRate(o.listening),r=normRate(o.reading),w=normRate(o.writing);
 var listening=710*0.35*l,reading=710*0.35*r,writing=710*0.30*w;
 return{listening:listening,reading:reading,writing:writing,total:listening+reading+writing};}
function estimateFromCounts(o){function rate(c,t){c=Number(c);t=Number(t);if(!isFinite(c)||!isFinite(t)||t<=0||c<0||c>t)throw new Error('count invalid');return c/t;}
 return estimate({listening:rate(o.listeningCorrect,o.listeningTotal),reading:rate(o.readingCorrect,o.readingTotal),writing:normRate(o.writing)});}
return{estimate:estimate,estimateFromCounts:estimateFromCounts,run:estimate};

});
