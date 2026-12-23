(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;} function r2(n){return Math.round(n*100)/100;} function err(m){return {ok:false,error:m};}

var COTTER=[1,1.6,2,2.5,3.2,4,5,6.3,8,10,12.5].map(function(d){
 return {type:'cotter',standard:'GB/T 91',nominal:d,hole:r2(d+ (d<=2?0.2:d<=5?0.3:0.5)),
  lengthRange:d<=2?'8-40':d<=5?'12-80':'25-125'};});
var RING=[[8,0.8,7.4],[10,1,9.3],[12,1,11.1],[15,1,14.3],[17,1,16.2],[20,1.2,19],[25,1.2,23.9],[30,1.5,28.6],[35,1.5,33.5],[40,1.75,38.5],[45,1.75,43.5],[50,2,47.5],[60,2,57],[70,2.5,66],[80,2.5,76]]
 .map(function(a){return {type:'ring',standard:'GB/T 894',shaft:a[0],thickness:a[1],freeDiameter:a[2],groove:r2(a[0]-a[1]*1.1)};});
function compute(input){input=input||{};var type=input.type||'',d=num(input.diameter);
 var all=COTTER.concat(RING);
 var rows=all.filter(function(r){return !type||r.type===type;});
 var nearest=null;
 if(isFinite(d)&&d>0){var key=function(r){return r.type==='cotter'?r.nominal:r.shaft;};
  nearest=rows.slice().sort(function(a,b){return Math.abs(key(a)-d)-Math.abs(key(b)-d);})[0]||null;
  rows=rows.filter(function(r){return Math.abs(key(r)-d)<=Math.max(2,d*0.6);});}
 return {ok:true,count:rows.length,rows:rows,nearest:nearest};}

var api={compute:compute}; if(typeof module!=='undefined'&&module.exports)module.exports=api; g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
