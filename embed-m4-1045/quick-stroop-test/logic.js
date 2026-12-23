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

L.run=function(v){var n=Math.round(N(v.count,NaN));
 if(!isFinite(n)||n<5||n>50)return Z('数量要在 5 到 50 之间','Count must be between 5 and 50');
 var zh=['红','蓝','绿','黄','紫','橙'],en=['RED','BLUE','GREEN','YELLOW','PURPLE','ORANGE'];
 var out=[Z('请读出每个字的颜色，不要读字义：','Say each ink color, not the word:')];
 for(var i=0;i<n;i++){var w=Math.floor(Math.random()*6),c=Math.floor(Math.random()*6);
  if(c===w)c=(c+1)%6;
  out.push((i+1)+'. '+(CUR==='en'?en[w]:zh[w])+Z('（字色：',' (ink: ')+(CUR==='en'?en[c]:zh[c])+')')}
 return out.join('\n')};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
