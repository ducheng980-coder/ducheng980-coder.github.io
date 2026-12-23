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

L.run=function(v){var kw=S(v.kw).trim().toLowerCase();var out=[];
 if(kw){for(var c=32;c<127;c++){var ch=String.fromCharCode(c);
   var line=c+' '+ch+' 0x'+c.toString(16).toUpperCase()+' &#'+c+';';
   if(line.toLowerCase().indexOf(kw)>=0)out.push(line)}
  return out.length?out.join('\n'):Z('ASCII 表无匹配','No ASCII match')}
 var s=S(v.ch);if(!s)return Z('请输入一个字符','Enter a character');
 var ch=Array.from(s)[0];var cp=ch.codePointAt(0);
 var bytes=Array.from(new TextEncoder().encode(ch)).map(function(b){
  return '0x'+('0'+b.toString(16)).slice(-2).toUpperCase()}).join(' ');
 out.push(Z('字符 ','Char ')+ch);
 out.push(Z('码点 ','Code point ')+'U+'+cp.toString(16).toUpperCase());
 out.push(Z('十进制 ','Decimal ')+cp);
 out.push('HTML &#'+cp+';');
 out.push('UTF-8 '+bytes);
 if(cp<128)out.push('ASCII '+cp+' (0x'+cp.toString(16).toUpperCase()+')');
 return out.join('\n')};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
