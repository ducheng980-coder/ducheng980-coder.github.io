(function(root){
"use strict";
var L={};

L.dew=function(temp,rh){
 var t=+temp,r=Math.max(1,Math.min(100,+rh||0));
 var a=17.27,b=237.7;
 var alpha=(a*t/(b+t))+Math.log(r/100);
 var dew=b*alpha/(a-alpha);
 var ah=216.7*(r/100*6.112*Math.exp(a*t/(b+t))/(273.15+t));
 return {dew:dew,ah:ah};
};
L.run=function(v,H,lang){
 var r=L.dew(v.temp,v.rh);
 if(lang==="en"){
  var feel=r.dew<10?"dry and comfortable":r.dew<16?"comfortable":r.dew<18?"slightly humid":r.dew<21?"humid and muggy":"very muggy";
  return "Dew point: "+r.dew.toFixed(1)+" C\nAbsolute humidity: about "+r.ah.toFixed(1)+" g/m3\n"+
   "Feel: "+feel+" (dew point under 10C dry, 10-16C comfortable, 18C+ muggy).\n"+
   "Note: Magnus formula estimate; condensation forms when a surface is colder than the dew point.";
 }
 var feel=r.dew<10?"干燥舒适":r.dew<16?"舒适":r.dew<18?"略潮":r.dew<21?"潮湿闷热":"非常闷热";
 return "露点温度："+r.dew.toFixed(1)+"℃\n绝对湿度：约"+r.ah.toFixed(1)+" g/m³\n"+
  "体感："+feel+"（露点<10℃干燥，10-16℃舒适，18℃以上闷热）。\n"+
  "注：Magnus公式估算；物体表面温度低于露点就会结露。";
};


if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
