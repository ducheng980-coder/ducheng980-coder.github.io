(function(root){
"use strict";
var L={},CUR='zh';
function Z(a,b){return CUR==='en'?b:a}
function S(v){return v==null?'':String(v)}
function N(v,d){var x=parseFloat(v);return isFinite(x)?x:(d===undefined?0:d)}
function fmt(x){if(!isFinite(x))return String(x);var r=Math.round(x*1e6)/1e6;return String(r)}
function lines(s){return S(s).split(/\r?\n/)}
function esc(s){return S(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function needFile(f){if(!f)throw new Error(Z('请先选择文件','Please choose a file first'))}
function cap(s,n){s=S(s);if(s.length>(n||200000))throw new Error(Z('输入过长，上限 '+(n||200000)+' 字符','Input too long, limit '+(n||200000)+' chars'));return s}

L.run=function(v){var root=S(v.root).trim();
 if(!/^[A-Za-z_][A-Za-z0-9_.-]*$/.test(root))return Z('根标签不合法','Invalid root tag');
 var n=Math.floor(N(v.count,3));
 if(n<1||n>100)return Z('条数范围 1-100','Records range 1-100');
 var s=(Math.floor(N(v.seed,7))>>>0)||1;
 function rnd(){s=(s*1664525+1013904223)>>>0;return s/4294967296}
 var names=['tom','amy','leo','mia','sam','zoe'];
 var out='<?xml version="1.0" encoding="UTF-8"?>\n<'+root+'>\n';
 for(var i=0;i<n;i++)out+='  <item id="'+(i+1)+'"><name>'+
  esc(names[Math.floor(rnd()*names.length)])+'</name><age>'+(18+Math.floor(rnd()*50))+
  '</age><score>'+(Math.round(rnd()*1000)/10)+'</score></item>\n';
 return out+'</'+root+'>'};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
