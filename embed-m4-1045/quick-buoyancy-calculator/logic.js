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

L.run=function(v){var vol=N(v.vol,NaN),d=N(v.density,NaN),m=N(v.mass,0),g=9.8;
 if(!isFinite(vol)||vol<=0||!isFinite(d)||d<=0)return Z('体积和密度都要大于 0','Volume and density must be positive');
 var displaced=vol/1000*d,force=displaced*g;
 var out=Z('排开液体质量 ','Displaced mass: ')+fmt(Math.round(displaced*1000)/1000)+' kg\n'+
  Z('浮力约 ','Buoyant force: ')+fmt(Math.round(force*100)/100)+' N';
 if(m>0){var weight=m*g;
  out+='\n'+Z('物体重力 ','Object weight: ')+fmt(Math.round(weight*100)/100)+' N\n'+
   (force>weight?Z('浮力大于重力：会上浮','Buoyancy exceeds weight: it floats'):
    force<weight?Z('浮力小于重力：会下沉','Buoyancy below weight: it sinks'):
    Z('浮力等于重力：悬浮','Buoyancy equals weight: neutral'))}
 return out};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
