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

L.run=function(v){var c=N(v.coffee,NaN),r=N(v.ratio,NaN);
 if(!isFinite(c)||c<=0||!isFinite(r)||r<5||r>25)return Z('粉量大于 0，粉水比建议 1:5 到 1:25','Positive dose; ratio between 1:5 and 1:25');
 var water=c*r;
 return Z('总注水约 ','Total water: ')+fmt(Math.round(water))+' g (ml)\n'+
  Z('闷蒸水量约 ','Bloom water: ')+fmt(Math.round(c*2))+' g'+Z('（粉量 2 倍）',' (2x dose)')+'\n'+
  Z('剩余分段注水 ','Remaining water: ')+fmt(Math.round(water-c*2))+' g'};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
