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

L.run=function(v){var nums=S(cap(v.txt)).split(/[\s,;，；]+/).filter(Boolean).map(Number).filter(isFinite);
 if(!nums.length)return Z('没有可计算的数值','No valid numbers');
 var sum=nums.reduce(function(a,b){return a+b},0);
 return Z('个数 ','Count ')+nums.length+'\n'+Z('总和 ','Sum ')+fmt(sum)+'\n'+Z('平均 ','Average ')+fmt(sum/nums.length)+'\n'+Z('最小 ','Min ')+fmt(Math.min.apply(null,nums))+'\n'+Z('最大 ','Max ')+fmt(Math.max.apply(null,nums))};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
