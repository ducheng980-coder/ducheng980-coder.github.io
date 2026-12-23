(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;} function r2(n){return Math.round(n*100)/100;} function err(m){return {ok:false,error:m};}

var LIGHT=[[6,23,26,6],[6,26,30,6],[6,28,32,7],[6,32,36,6],[8,32,36,6],[8,36,40,7],[8,42,46,8],[8,46,50,9],[8,52,58,10],[8,56,62,10],[8,62,68,12],[8,72,78,12],[10,72,78,12],[10,82,88,12],[10,92,98,14],[10,102,108,16],[10,112,120,18]];
var MEDIUM=[[6,21,25,5],[6,23,28,6],[6,26,32,6],[6,28,34,7],[6,32,38,6],[8,32,38,6],[8,36,42,7],[8,42,48,8],[8,46,54,9],[8,52,60,10],[8,56,65,10],[8,62,72,12],[8,72,82,12],[10,72,82,12],[10,82,92,12],[10,92,102,14],[10,102,112,16],[10,112,125,18]];
function rows(series,arr){return arr.map(function(a){return {series:series,N:a[0],d:a[1],D:a[2],B:a[3],
 designation:a[0]+'x'+a[1]+'x'+a[2]+'x'+a[3]};});}
var DATA=rows('light',LIGHT).concat(rows('medium',MEDIUM));
function compute(input){input=input||{};var series=input.series||'',N=num(input.N),d=num(input.d);
 var out=DATA.filter(function(r){return (!series||r.series===series)&&(!isFinite(N)||r.N===N)&&(!isFinite(d)||r.d===d);});
 return {ok:true,count:out.length,total:DATA.length,rows:out};}

var api={compute:compute}; if(typeof module!=='undefined'&&module.exports)module.exports=api; g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
