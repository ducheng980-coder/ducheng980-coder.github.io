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

L.run=function(v){var chars=Array.from(S(v.txt).trim());if(!chars.length)return Z('请输入要练习的字','Enter characters');
 var rep=Math.min(30,Math.max(1,Math.floor(N(v.rep,6))));
 return chars.map(function(c){var cell='<span style="display:inline-block;width:56px;height:56px;border:1px solid #ccc;font-size:38px;text-align:center;line-height:56px;color:#e0e0e0">'+esc(c)+'</span>';
  return c+': '+cell.repeat(rep)}).join('\n')+'\n'+Z('保存为 .html 打开打印描红。','Save as .html and print to trace.')};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
