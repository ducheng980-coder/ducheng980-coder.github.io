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

L.run=function(v){var t=S(v.txt).trim();if(!t)return Z('请输入文字','Enter text');
 var m=S(v.color).trim().match(/^#?([0-9a-f]{6})$/i);
 if(!m)return Z('请输入 6 位 HEX','Enter a 6-digit HEX');
 var g=N(v.glow,18),size=N(v.size,48);
 if(g<0||g>80||size<10||size>200)return Z('参数超出范围','Parameter out of range');
 var c='#'+m[1].toLowerCase();
 var sh=[0.25,0.5,1,1.8].map(function(f){return '0 0 '+fmt(g*f)+'px '+c}).join(', ');
 return '<span class="neon">'+esc(t)+'</span>\n<style>\n.neon{font-size:'+fmt(size)+'px;color:#fff;\n'+
  '  text-shadow: '+sh+';}\n</style>'};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
