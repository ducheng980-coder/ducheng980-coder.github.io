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

L.run=function(v){var w=N(v.w,300),h=N(v.h,200),d=N(v.dur,0.6);
 if(w<50||w>1200||h<50||h>1200||d<0||d>5)return Z('尺寸或时长超出范围','Size or duration out of range');
 return '<div class="flip"><div class="flip-inner">\n<div class="flip-front">'+esc(v.front)+'</div>\n'+
  '<div class="flip-back">'+esc(v.back)+'</div>\n</div></div>\n<style>\n'+
  '.flip{width:'+fmt(w)+'px;height:'+fmt(h)+'px;perspective:1000px}\n'+
  '.flip-inner{position:relative;width:100%;height:100%;transition:transform '+fmt(d)+'s;transform-style:preserve-3d}\n'+
  '.flip:hover .flip-inner{transform:rotateY(180deg)}\n'+
  '.flip-front,.flip-back{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;backface-visibility:hidden;border-radius:12px}\n'+
  '.flip-front{background:#0f766e;color:#fff}\n.flip-back{background:#f59e0b;color:#fff;transform:rotateY(180deg)}\n</style>'};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
