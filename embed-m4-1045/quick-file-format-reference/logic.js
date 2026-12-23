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

var D=[['png','89 50 4E 47','image/png'],['jpg','FF D8 FF','image/jpeg'],
 ['gif','47 49 46 38','image/gif'],['webp','52 49 46 46 .. 57 45 42 50','image/webp'],
 ['pdf','25 50 44 46 (%PDF)','application/pdf'],['zip','50 4B 03 04','application/zip'],
 ['gz','1F 8B','application/gzip'],['mp3','49 44 33 / FF FB','audio/mpeg'],
 ['mp4','66 74 79 70 (ftyp)','video/mp4'],['wav','52 49 46 46 .. 57 41 56 45','audio/wav'],
 ['exe','4D 5A (MZ)','application/octet-stream'],['json','-','application/json'],
 ['csv','-','text/csv'],['md','-','text/markdown'],['svg','3C 73 76 67 (<svg)','image/svg+xml'],
 ['docx/xlsx/pptx','50 4B 03 04 (zip)','application/vnd.openxmlformats-officedocument']];
L.run=function(v){var kw=S(v.kw).trim().toLowerCase().replace(/^\./,'');
 var out=D.filter(function(r){return !kw||r.join(' ').toLowerCase().indexOf(kw)>=0});
 if(!out.length)return Z('表中无此格式','Not in this table');
 return out.map(function(r){return '.'+r[0]+'  Magic: '+r[1]+'  MIME: '+r[2]}).join('\n')};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
