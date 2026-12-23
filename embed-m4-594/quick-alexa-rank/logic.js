(function(root){
"use strict";
var L={};

L.metrics=function(pv,uv,bounce,days){
 pv=Math.max(0,+pv||0);uv=Math.max(0,+uv||0);bounce=Math.max(0,+bounce||0);days=Math.max(1,+days||30);
 return {pvPerDay:pv/days,uvPerDay:uv/days,pagesPerVisit:uv?pv/uv:0,
  bounceRate:uv?bounce/uv*100:0};
};
L.run=function(v){
 var m=L.metrics(v.pv,v.uv,v.bounce,v.days);
 return "日均PV："+m.pvPerDay.toFixed(0)+"\n日均UV："+m.uvPerDay.toFixed(0)+
  "\n人均浏览页数："+m.pagesPerVisit.toFixed(2)+"\n跳出率："+m.bounceRate.toFixed(1)+"%"+
  "\n\n说明：Alexa全球排名服务已于2022年5月停服，网上所谓Alexa排名查询多为旧数据或估算，不可当官方数据。"+
  "看自己网站流量请用站长统计/分析工具的真实数据填进来算。";
};

var _origRun=L.run;
L.run=function(v,H,lang){if(lang!=='en')return _origRun(v,H,lang);
return (async function(){

var m=L.metrics(v.pv,v.uv,v.bounce,v.days);
return "Avg daily PV: "+m.pvPerDay.toFixed(0)+"\nAvg daily UV: "+m.uvPerDay.toFixed(0)+
 "\nPages per visit: "+m.pagesPerVisit.toFixed(2)+"\nBounce rate: "+m.bounceRate.toFixed(1)+"%"+
 "\n\nNote: the Alexa global rank service shut down in May 2022; so-called Alexa rank lookups online are stale data or estimates, not official figures."+
 " Enter real numbers from your own analytics to calculate.";

})();
};

if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
