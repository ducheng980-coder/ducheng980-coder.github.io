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

L.run=function(v){var kw=N(v.kw,NaN),sun=N(v.sun,NaN),eff=N(v.eff,NaN),days=N(v.days,NaN);
 if(!isFinite(kw)||kw<=0||!isFinite(sun)||sun<=0||sun>12||!isFinite(eff)||eff<=0||eff>100||!isFinite(days)||days<=0)
  return Z('功率大于 0，日照 0-12 小时，效率 0-100%','Capacity positive; sun 0-12h; efficiency 0-100%');
 var daily=kw*sun*eff/100;
 return Z('日发电约 ','Daily yield: ')+fmt(Math.round(daily*100)/100)+' kWh\n'+
  Z('期间发电约 ','Period yield: ')+fmt(Math.round(daily*days*10)/10)+' kWh ('+fmt(days)+Z(' 天）',' days)')};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
