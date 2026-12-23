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

L.run=function(v){var c1=N(v.c1,NaN),c2=N(v.c2,NaN),v2=N(v.v2,NaN);
 if(!isFinite(c1)||c1<=0||!isFinite(c2)||c2<=0||!isFinite(v2)||v2<=0)
  return Z('浓度与体积都要大于 0','Concentrations and volume must be positive');
 if(c2>=c1)return Z('目标浓度要低于原液浓度，稀释才能做到','Target must be below stock concentration to dilute');
 var v1=c2*v2/c1;
 return Z('取原液 ','Stock needed: ')+fmt(Math.round(v1*100)/100)+' mL\n'+
  Z('加溶剂至 ','Add solvent to: ')+fmt(v2)+' mL ('+Z('约加 ','about ')+fmt(Math.round((v2-v1)*100)/100)+' mL)'};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
