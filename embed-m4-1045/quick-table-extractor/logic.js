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

function parseDelimited(s,sep){
 if(sep==='tab')return lines(s).map(function(l){return l.split('\t')});
 if(sep==='space')return lines(s).map(function(l){
  return l.trim().split(/\s{2,}|\t/)});
 var rows=[],row=[],cell='',inQ=false;
 for(var i=0;i<s.length;i++){var ch=s[i];
  if(inQ){if(ch==='"'){if(s[i+1]==='"'){cell+='"';i++}else inQ=false}else cell+=ch}
  else if(ch==='"')inQ=true;
  else if(ch===sep){row.push(cell);cell=''}
  else if(ch==='\n'){row.push(cell);rows.push(row);row=[];cell=''}
  else if(ch!=='\r')cell+=ch}
 row.push(cell);rows.push(row);
 return rows}
L.run=function(v){var s=cap(v.txt).replace(/\r\n/g,'\n').trim();
 if(!s)return Z('请粘贴表格文本','Please paste table text');
 var sep=S(v.sep);
 if(sep==='auto'){
  sep=s.indexOf('\t')>=0?'tab':s.indexOf(',')>=0?'comma':
      s.indexOf(';')>=0?'semicolon':'space'}
 var rows=parseDelimited(s,sep==='comma'?',':sep==='semicolon'?';':sep)
  .map(function(r){return r.map(function(c){return c.trim()})})
  .filter(function(r){return r.some(function(c){return c!==''})});
 if(!rows.length)return Z('没解析出表格行','No table rows parsed');
 var cols=Math.max.apply(null,rows.map(function(r){return r.length}));
 rows.forEach(function(r){while(r.length<cols)r.push('')});
 var outFmt=S(v.out),text;
 if(outFmt==='md'){
  text='| '+rows[0].join(' | ')+' |\n| '+
   rows[0].map(function(){return '---'}).join(' | ')+' |'+
   (rows.length>1?'\n'+rows.slice(1).map(function(r){
     return '| '+r.join(' | ')+' |'}).join('\n'):'');
 }else if(outFmt==='tsv'){
  text=rows.map(function(r){return r.join('\t')}).join('\n');
 }else{
  text=rows.map(function(r){return r.map(function(c){
   return /[",\n]/.test(c)?'"'+c.replace(/"/g,'""')+'"':c}).join(',')}).join('\n');
 }
 var ext=outFmt==='md'?'md':outFmt==='tsv'?'tsv':'csv';
 var blob=new Blob(['\ufeff'+text],
  {type:'text/plain;charset=utf-8'});
 return {text:Z('已提取 ','Extracted ')+rows.length+Z(' 行 x ',' rows x ')+cols+
   Z(' 列：\n',' cols:\n')+text,
  downloads:[{url:URL.createObjectURL(blob),name:'table.'+ext}]}};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
