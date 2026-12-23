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

L.run=function(v){var h=N(v.h,NaN),r=N(v.riser,NaN),t=N(v.tread,NaN);
 if(!isFinite(h)||h<50||!isFinite(r)||r<10||r>25||!isFinite(t)||t<15||t>40)
  return Z('层高至少 50cm，每级高 10-25cm，踏面宽 15-40cm','Height at least 50cm; riser 10-25cm; tread 15-40cm');
 var steps=Math.max(2,Math.round(h/r)),actual=h/steps,run=(steps-1)*t;
 var ang=Math.atan(actual/t)*180/Math.PI;
 return Z('踏步级数 ','Steps: ')+steps+'\n'+Z('实际每级高 ','Actual riser: ')+fmt(Math.round(actual*100)/100)+' cm\n'+
  Z('踏面总长（不含平台）','Total run (excl. landing): ')+fmt(run)+' cm\n'+
  Z('坡度角约 ','Angle: ')+fmt(Math.round(ang*10)/10)+'°'};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
