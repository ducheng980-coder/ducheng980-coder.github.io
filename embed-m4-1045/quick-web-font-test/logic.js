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

var STACKS=[['系统默认','System default','system-ui,sans-serif'],['宋体/衬线','Serif','Georgia,"Songti SC","SimSun",serif'],['黑体/无衬线','Sans','"PingFang SC","Microsoft YaHei",Arial,sans-serif'],['楷体','Kaiti','KaiTi,"Kaiti SC",serif'],['等宽','Monospace','ui-monospace,Consolas,monospace']];
L.run=function(v){var t=S(v.txt)||'Preview',sz=Math.min(96,Math.max(10,N(v.size,28)));
 return STACKS.map(function(s){return (CUR==='en'?s[1]:s[0])+': font-family:'+s[2]+'; font-size:'+sz+'px;  /* '+t+' */'}).join('\n')+'\n'+Z('把上面 font-family 贴到你的页面即可对比效果。','Paste a font-family above into your page to compare.')};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
