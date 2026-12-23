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

L.run=function(v){
 var authors=S(v.authors).trim().replace(/[.。]+$/,'');
 var title=S(v.title).trim(),source=S(v.source).trim();
 var year=S(v.year).trim(),vp=S(v.volpages).trim(),doi=S(v.doi).trim();
 if(!authors||!title)return Z('请填写作者和题名','Please fill in authors and title');
 var m=vp.match(/^(\d+)(?:\((\d+)\))?(?::(.+))?$/);
 var vol=m?m[1]:'',issue=m&&m[2]?m[2]:'',pages=m&&m[3]?m[3].trim():'';
 var style=S(v.style),type=S(v.type),out='';
 if(style==='apa'){
  out=authors+' ('+year+'). '+title+'.';
  if(type==='journal'){
   out+=' '+source+(vol?', '+vol+(issue?'('+issue+')':''):'')+(pages?', '+pages:'')+'.';
   if(doi)out+=' https://doi.org/'+doi.replace(/^https?:\/\/doi\.org\//,'');
  }else if(type==='book'){out+=' '+source+'.'}
  else{out+=' ['+Z('学位论文','Thesis')+', '+source+'].';
   if(doi)out+=' '+doi}
 }else if(style==='mla'){
  out=authors+'. "'+title+'."';
  if(type==='journal'){
   out+=' '+source+(vol?', vol. '+vol:'')+(issue?', no. '+issue:'')+
    (year?', '+year:'')+(pages?', pp. '+pages:'')+'.';
   if(doi)out+=' doi:'+doi.replace(/^https?:\/\/doi\.org\//,'')+'.';
  }else if(type==='book'){out+=' '+source+', '+year+'.'}
  else{out+=' '+year+'. '+source+', '+Z('学位论文','thesis')+'.'}
 }else{
  var mark=type==='journal'?'[J]':type==='book'?'[M]':'[D]';
  out=authors+'. '+title+mark+'. '+source;
  if(type==='journal'){
   out+=', '+year+(vol?', '+vol+(issue?'('+issue+')':''):'')+(pages+''?':'+pages:'')+'.';
   if(doi)out+=' DOI:'+doi.replace(/^https?:\/\/doi\.org\//,'')+'.';
  }else{out+=', '+year+'.';if(doi)out+=' '+doi}
 }
 return out};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
