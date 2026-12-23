(function(root){
"use strict";
var L={};

L.sun=function(dateStr){
 var p=(dateStr||"").split("-").map(Number);
 if(p.length!==3||p.some(isNaN))throw new Error("日期格式不对");
 var d=new Date(Date.UTC(p[0],p[1]-1,p[2]));
 var start=Date.UTC(p[0],0,0);
 var doy=Math.floor((d-start)/86400000);
 var lat=39.9087*Math.PI/180,lng=116.3975;
 var decl=-23.44*Math.PI/180*Math.cos(2*Math.PI*(doy+10)/365);
 var cosH=-Math.tan(lat)*Math.tan(decl);
 cosH=Math.max(-1,Math.min(1,cosH));
 var H=Math.acos(cosH)*180/Math.PI; // 半日长角度
 var noonUTC=12-lng/15; // 太阳正午UTC近似（忽略时差方程，误差约±15分钟内）
 var sunriseUTC=noonUTC-H/15,sunsetUTC=noonUTC+H/15;
 var fmt=function(utcH){
  var bj=((utcH+8)%24+24)%24;
  var hh=Math.floor(bj),mm=Math.round((bj-hh)*60);
  if(mm===60){hh=(hh+1)%24;mm=0}
  return String(hh).padStart(2,"0")+":"+String(mm).padStart(2,"0");
 };
 return {sunrise:fmt(sunriseUTC),sunset:fmt(sunsetUTC),dayHours:2*H/15};
};
L.run=function(v){
 try{var r=L.sun(v.date)}catch(e){return "请选择有效日期。"}
 return v.date+" 北京（天安门）估算：\n升旗≈日出 "+r.sunrise+"\n降旗≈日落 "+r.sunset+
  "\n昼长约"+r.dayHours.toFixed(1)+"小时\n\n注：天文公式估算，未计大气折射与时差方程，"+
  "与官方公布可能差数分钟，观礼请以官方公布时间为准并提前到达安检。";
};

var _origRun=L.run;
L.run=function(v,H,lang){if(lang!=='en')return _origRun(v,H,lang);
return (async function(){

var r; try{r=L.sun(v.date)}catch(e){return "Please choose a valid date."}
return v.date+" Beijing (Tiananmen) estimate:\nFlag raising approx. sunrise "+r.sunrise+"\nFlag lowering approx. sunset "+r.sunset+
 "\nDay length about "+r.dayHours.toFixed(1)+" hours\n\nNote: astronomical estimate without refraction or equation-of-time correction; "+
 "it may differ from the official announcement by a few minutes. Use the official time and arrive early for security checks.";

})();
};

if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
