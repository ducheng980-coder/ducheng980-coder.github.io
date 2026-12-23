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

L.run=function(v){var x1=N(v.x1,NaN),y1=N(v.y1,NaN),x2=N(v.x2,NaN),y2=N(v.y2,NaN);
 if(![x1,y1,x2,y2].every(isFinite))return Z('请输入四个数值','Enter four numbers');
 if(x1<0||x1>1||x2<0||x2>1)return Z('x1、x2 必须在 0-1 之间','x1 and x2 must be within 0-1');
 function pt(t){var u=1-t;
  return [3*u*u*t*x1+3*u*t*t*x2+t*t*t,3*u*u*t*y1+3*u*t*t*y2+t*t*t]}
 var samples=[];
 for(var i=0;i<=4;i++){var p=pt(i/4);samples.push('t='+(i/4)+' x='+fmt(p[0])+' y='+fmt(p[1]))}
 return 'transition-timing-function: cubic-bezier('+fmt(x1)+', '+fmt(y1)+', '+fmt(x2)+', '+fmt(y2)+');\n'+
  Z('曲线采样：\n','Curve samples:\n')+samples.join('\n')};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
