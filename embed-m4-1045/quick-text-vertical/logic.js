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

L.run=function(v){var s=cap(v.txt).replace(/\s+/g,'');
 if(!s)return Z('请输入文字','Enter text');
 var rows=Math.floor(N(v.rows,5));
 if(rows<1||rows>50)return Z('每列字数范围 1-50','Chars per column range 1-50');
 var chars=Array.from(s),cols=[];
 for(var i=0;i<chars.length;i+=rows)cols.push(chars.slice(i,i+rows));
 if(v.dir==='rtl')cols.reverse();
 var out=[];
 for(var y=0;y<rows;y++){var line=cols.map(function(c){return c[y]||'　'}).join(' ');
  if(line.trim())out.push(line)}
 return out.join('\n')};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
