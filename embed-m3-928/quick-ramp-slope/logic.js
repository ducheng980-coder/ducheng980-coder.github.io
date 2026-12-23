(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}function r2(n){return Math.round(n*100)/100;}function err(m){return{ok:false,error:m};}

function compute(i){i=i||{};var rise=num(i.rise),x=num(i.ratio);
 if(!(rise>0&&x>0))return err('invalid');
 var run=rise*x/100,slopeLen=Math.sqrt(Math.pow(rise/100,2)+run*run),pct=100/x,angle=Math.atan(1/x)*180/Math.PI;
 return{ok:true,runM:r2(run),slopeLengthM:r2(slopeLen),percent:r2(pct),angle:r2(angle),display:[
 ['水平长度','Horizontal run',r2(run)+' m',r2(run)+' m'],
 ['坡面斜长','Slope length',r2(slopeLen)+' m',r2(slopeLen)+' m'],
 ['坡度百分比','Slope percent',r2(pct)+'%',r2(pct)+'%'],
 ['坡度角','Slope angle',r2(angle)+'°',r2(angle)+' degrees']]};}

var api={compute:compute};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
