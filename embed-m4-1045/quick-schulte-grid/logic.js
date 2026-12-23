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

L.run=function(v,H){var size=Math.floor(N(v.size,5));
 if(size<3||size>7)return Z('边长范围 3-7','Size range 3-7');
 var nums=[];for(var i=1;i<=size*size;i++)nums.push(i);
 var s=(Math.floor(N(v.seed,11))>>>0)||1;
 function rnd(){s=(s*1664525+1013904223)>>>0;return s/4294967296}
 for(var j=nums.length-1;j>0;j--){var k=Math.floor(rnd()*(j+1));
  var t=nums[j];nums[j]=nums[k];nums[k]=t}
 var rows=[];
 for(var y=0;y<size;y++)rows.push(nums.slice(y*size,(y+1)*size)
  .map(function(n){return ('  '+n).slice(-3)}).join(' '));
 if(H&&H.canvas){var cell=64,c=H.canvas(size*cell,size*cell),ctx=c.getContext('2d');
  ctx.font='28px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
  for(var yy=0;yy<size;yy++)for(var xx=0;xx<size;xx++){
   ctx.strokeStyle='#cbd5e1';ctx.strokeRect(xx*cell,yy*cell,cell,cell);
   ctx.fillStyle='#222';ctx.fillText(String(nums[yy*size+xx]),xx*cell+cell/2,yy*cell+cell/2)}}
 return Z('从 1 按顺序找到 '+size*size+'，自己计时。\n','Find 1 to '+size*size+' in order; time yourself.\n')+
  rows.join('\n')};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
