(function(root){
"use strict";
var L={};

L.DATA=[
 ["夏",-2070,-1600],["商",-1600,-1046],["西周",-1046,-771],["东周",-770,-256],
 ["秦",-221,-207],["西汉",-202,9],["新莽",9,23],["东汉",25,220],["三国",220,280],
 ["西晋",265,316],["东晋",317,420],["南北朝",420,589],["隋",581,618],["唐",618,907],
 ["五代十国",907,979],["北宋",960,1127],["南宋",1127,1279],["辽",907,1125],["金",1115,1234],
 ["元",1271,1368],["明",1368,1644],["清",1644,1912],["中华民国",1912,1949],["中华人民共和国",1949,9999]];
L.byYear=function(y){
 return L.DATA.filter(function(d){return y>=d[1]&&y<d[2]});
};
L.fmt=function(y){return y<0?"公元前"+(-y)+"年":y===9999?"今":y+"年"};
L.run=function(v){
 var q=(v.q||"").trim();
 if(/^-?\d+$/.test(q)){
  var rows=L.byYear(+q);
  if(!rows.length)return q+"年不在主要朝代表内（可能是朝代间隙或年份超出）。";
  return L.fmt(+q)+"属于："+rows.map(function(d){
   return d[0]+"（"+L.fmt(d[1])+"—"+L.fmt(d[2])+"）"}).join("、")+
   (rows.length>1?"\n注：该年多个政权并存。":"");
 }
 var rows=L.DATA.filter(function(d){return d[0].indexOf(q)>=0});
 if(!rows.length)return "没找到朝代「"+q+"」。";
 return rows.map(function(d){return d[0]+"："+L.fmt(d[1])+"—"+L.fmt(d[2])+
  "（约"+(d[2]===9999?"至今":(d[2]-d[1])+"年")+"）"}).join("\n");
};

var _origRun=L.run;
L.run=function(v,H,lang){if(lang!=='en')return _origRun(v,H,lang);
return (async function(){

var EN=["Xia","Shang","Western Zhou","Eastern Zhou","Qin","Western Han","Xin","Eastern Han","Three Kingdoms",
"Western Jin","Eastern Jin","Northern and Southern Dynasties","Sui","Tang","Five Dynasties and Ten Kingdoms",
"Northern Song","Southern Song","Liao","Jin","Yuan","Ming","Qing","Republic of China","People's Republic of China"];
var fmt=function(y){return y<0?(-y)+" BC":y===9999?"present":String(y)};
var q=(v.q||"").trim();
if(/^-?\d+$/.test(q)){
 var rows=L.byYear(+q);
 if(!rows.length)return q+" is not in the main dynasty table (possibly a gap between dynasties or out of range).";
 return fmt(+q)+" belongs to: "+rows.map(function(d){
  return EN[L.DATA.indexOf(d)]+" ("+fmt(d[1])+"-"+fmt(d[2])+")"}).join(", ")+
  (rows.length>1?"\nNote: multiple regimes coexisted in this year.":"");
}
var rows=L.DATA.filter(function(d,i){return EN[i].toLowerCase().indexOf(q.toLowerCase())>=0});
if(!rows.length)return "No dynasty matching \""+q+"\". Try a year such as 618, or a name such as Tang.";
return rows.map(function(d){return EN[L.DATA.indexOf(d)]+": "+fmt(d[1])+"-"+fmt(d[2])+
 " (about "+(d[2]===9999?"to present":(d[2]-d[1])+" years")+")"}).join("\n");

})();
};

if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
