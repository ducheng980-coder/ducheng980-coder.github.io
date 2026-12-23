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

L.run=function(v){var t=S(v.txt).trim();if(!t)return Z('请输入文字','Enter text');
 var size=N(v.size,48);if(size<10||size>200)return Z('字号范围 10-200','Font size range 10-200');
 return '<span class="glitch" data-text="'+esc(t)+'">'+esc(t)+'</span>\n<style>\n'+
  '.glitch{position:relative;font-size:'+fmt(size)+'px;font-weight:700}\n'+
  '.glitch::before,.glitch::after{content:attr(data-text);position:absolute;left:0;top:0;width:100%;overflow:hidden}\n'+
  '.glitch::before{color:#f0f;transform:translate(-2px,0);clip-path:inset(20% 0 40% 0);animation:gl1 .8s infinite linear alternate}\n'+
  '.glitch::after{color:#0ff;transform:translate(2px,0);clip-path:inset(60% 0 10% 0);animation:gl2 .7s infinite linear alternate}\n'+
  '@keyframes gl1{from{clip-path:inset(10% 0 60% 0)}to{clip-path:inset(50% 0 20% 0)}}\n'+
  '@keyframes gl2{from{clip-path:inset(60% 0 10% 0)}to{clip-path:inset(20% 0 50% 0)}}\n</style>'};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
