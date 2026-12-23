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

L.run=function(v){var d=N(v.d,NaN),len=N(v.len,NaN),c=Math.round(N(v.count,NaN));
 if(!isFinite(d)||d<=0||!isFinite(len)||len<=0||!isFinite(c)||c<1)return Z('请输入大于 0 的直径、长度和根数','Enter positive diameter, length and count');
 var vol=0.7854*len*Math.pow(d+0.45*len+0.2,2)/10000;
 return Z('单根材积约 ','Volume per log: ')+fmt(Math.round(vol*10000)/10000)+' m³\n'+
  Z('总材积约 ','Total volume: ')+fmt(Math.round(vol*c*10000)/10000)+' m³ ('+c+Z(' 根）',' logs)')};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
