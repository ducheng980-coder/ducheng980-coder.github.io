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

var P=[['G',1e9],['M',1e6],['k',1e3],['',1],['c',1e-2],['m',1e-3],['µ',1e-6],['n',1e-9]];
L.run=function(v){var x=N(v.val,NaN);if(!isFinite(x))return Z('请输入数值','Enter a number');
 var unit=S(v.unit).trim()||'';
 var from=P.find(function(p){return p[0]===(v.pre==='u'?'µ':v.pre)})||P[3];
 var base=x*from[1];
 return P.map(function(p){return fmt(base/p[1])+' '+p[0]+unit}).join('\n')};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
