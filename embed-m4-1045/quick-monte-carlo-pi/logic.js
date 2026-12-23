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

L.run=function(v,H){var n=Math.floor(N(v.n,10000));
 if(n<100||n>200000)return Z('点数范围 100-200000','Points range 100-200000');
 var s=(Math.floor(N(v.seed,42))>>>0)||1;
 function rnd(){s=(s*1664525+1013904223)>>>0;return s/4294967296}
 var inside=0,pts=[];
 for(var i=0;i<n;i++){var x=rnd()*2-1,y=rnd()*2-1;
  if(x*x+y*y<=1)inside++;if(pts.length<3000)pts.push([x,y])}
 var pi=4*inside/n;
 var text=Z('点数 ','Points ')+n+Z('，圆内 ','; inside ')+inside+
  '\nπ ≈ '+fmt(pi)+Z('（真值 3.1415926536，误差 ',' (true 3.1415926536, error ')+
  fmt(Math.abs(pi-Math.PI))+')';
 if(H&&H.canvas){var c=H.canvas(360,360),ctx=c.getContext('2d');
  ctx.strokeStyle='#0f766e';ctx.beginPath();ctx.arc(180,180,178,0,7);ctx.stroke();
  pts.forEach(function(p){ctx.fillStyle=(p[0]*p[0]+p[1]*p[1]<=1)?'#0f766e':'#f59e0b';
   ctx.fillRect(180+p[0]*178,180+p[1]*178,2,2)})}
 return text};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
