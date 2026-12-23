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

L.run=function(v){var f=N(v.focal,NaN),n=N(v.aperture,NaN),s=N(v.dist,NaN)*1000,c=parseFloat(v.format);
 if(!isFinite(f)||f<=0||!isFinite(n)||n<=0||!isFinite(s)||s<=f)
  return Z('焦距、光圈要大于 0，对焦距离要大于焦距','Focal length and aperture must be positive; focus distance beyond focal length');
 var h=f*f/(n*c)+f;
 var near=s*(h-f)/(h+s-2*f);
 var far=s>=h?Infinity:s*(h-f)/(h-s);
 function m(x){return isFinite(x)?fmt(Math.round(x/10)/100)+' m':Z('无穷远','infinity')}
 return Z('超焦距约 ','Hyperfocal: ')+m(h)+'\n'+
  Z('景深范围 ','Depth of field: ')+m(near)+' - '+m(far)+'\n'+
  Z('景深总长约 ','Total depth: ')+(isFinite(far)?m(far-near):Z('至无穷远','to infinity'))};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
