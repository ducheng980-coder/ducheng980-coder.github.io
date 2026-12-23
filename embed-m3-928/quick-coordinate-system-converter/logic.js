(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}
function r2(n){return Math.round(n*100)/100;}
function r4(n){return Math.round(n*10000)/10000;}
function err(m){return {ok:false,error:m,lines:[{zh:'输入无效，请检查后重试。',en:'Invalid input, please check and retry.'}]};}
function L(lines,zh,en){lines.push({zh:String(zh),en:String(en)});}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

var PI=Math.PI,X_PI=PI*3000/180;
function outOfChina(lat,lon){return lon<72.004||lon>137.8347||lat<0.8293||lat>55.8271;}
function transformLat(x,y){var ret=-100+2*x+3*y+0.2*y*y+0.1*x*y+0.2*Math.sqrt(Math.abs(x));
 ret+=(20*Math.sin(6*x*PI)+20*Math.sin(2*x*PI))*2/3;
 ret+=(20*Math.sin(y*PI)+40*Math.sin(y/3*PI))*2/3;
 ret+=(160*Math.sin(y/12*PI)+320*Math.sin(y*PI/30))*2/3;return ret;}
function transformLon(x,y){var ret=300+x+2*y+0.1*x*x+0.1*x*y+0.1*Math.sqrt(Math.abs(x));
 ret+=(20*Math.sin(6*x*PI)+20*Math.sin(2*x*PI))*2/3;
 ret+=(20*Math.sin(x*PI)+40*Math.sin(x/3*PI))*2/3;
 ret+=(150*Math.sin(x/12*PI)+300*Math.sin(x/30*PI))*2/3;return ret;}
function wgsToGcj(lat,lon){if(outOfChina(lat,lon))return [lat,lon];
 var a=6378245,ee=0.00669342162296594323;
 var dLat=transformLat(lon-105,lat-35),dLon=transformLon(lon-105,lat-35);
 var radLat=lat/180*PI,magic=1-ee*Math.sin(radLat)*Math.sin(radLat),sqrtMagic=Math.sqrt(magic);
 dLat=(dLat*180)/((a*(1-ee))/(magic*sqrtMagic)*PI);
 dLon=(dLon*180)/(a/sqrtMagic*Math.cos(radLat)*PI);
 return [lat+dLat,lon+dLon];}
function gcjToWgs(lat,lon){var g=wgsToGcj(lat,lon);return [lat*2-g[0],lon*2-g[1]];}
function gcjToBd(lat,lon){var z=Math.sqrt(lon*lon+lat*lat)+0.00002*Math.sin(lat*X_PI);
 var theta=Math.atan2(lat,lon)+0.000003*Math.cos(lon*X_PI);
 return [z*Math.sin(theta)+0.006,z*Math.cos(theta)+0.0065];}
function bdToGcj(lat,lon){var x=lon-0.0065,y=lat-0.006;
 var z=Math.sqrt(x*x+y*y)-0.00002*Math.sin(y*X_PI);
 var theta=Math.atan2(y,x)-0.000003*Math.cos(x*X_PI);
 return [z*Math.sin(theta),z*Math.cos(theta)];}
function compute(input){input=input||{};var lat=num(input.lat),lon=num(input.lon);
 if(!(lat>=-90&&lat<=90&&lon>=-180&&lon<=180))return err('invalid');
 var wgs,gcj,bd;
 if(input.from==='gcj02'){gcj=[lat,lon];wgs=gcjToWgs(lat,lon);bd=gcjToBd(lat,lon);}
 else if(input.from==='bd09'){bd=[lat,lon];gcj=bdToGcj(lat,lon);wgs=gcjToWgs(gcj[0],gcj[1]);}
 else{wgs=[lat,lon];gcj=wgsToGcj(lat,lon);bd=gcjToBd(gcj[0],gcj[1]);}
 function f(p){return p[0].toFixed(6)+', '+p[1].toFixed(6);}
 var lines=[];
 L(lines,'WGS84：'+f(wgs),'WGS84: '+f(wgs));
 L(lines,'GCJ02：'+f(gcj),'GCJ02: '+f(gcj));
 L(lines,'BD09：'+f(bd),'BD09: '+f(bd));
 return {ok:true,wgs:wgs,gcj:gcj,bd:bd,lines:lines};}

var api={compute:compute,esc:esc};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
