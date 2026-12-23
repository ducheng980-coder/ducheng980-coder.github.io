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

L.run=function(v){var url=S(v.url).trim();
 if(!/^https?:\/\/[^\s"'<>]+$/.test(url))return Z('请输入合法的 http(s) 网址','Enter a valid http(s) URL');
 var c=v.code==='302'?'302':'301';
 return '// JavaScript\nlocation.replace('+JSON.stringify(url)+');\n\n'+
  '<?php\nheader("Location: '+url+'", true, '+c+');\nexit;\n\n'+
  '# Python (Flask)\nfrom flask import redirect\nreturn redirect('+JSON.stringify(url)+', code='+c+')\n\n'+
  '# Apache (.htaccess)\nRedirect '+c+' /old '+url+'\n\n'+
  '# Nginx\nreturn '+c+' '+url+';'};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
