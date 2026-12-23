(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;} function r2(n){return Math.round(n*100)/100;} function err(m){return {ok:false,error:m};}

function compute(input){input=input||{};
 var labels=Array.isArray(input.labels)?input.labels.map(String):String(input.labels||'').split(/[,，]/).map(function(s){return s.trim();}).filter(Boolean);
 var series=input.series;
 if(!Array.isArray(series)&&input.text){series=String(input.text).split(/\n+/).filter(function(l){return l.trim();}).map(function(l){
  var i=l.indexOf(':'); if(i<0)i=l.indexOf('：');
  return {name:i>=0?l.slice(0,i).trim():'',scores:(i>=0?l.slice(i+1):l).split(/[,，]/).map(function(s){return num(s.trim());})};});}
 if(labels.length<3||!Array.isArray(series)||!series.length)return err('empty_or_too_few_labels');
 var out=[];
 for(var s=0;s<series.length;s++){var sc=series[s].scores||[];
  if(sc.length!==labels.length||sc.some(function(v){return !isFinite(num(v))||num(v)<0||num(v)>10;}))return err('score_mismatch_or_range');
  sc=sc.map(num);var avg=sc.reduce(function(a,b){return a+b;},0)/sc.length;
  var pts=sc.map(function(v,i){var ang=-Math.PI/2+i*2*Math.PI/labels.length,rad=v/10*100;
   return {x:r2(110+rad*Math.cos(ang)),y:r2(110+rad*Math.sin(ang))};});
  out.push({name:String(series[s].name||('S'+(s+1))),scores:sc,average:r2(avg),points:pts,
   polygon:pts.map(function(p){return p.x+','+p.y;}).join(' ')});}
 var winner=out.slice().sort(function(a,b){return b.average-a.average;})[0];
 return {ok:true,labels:labels,series:out,winner:winner.name};}

var api={compute:compute}; if(typeof module!=='undefined'&&module.exports)module.exports=api; g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
