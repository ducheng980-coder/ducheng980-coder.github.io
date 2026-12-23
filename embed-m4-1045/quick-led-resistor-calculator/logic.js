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

L.run=function(v){var vs=N(v.vs,NaN),vf=N(v.vf,NaN),ma=N(v.ma,NaN);
 if(!isFinite(vs)||!isFinite(vf)||!isFinite(ma)||ma<=0)return Z('请输入电压和大于 0 的电流','Enter voltages and a positive current');
 if(vs<=vf)return Z('电源电压要高于 LED 压降','Supply voltage must exceed LED forward voltage');
 var i=ma/1000,r=(vs-vf)/i,p=i*i*r;
 return Z('限流电阻 ','Resistor: ')+fmt(Math.round(r*10)/10)+' Ω\n'+
  Z('电阻功耗 ','Resistor power: ')+fmt(Math.round(p*1000)/1000)+' W'+
  Z('（建议选额定功率至少两倍的电阻）',' (choose a rating at least 2x this)')};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
