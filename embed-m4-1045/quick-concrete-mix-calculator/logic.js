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

L.run=function(v){var vol=N(v.vol,NaN),w=N(v.waste,0);
 var mix={C20:[300,0.45,0.85,180],C25:[350,0.43,0.84,180],C30:[400,0.40,0.82,175]}[S(v.grade)]||[350,0.43,0.84,180];
 if(!isFinite(vol)||vol<=0||w<0||w>50)return Z('方量要大于 0，损耗在 0-50% 之间','Volume must be positive; waste 0-50%');
 var k=vol*(1+w/100),cem=mix[0]*k;
 return Z('水泥约 ','Cement: ')+fmt(Math.round(cem))+' kg ('+fmt(Math.ceil(cem/50))+Z(' 袋/50kg）',' bags of 50kg)')+'\n'+
  Z('砂约 ','Sand: ')+fmt(Math.round(mix[1]*k*100)/100)+' m³\n'+
  Z('石子约 ','Gravel: ')+fmt(Math.round(mix[2]*k*100)/100)+' m³\n'+
  Z('水约 ','Water: ')+fmt(Math.round(mix[3]*k))+' L'};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
