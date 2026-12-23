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

L.run=function(v){var sql=cap(v.sql).trim();if(!sql)return Z('请粘贴 SQL','Paste SQL');
 var m=sql.match(/\b(?:from|into|update|table)\s+[`"\[]?([A-Za-z0-9_]+)/i);
 var verb=(sql.match(/^\s*([A-Za-z]+)/)||[])[1]||'SQL';
 var name=verb.toUpperCase()+(m?' '+m[1]:'');
 var col={info:{name:'SQL Collection',schema:'https://schema.getpostman.com/json/collection/v2.1.0/collection.json'},
  item:[{name:name,request:{method:'POST',
   header:[{key:'Content-Type',value:'application/json'}],
   url:S(v.url).trim()||'https://example.com/api/sql',
   body:{mode:'raw',raw:JSON.stringify({sql:sql})}}}]};
 return JSON.stringify(col,null,2)};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
