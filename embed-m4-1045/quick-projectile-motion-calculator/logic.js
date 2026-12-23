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

L.run=function(v){var s=N(v.speed,NaN),a=N(v.angle,NaN),g=9.8;
 if(!isFinite(s)||s<=0||!isFinite(a)||a<=0||a>=90)return Z('速度要大于 0，角度在 0-90 度之间','Speed must be positive; angle between 0 and 90 degrees');
 var rad=a*Math.PI/180,range=s*s*Math.sin(2*rad)/g;
 var height=Math.pow(s*Math.sin(rad),2)/(2*g),time=2*s*Math.sin(rad)/g;
 return Z('射程约 ','Range: ')+fmt(Math.round(range*1000)/1000)+' m\n'+
  Z('最大高度约 ','Max height: ')+fmt(Math.round(height*1000)/1000)+' m\n'+
  Z('飞行时间约 ','Flight time: ')+fmt(Math.round(time*1000)/1000)+' s'};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
