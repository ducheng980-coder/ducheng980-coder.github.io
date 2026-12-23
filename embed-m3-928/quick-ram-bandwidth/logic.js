(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}function r2(n){return Math.round(n*100)/100;}function err(m){return{ok:false,error:m};}

function compute(i){i=i||{};var rate=num(i.rate),ch=num(i.channels),w=num(i.width);
 if(!(rate>0&&ch>0&&w>0))return err('invalid');
 var gbs=rate*ch*(w/8)/1000;
 return{ok:true,bandwidthGBs:r2(gbs),display:[
 ['理论峰值带宽','Theoretical peak bandwidth',r2(gbs)+' GB/s',r2(gbs)+' GB/s'],
 ['每通道带宽','Bandwidth per channel',r2(gbs/ch)+' GB/s',r2(gbs/ch)+' GB/s']]};}

var api={compute:compute};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
