(function(root){
"use strict";
var L={};

L.chill=function(temp,windKmh){
 var t=+temp,v=Math.max(0,+windKmh||0);
 var wc=13.12+0.6215*t-11.37*Math.pow(v,0.16)+0.3965*t*Math.pow(v,0.16);
 return v<4.8?t:wc;
};
L.run=function(v,H,lang){
 var wc=L.chill(v.temp,v.wind);
 if(lang==="en"){
  var risk=wc>-10?"low: dress warmly as usual":wc>-25?"moderate: cover ears, hands and face":
   wc>-40?"high: exposed skin can frostbite in about 10-30 minutes":"extreme: exposed skin can frostbite in minutes; avoid going out";
  return "Wind chill: "+wc.toFixed(1)+" C (air "+v.temp+" C, wind "+v.wind+" km/h)\nFrostbite risk: "+risk+".\n"+
   "Note: Environment Canada / NWS formula; valid for air at or below 10C and wind above 4.8 km/h.";
 }
 var risk=wc>-10?"低：正常保暖穿衣":wc>-25?"中：护住耳朵、手和脸":
  wc>-40?"高：裸露皮肤约10-30分钟可冻伤":"极高：裸露皮肤数分钟可冻伤，尽量不出门";
 return "风寒体感温度："+wc.toFixed(1)+"℃（气温"+v.temp+"℃，风速"+v.wind+"km/h）\n冻伤风险："+risk+"。\n"+
  "注：加拿大环境部/美国气象局公式；适用于气温≤10℃、风速>4.8km/h。";
};


if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
