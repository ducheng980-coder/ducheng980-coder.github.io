(function(root){
"use strict";
var L={};

L.board=function(text,sec){
 var shots=["全景","中景","近景","特写","中景","全景"];
 var rows=(text||"").split(/\n+/).map(function(s){return s.trim()}).filter(Boolean).map(function(line,i){
  return {no:i+1,shot:shots[i%shots.length],visual:line,line:"",sec:Math.max(1,+sec||4)};});
 return rows;
};
L.csv=function(rows){
 var esc=function(s){return '"'+String(s).replace(/"/g,'""')+'"'};
 return "镜号,景别,画面,台词,时长(秒)\n"+rows.map(function(r){return [r.no,esc(r.shot),esc(r.visual),esc(r.line),r.sec].join(",")}).join("\n");
};
L.run=function(v){
 var rows=L.board(v.lines,v.sec);
 if(!rows.length)return "请先输入脚本要点，一行一镜。";
 var total=rows.reduce(function(a,r){return a+r.sec},0);
 var text="共"+rows.length+"镜，预计总时长约"+total+"秒\n\n"+
  rows.map(function(r){return r.no+". ["+r.shot+"] "+r.visual+"（"+r.sec+"秒）"}).join("\n");
 var blob=new Blob(["\ufeff"+L.csv(rows)],{type:"text/csv;charset=utf-8"});
 return {text:text,downloads:[{name:"storyboard.csv",url:URL.createObjectURL(blob)}]};
};

var _origRun=L.run;
L.run=function(v,H,lang){if(lang!=='en')return _origRun(v,H,lang);
return (async function(){

var shots=["Wide","Medium","Close-up","Extreme close-up","Medium","Wide"];
var rows=(v.lines||"").split(/\n+/).map(function(s){return s.trim()}).filter(Boolean).map(function(line,i){
 return {no:i+1,shot:shots[i%shots.length],visual:line,line:"",sec:Math.max(1,+v.sec||4)}});
if(!rows.length)return "Enter script beats first, one per line.";
var total=rows.reduce(function(a,r){return a+r.sec},0);
var text=rows.length+" shots, estimated total about "+total+"s\n\n"+
 rows.map(function(r){return r.no+". ["+r.shot+"] "+r.visual+" ("+r.sec+"s)"}).join("\n");
var esc=function(s){return '"'+String(s).replace(/"/g,'""')+'"'};
var csv="Shot,Type,Visual,Line,Seconds\n"+rows.map(function(r){return [r.no,esc(r.shot),esc(r.visual),esc(r.line),r.sec].join(",")}).join("\n");
var blob=new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8"});
return {text:text,downloads:[{name:"storyboard.csv",url:URL.createObjectURL(blob)}]};

})();
};

if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
