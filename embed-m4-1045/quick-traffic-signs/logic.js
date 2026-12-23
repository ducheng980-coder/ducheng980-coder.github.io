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

var D={warn:[['急弯路','Sharp bend ahead'],['陡坡','Steep slope'],['注意行人','Pedestrian crossing ahead'],['施工','Road work ahead'],['滑坡/落石','Falling rocks']],
ban:[['禁止通行','No entry for all'],['禁止驶入','Do not enter'],['限速','Speed limit'],['禁止停车','No parking'],['禁止鸣喇叭','No horn']],
guide:[['直行','Go straight'],['向左转弯','Turn left'],['人行横道','Crosswalk'],['停车场','Parking'],['公交专用道','Bus lane']]};
L.run=function(v){var rows=D[v.cat]||D.warn;var kw=S(v.kw).trim();
 if(kw)rows=rows.filter(function(r){return r[0].includes(kw)||r[1].toLowerCase().includes(kw.toLowerCase())});
 if(!rows.length)return Z('没有匹配的标志，换个关键词','No matching sign, try another keyword');
 return rows.map(function(r){return CUR==='en'?r[1]:r[0]+' — '+r[1]}).join('\n')};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
