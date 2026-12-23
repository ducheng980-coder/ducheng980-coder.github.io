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

L.run=function(v){var a=Math.floor(Math.abs(N(v.a,NaN))),b=Math.floor(Math.abs(N(v.b,NaN)));
 if(!isFinite(a)||!isFinite(b)||a===0||b===0)return Z('请输入两个非零整数','Enter two non-zero integers');
 var x=a,y=b,steps=[];
 while(y){steps.push(x+' = '+y+' × '+Math.floor(x/y)+' + '+(x%y));var t=x%y;x=y;y=t}
 var g=x,l=a/g*b;
 return 'GCD('+a+', '+b+') = '+g+'\nLCM('+a+', '+b+') = '+l+'\n'+steps.join('\n')};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
