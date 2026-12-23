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

var D={S:['155-160','80-84','US 4 / EU 36'],M:['160-165','84-88','US 6 / EU 38'],L:['165-170','88-92','US 8 / EU 40'],XL:['170-175','92-96','US 10 / EU 42']};
L.run=function(v){var r=D[v.size]||D.M;
 return v.size+': '+Z('身高 ','Height ')+r[0]+' cm, '+Z('胸围 ','Bust ')+r[1]+' cm, '+r[2]+'\n'+Z('各品牌版型不同，以店铺尺码表为准。','Brands vary; follow the shop chart.')};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
