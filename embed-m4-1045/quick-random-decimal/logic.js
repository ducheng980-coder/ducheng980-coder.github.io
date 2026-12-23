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

L.run=function(v){var mn=N(v.min,NaN),mx=N(v.max,NaN),dec=Math.floor(N(v.dec,4)),n=Math.floor(N(v.count,10));
 if(!isFinite(mn)||!isFinite(mx)||mx<=mn)return Z('最大值须大于最小值','Max must exceed min');
 if(dec<0||dec>10||n<1||n>200)return Z('小数位或数量超出范围','Decimals or count out of range');
 var s=(Math.floor(N(v.seed,3))>>>0)||1;
 function rnd(){s=(s*1664525+1013904223)>>>0;return s/4294967296}
 var out=[];
 for(var i=0;i<n;i++)out.push((mn+rnd()*(mx-mn)).toFixed(dec));
 return out.join('\n')};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
