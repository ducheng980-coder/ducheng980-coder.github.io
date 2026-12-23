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

L.run=function(v){var cams=N(v.cams,NaN),mbps=N(v.mbps,NaN),hours=N(v.hours,NaN),days=N(v.days,NaN),motion=N(v.motion,100);
 if(!isFinite(cams)||cams<1||!isFinite(mbps)||mbps<=0||!isFinite(hours)||hours<=0||hours>24||!isFinite(days)||days<=0||motion<=0||motion>100)
  return Z('路数至少 1，码率大于 0，每天不超过 24 小时','At least 1 camera; positive bitrate; at most 24h per day');
 var gb=cams*mbps/8*hours*3600*days*(motion/100)/1000;
 return Z('约需存储 ','Storage needed: ')+fmt(Math.round(gb))+' GB ('+fmt(Math.round(gb/1000*100)/100)+' TB)\n'+
  Z('每天约 ','Per day: ')+fmt(Math.round(gb/days*10)/10)+' GB'};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
