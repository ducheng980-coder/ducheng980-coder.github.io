(function(root){
"use strict";
var L={};

L.parse=function(s){
 var p=(s||"").split(/[,，\s]+/).map(Number);
 if(p.length!==2||p.some(isNaN))throw new Error("坐标格式应为 经度,纬度");
 return {lng:p[0],lat:p[1]};
};
L.distance=function(a,b){
 var R=6371,rad=function(d){return d*Math.PI/180};
 var dLat=rad(b.lat-a.lat),dLng=rad(b.lng-a.lng);
 var h=Math.sin(dLat/2)**2+Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(dLng/2)**2;
 var km=2*R*Math.asin(Math.sqrt(h));
 var y=Math.sin(dLng)*Math.cos(rad(b.lat));
 var x=Math.cos(rad(a.lat))*Math.sin(rad(b.lat))-Math.sin(rad(a.lat))*Math.cos(rad(b.lat))*Math.cos(dLng);
 var bearing=(Math.atan2(y,x)*180/Math.PI+360)%360;
 var dirs=["北","东北","东","东南","南","西南","西","西北"];
 return {km:km,bearing:bearing,dir:dirs[Math.round(bearing/45)%8]};
};
L.run=async function(v,H){
 try{var a=L.parse(v.a),b=L.parse(v.b)}catch(e){return e.message}
 var r=L.distance(a,b);
 var c=H.canvas(520,360),ctx=c.getContext("2d");
 ctx.fillStyle="#f8fafc";ctx.fillRect(0,0,520,360);
 ctx.strokeStyle="#e2e8f0";
 for(var i=0;i<=10;i++){ctx.beginPath();ctx.moveTo(i*52,0);ctx.lineTo(i*52,360);ctx.stroke();
  ctx.beginPath();ctx.moveTo(0,i*36);ctx.lineTo(520,i*36);ctx.stroke()}
 var minLng=Math.min(a.lng,b.lng),maxLng=Math.max(a.lng,b.lng);
 var minLat=Math.min(a.lat,b.lat),maxLat=Math.max(a.lat,b.lat);
 var px=function(p){return [60+(maxLng===minLng?0.5:(p.lng-minLng)/(maxLng-minLng))*400,
  300-(maxLat===minLat?0.5:(p.lat-minLat)/(maxLat-minLat))*240]};
 var pa=px(a),pb=px(b);
 ctx.strokeStyle="#0f766e";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(pa[0],pa[1]);ctx.lineTo(pb[0],pb[1]);ctx.stroke();
 [[pa,"A","#dc2626"],[pb,"B","#2563eb"]].forEach(function(x){
  ctx.fillStyle=x[2];ctx.beginPath();ctx.arc(x[0][0],x[0][1],7,0,7);ctx.fill();
  ctx.font="bold 16px sans-serif";ctx.fillText(x[1],x[0][0]+10,x[0][1]-8)});
 ctx.fillStyle="#334155";ctx.font="14px sans-serif";ctx.fillText("北 ↑",470,24);
 return "直线距离约："+r.km.toFixed(1)+"公里\nB在A的"+r.dir+"方向（方位角"+r.bearing.toFixed(0)+"°）"+
  "\n\n注：球面直线距离，非道路里程；示意图为坐标相对位置，非真实地图。";
};

var _origRun=L.run;
L.run=function(v,H,lang){if(lang!=='en')return _origRun(v,H,lang);
return (async function(){

var a,b; try{a=L.parse(v.a);b=L.parse(v.b)}catch(e){return "Coordinates must be longitude,latitude (e.g. 104.22,23.37)."}
await _origRun(v,H,lang);
var r=L.distance(a,b);
var dirs={"\u5317":"north","\u4e1c\u5317":"northeast","\u4e1c":"east","\u4e1c\u5357":"southeast","\u5357":"south","\u897f\u5357":"southwest","\u897f":"west","\u897f\u5317":"northwest"};
return "Straight-line distance: about "+r.km.toFixed(1)+" km\nB is "+(dirs[r.dir]||r.dir)+" of A (bearing "+r.bearing.toFixed(0)+" deg)"+
"\n\nNote: great-circle distance, not road distance; the plot shows relative positions, not a real map.";

})();
};

if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
