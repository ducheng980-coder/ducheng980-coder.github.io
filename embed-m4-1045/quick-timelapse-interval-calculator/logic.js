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

L.run=function(v){var real=N(v.real,NaN),clip=N(v.clip,NaN),fps=N(v.fps,NaN);
 if(!isFinite(real)||real<=0||!isFinite(clip)||clip<=0||!isFinite(fps)||fps<=0)
  return Z('时长和帧率都要大于 0','Durations and frame rate must be positive');
 var frames=Math.round(clip*fps),interval=real*60/frames;
 return Z('总张数 ','Frames needed: ')+frames+'\n'+
  Z('拍摄间隔约 ','Interval: ')+fmt(Math.round(interval*100)/100)+Z(' 秒/张',' s per frame')+'\n'+
  Z('加速倍数约 ','Speed-up: ')+fmt(Math.round(real*60/clip))+'x'};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
