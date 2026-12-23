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

L.run=function(v){var f=N(v.freq,NaN),vs=N(v.vs,NaN),c=343;
 if(!isFinite(f)||f<=0||!isFinite(vs)||vs<0||vs>=c)
  return Z('频率要大于 0，声源速度要在 0-343 米/秒之间','Frequency must be positive; source speed 0-343 m/s');
 var heard=S(v.dir)==='away'?f*c/(c+vs):f*c/(c-vs);
 return Z('听到的频率约 ','Heard frequency: ')+fmt(Math.round(heard*10)/10)+' Hz\n'+
  Z('变化 ','Shift: ')+(heard>=f?'+':'')+fmt(Math.round((heard-f)*10)/10)+' Hz'};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
