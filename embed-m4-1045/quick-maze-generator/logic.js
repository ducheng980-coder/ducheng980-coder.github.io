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

L.run=async function(v,H){var cols=Math.floor(N(v.cols,15)),rows=Math.floor(N(v.rows,11));
 if(cols<3||cols>40||rows<3||rows>40)return Z('尺寸范围 3-40','Size range 3-40');
 var s=(Math.floor(N(v.seed,9))>>>0)||1;
 function rnd(){s=(s*1664525+1013904223)>>>0;return s/4294967296}
 var W=cols*2+1,Hh=rows*2+1,g=[];
 for(var y=0;y<Hh;y++){g.push([]);for(var x=0;x<W;x++)g[y].push('#')}
 var stack=[[0,0]];g[1][1]=' ';
 while(stack.length){var cur=stack[stack.length-1],cx=cur[0],cy=cur[1];
  var dirs=[[1,0],[-1,0],[0,1],[0,-1]].filter(function(d){
   var nx=cx+d[0],ny=cy+d[1];
   return nx>=0&&ny>=0&&nx<cols&&ny<rows&&g[ny*2+1][nx*2+1]==='#'});
  if(!dirs.length){stack.pop();continue}
  var d=dirs[Math.floor(rnd()*dirs.length)];
  g[cy*2+1+d[1]][cx*2+1+d[0]]=' ';g[(cy+d[1])*2+1][(cx+d[0])*2+1]=' ';
  stack.push([cx+d[0],cy+d[1]])}
 g[1][0]=' ';g[Hh-2][W-1]=' ';
 var text=g.map(function(r){return r.join('')}).join('\n');
 if(H&&H.canvas){var cell=18,c=H.canvas(W*cell,Hh*cell),ctx=c.getContext('2d');
  ctx.fillStyle='#fff';ctx.fillRect(0,0,W*cell,Hh*cell);ctx.fillStyle='#222';
  for(var yy=0;yy<Hh;yy++)for(var xx=0;xx<W;xx++)
   if(g[yy][xx]==='#')ctx.fillRect(xx*cell,yy*cell,cell,cell);
  var blob=await H.canvasBlob(c,'image/png');
  return {text:text,downloads:[{url:H.blobUrl(blob),name:'maze.png'}]}}
 return text};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
