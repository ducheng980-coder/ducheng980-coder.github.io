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

L.run=function(v){var gap=N(v.gap,12),items=Math.floor(N(v.items,4));
 if(gap<0||gap>100||items<1||items>24)return Z('间距或子项数超出范围','Gap or item count out of range');
 var kids='';for(var i=1;i<=items;i++)kids+='  <div class="item">'+i+'</div>\n';
 return '<div class="flex">\n'+kids+'</div>\n<style>\n.flex{display:flex;\n'+
  '  flex-direction: '+v.dir+';\n  justify-content: '+v.justify+';\n'+
  '  align-items: '+v.align+';\n  flex-wrap: '+v.wrap+';\n  gap: '+fmt(gap)+'px;}\n'+
  '.item{background:#0f766e;color:#fff;padding:16px 22px;border-radius:8px}\n</style>'};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
