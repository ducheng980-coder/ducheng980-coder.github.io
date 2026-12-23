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

L.run=function(v){var m=S(v.date).trim().match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
 if(!m)return Z('请输入 yyyy-mm-dd 格式日期','Enter a date as yyyy-mm-dd');
 var y=+m[1],mo=+m[2],d=+m[3];
 var dt=new Date(Date.UTC(y,mo-1,d));
 if(dt.getUTCFullYear()!==y||dt.getUTCMonth()!==mo-1||dt.getUTCDate()!==d)
  return Z('日期不存在','That date does not exist');
 var dig='零壹贰叁肆伍陆柒捌玖';
 function md(n){if(n<10)return '零'+dig[n];
  if(n<20)return '壹拾'+(n%10?dig[n%10]:'');
  return dig[Math.floor(n/10)]+'拾'+(n%10?dig[n%10]:'')}
 var zh=m[1].split('').map(function(c){return dig[+c]}).join('')+'年'+md(mo)+'月'+md(d)+'日';
 var months=['January','February','March','April','May','June','July','August','September','October','November','December'];
 var en=months[mo-1]+' '+d+', '+y;
 return CUR==='en'?en:zh+'\n'+en};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
