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

L.run=function(v){var lm=N(v.lumens,NaN),a=N(v.area,NaN),t=N(v.target,NaN);
 if(!isFinite(lm)||lm<0||!isFinite(a)||a<=0)return Z('流明不能为负，面积要大于 0','Lumens cannot be negative; area must be positive');
 var out=Z('平均照度约 ','Average illuminance: ')+fmt(Math.round(lm/a*10)/10)+' lux';
 if(isFinite(t)&&t>0)out+='\n'+Z('达到 ','To reach ')+fmt(t)+' lux'+Z(' 约需 ',' needs about ')+fmt(Math.round(t*a))+' lm'+Z('（未计损耗）',' (before losses)');
 return out};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
