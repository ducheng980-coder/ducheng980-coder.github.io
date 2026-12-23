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

L.run=function(v){var f=N(v.flour,NaN),w=N(v.water,NaN),s=N(v.salt,0),y=N(v.yeast,0);
 if(!isFinite(f)||f<=0||!isFinite(w)||w<0||s<0||y<0)return Z('面粉大于 0，其他重量不能为负','Flour must be positive; other weights cannot be negative');
 function pct(x){return fmt(Math.round(x/f*1000)/10)+'%'}
 return Z('含水量 ','Hydration: ')+pct(w)+'\n'+
  Z('盐 ','Salt: ')+pct(s)+'\n'+Z('酵母 ','Yeast: ')+pct(y)+'\n'+
  Z('面团总重 ','Total dough: ')+fmt(Math.round(f+w+s+y))+' g'};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
