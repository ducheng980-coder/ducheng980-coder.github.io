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

L.run=function(v){var a=Math.floor(N(v.a)),b=Math.floor(N(v.b)),r;
 if(v.op==='and')r=a&b;else if(v.op==='or')r=a|b;else if(v.op==='xor')r=a^b;
 else if(v.op==='shl')r=a<<Math.min(30,Math.max(0,b));else r=a>>Math.min(30,Math.max(0,b));
 return Z('十进制 ','Decimal ')+r+'\n'+Z('二进制 ','Binary ')+(r>>>0).toString(2)+'\n'+Z('十六进制 ','Hex 0x')+(r>>>0).toString(16)};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
