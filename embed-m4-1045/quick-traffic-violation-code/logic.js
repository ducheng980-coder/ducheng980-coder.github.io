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

var D=[['1344','超速 20% 以下','Speeding under 20%','记 3 分'],['1636','超速 50% 以上','Speeding over 50%','记 12 分'],['1208','闯红灯','Running a red light','记 6 分'],['1101','无证驾驶','Driving without a license','记 12 分'],['1039','不按规定车道行驶','Wrong lane','记 3 分'],['6033','违停','Illegal parking','记 0-3 分'],['1223','占用应急车道','Using emergency lane','记 6 分'],['1712','不系安全带','No seat belt','记 1 分']];
L.run=function(v){var kw=S(v.kw).trim();if(!kw)return Z('输入代码（如 1208）或关键词（如 闯红灯）','Enter a code (e.g. 1208) or keyword');
 var rows=D.filter(function(r){return r[0].includes(kw)||r[1].includes(kw)||r[2].toLowerCase().includes(kw.toLowerCase())});
 if(!rows.length)return Z('速查表里没有这一条，以交管 12123 查询为准','Not in this quick table; check the official app');
 return rows.map(function(r){return r[0]+' '+(CUR==='en'?r[2]:r[1])+' — '+(CUR==='en'?r[3].replace('记','').replace('分','points'):r[3])}).join('\n')};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
