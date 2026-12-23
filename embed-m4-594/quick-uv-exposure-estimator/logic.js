(function(root){
"use strict";
var L={};

L.minutes=function(uvi,skin){
 var med={1:200,2:250,3:300,4:450,5:600,6:1000}[+skin]||300;
 var u=Math.max(0.1,+uvi||0);
 return med/(u*1.5);
};
L.run=function(v,H,lang){
 var base=L.minutes(v.uvi,v.skin);
 var spf=Math.max(0,+v.spf||0);
 if(lang==="en"){
  var level=v.uvi<3?"low":v.uvi<6?"moderate":v.uvi<8?"high":v.uvi<11?"very high":"extreme";
  return "UV level: "+level+" (UVI "+v.uvi+")\nEstimated unprotected sunburn time: about "+Math.round(base)+" minutes\n"+
   (spf>0?"With SPF "+spf+" applied correctly: about "+Math.round(base*spf)+" minutes (reapply every 2 hours and after sweating/swimming).\n":"No sunscreen: stay within the unprotected time above.\n")+
   "Note: rough estimate from typical minimal erythema doses; individual sensitivity varies. This is not medical advice; shade, hats and clothing protect best.";
 }
 var level=v.uvi<3?"低":v.uvi<6?"中等":v.uvi<8?"高":v.uvi<11?"很高":"极高";
 return "紫外线等级："+level+"（UVI "+v.uvi+"）\n无防护估算晒伤时间：约"+Math.round(base)+"分钟\n"+
  (spf>0?"正确涂抹SPF "+spf+"后：约"+Math.round(base*spf)+"分钟（每2小时及出汗/游泳后补涂）。\n":"未用防晒霜：请控制在上述无防护时长内。\n")+
  "注：按典型最小红斑量粗估，个体差异大；不作医疗建议，遮阴、帽子和衣物防护最可靠。";
};


if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
