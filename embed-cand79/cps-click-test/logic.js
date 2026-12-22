(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.CpsLogic=factory();})(typeof self!=='undefined'?self:this,function(){'use strict';
function cps(clicks,seconds){if(!seconds||seconds<=0)return 0;
 return Math.round(clicks/seconds*100)/100;}
function remaining(startAt,seconds,now){return Math.max(0,seconds-(now-startAt)/1000);}
return{cps:cps,remaining:remaining};
});
