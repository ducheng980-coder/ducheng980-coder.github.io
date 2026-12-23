(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;} function r2(n){return Math.round(n*100)/100;} function err(m){return {ok:false,error:m};}

function parse(text){return String(text||'').split(/\n+/).map(function(l){return l.trim();}).filter(Boolean).map(function(l){
 var p=l.split(/[,，\t]/).map(function(s){return s.trim();});
 return {name:p[0]||'',price:num(p[1]),power:num(p[2]),capacity:num(p[3]),noise:num(p[4])};});}
function compute(input){input=input||{};var rows=Array.isArray(input.products)?input.products:parse(input.text);
 rows=rows.filter(function(r){return r&&r.name;});
 if(!rows.length)return err('empty');
 var metrics=[{key:'price',better:'low'},{key:'power',better:'low'},{key:'capacity',better:'high'},{key:'noise',better:'low'}];
 var best={};
 metrics.forEach(function(m){var vals=rows.map(function(r){return num(r[m.key]);}).filter(isFinite);
  best[m.key]=vals.length?(m.better==='low'?Math.min.apply(null,vals):Math.max.apply(null,vals)):null;});
 rows=rows.map(function(r){var wins=[];metrics.forEach(function(m){if(best[m.key]!=null&&num(r[m.key])===best[m.key])wins.push(m.key);});
  return {name:String(r.name),price:num(r.price),power:num(r.power),capacity:num(r.capacity),noise:num(r.noise),wins:wins,score:wins.length};});
 var winner=rows.slice().sort(function(a,b){return b.score-a.score;})[0];
 return {ok:true,rows:rows,best:best,winner:winner.name};}

var api={compute:compute}; if(typeof module!=='undefined'&&module.exports)module.exports=api; g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
