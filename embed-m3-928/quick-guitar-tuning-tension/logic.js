(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}function r2(n){return Math.round(n*100)/100;}function err(m){return{ok:false,error:m};}

function compute(i){i=i||{};var t=num(i.tension),a=num(i.from),b=num(i.to);
 if(!(t>0&&a>0&&b>0))return err('invalid');
 var out=t*Math.pow(b/a,2),semitones=12*Math.log2(b/a);
 return{ok:true,newTension:r2(out),changePct:r2((out/t-1)*100),semitones:r2(semitones),display:[
 ['调弦后张力','Tension after retuning',r2(out)+' N',r2(out)+' N'],
 ['张力变化','Tension change',r2((out/t-1)*100)+'%',r2((out/t-1)*100)+'%'],
 ['音高变化','Pitch change',r2(semitones)+' 半音',r2(semitones)+' semitones']]};}

var api={compute:compute};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
