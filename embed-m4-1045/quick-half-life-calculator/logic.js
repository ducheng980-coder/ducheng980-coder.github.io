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

L.run=function(v){var a=N(v.init,NaN),h=N(v.half,NaN),t=N(v.elapsed,NaN);
 if(!isFinite(a)||a<=0||!isFinite(h)||h<=0||!isFinite(t)||t<0)
  return Z('初始量和半衰期要大于 0，经过时间不能为负','Initial amount and half-life must be positive; elapsed cannot be negative');
 var n=t/h,remain=a*Math.pow(0.5,n);
 return Z('经过 ','Elapsed: ')+fmt(Math.round(n*1000)/1000)+Z(' 个半衰期',' half-lives')+'\n'+
  Z('剩余约 ','Remaining: ')+fmt(Math.round(remain*10000)/10000)+' ('+fmt(Math.round(remain/a*10000)/100)+'%)\n'+
  Z('已衰变约 ','Decayed: ')+fmt(Math.round((a-remain)*10000)/10000)};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
