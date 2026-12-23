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

var U=[["l", "升", "liters", 1], ["ml", "毫升", "milliliters", 0.001], ["m3", "立方米", "cubic meters", 1000], ["gal", "美制加仑", "US gallons", 3.785412], ["cup", "杯", "cups", 0.236588]];
L.run=function(v){var x=N(v.val,NaN);if(!isFinite(x))return Z('请输入数值','Enter a number');
 var from=U.find(function(u){return u[0]===v.unit})||U[0];var base=x*from[3];
 return U.map(function(u){return fmt(base/u[3])+' '+(CUR==='en'?u[2]:u[1])}).join('\n')};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
