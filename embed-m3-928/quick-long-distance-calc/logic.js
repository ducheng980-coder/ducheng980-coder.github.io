(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}
function r2(n){return Math.round(n*100)/100;}
function r4(n){return Math.round(n*10000)/10000;}
function err(m){return {ok:false,error:m,lines:[{zh:'输入无效，请检查后重试。',en:'Invalid input, please check and retry.'}]};}
function L(lines,zh,en){lines.push({zh:String(zh),en:String(en)});}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

function compute(input){input=input||{};var la1=num(input.lat1),lo1=num(input.lon1),la2=num(input.lat2),lo2=num(input.lon2);
 if(![la1,la2].every(function(x){return x>=-90&&x<=90;})||![lo1,lo2].every(function(x){return x>=-180&&x<=180;}))return err('invalid');
 var R=6371,rad=Math.PI/180;
 var dLa=(la2-la1)*rad,dLo=(lo2-lo1)*rad;
 var h=Math.sin(dLa/2)*Math.sin(dLa/2)+Math.cos(la1*rad)*Math.cos(la2*rad)*Math.sin(dLo/2)*Math.sin(dLo/2);
 var dist=2*R*Math.asin(Math.min(1,Math.sqrt(h)));
 var y=Math.sin(dLo)*Math.cos(la2*rad),x=Math.cos(la1*rad)*Math.sin(la2*rad)-Math.sin(la1*rad)*Math.cos(la2*rad)*Math.cos(dLo);
 var bearing=(Math.atan2(y,x)/rad+360)%360;
 var lines=[];
 L(lines,'直线距离：约 '+r2(dist)+' 公里','Straight-line distance: about '+r2(dist)+' km');
 L(lines,'初始方位角：'+r2(bearing)+'°','Initial bearing: '+r2(bearing)+'°');
 L(lines,'按巡航800km/h估飞行约 '+r2(dist/800)+' 小时（不含起降）','At 800 km/h cruise, about '+r2(dist/800)+' hours flying (excluding takeoff/landing)');
 return {ok:true,distanceKm:r2(dist),bearing:r2(bearing),flightHours:r2(dist/800),lines:lines};}

var api={compute:compute,esc:esc};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
