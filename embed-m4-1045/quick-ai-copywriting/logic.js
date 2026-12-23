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

L.run=function(v){var s=cap(v.txt).trim();
 if(!s)return Z('请粘贴文案','Please paste your copy');
 var mode=S(v.mode),out=s;
 if(CUR==='en'){
  if(mode==='shrink'){
   out=s.replace(/\b(very|really|just|actually|basically|literally)\s+/gi,'')
        .replace(/\s+/g,' ').trim();
  }else if(mode==='rewrite'){
   var mapEn=[[/\bgood\b/gi,'excellent'],[/\bcheap\b/gi,'affordable'],
    [/\bfast\b/gi,'swift'],[/\bimportant\b/gi,'key'],
    [/\bbuy\b/gi,'get'],[/\buse\b/gi,'adopt'],[/\blike\b/gi,'love']];
   mapEn.forEach(function(p){out=out.replace(p[0],p[1])});
  }else{
   var preEn=['Notably, ','More importantly, ','In other words, '];
   var partsEn=s.split(/(?<=[.!?])\s+/).filter(Boolean);
   out=partsEn.map(function(p,i){
    return (i===0?'':preEn[(i-1)%preEn.length])+
     (i===0?p:p.charAt(0).toLowerCase()+p.slice(1))}).join(' ');
   if(partsEn.length<2)out='Notably, '+s.charAt(0).toLowerCase()+s.slice(1);
  }
 }else{
  if(mode==='shrink'){
   var fillers=['非常','真的','其实','就是说','然后呢','可以说是','进行一个','的话'];
   fillers.forEach(function(f){out=out.split(f).join('')});
   out=out.replace(/([，。！？])\1+/g,'$1').replace(/\s+/g,'').trim();
  }else if(mode==='rewrite'){
   var mapZh=[['便宜','实惠'],['喜欢','喜爱'],['购买','选购'],['快速','迅速'],
    ['重要','关键'],['使用','采用'],['帮助','助力'],['现在','此刻'],
    ['非常','十分'],['好','出色']];
   mapZh.forEach(function(p){out=out.split(p[0]).join(p[1])});
  }else{
   var preZh=['值得一提的是，','更重要的是，','换句话说，'];
   var partsZh=s.split(/(?<=[。！？])/).filter(function(p){return p.trim()});
   out=partsZh.map(function(p,i){
    return (i===0?'':preZh[(i-1)%preZh.length])+p.trim()}).join('');
   if(partsZh.length<2)out='值得一提的是，'+s;
  }
 }
 return Z('原文 ','Original ')+s.length+Z(' 字 -> ',' chars -> ')+
  out.length+Z(' 字：\n\n',' chars:\n\n')+out};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
