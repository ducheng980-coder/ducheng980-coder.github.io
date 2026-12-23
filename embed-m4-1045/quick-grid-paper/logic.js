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

L.run=async function(v,H){var cols=Math.floor(N(v.cols,20)),rows=Math.floor(N(v.rows,28)),cell=N(v.cell,24);
 if(cols<2||cols>60||rows<2||rows>80||cell<6||cell>80)return Z('参数超出范围','Parameter out of range');
 var w=cols*cell,h=rows*cell,parts=[];
 if(v.style==='dot'){for(var y=0;y<=rows;y++)for(var x=0;x<=cols;x++)
   parts.push('<circle cx="'+x*cell+'" cy="'+y*cell+'" r="1.6" fill="#94a3b8"/>')}
 else if(v.style==='lines'){for(var y2=0;y2<=rows;y2++)
   parts.push('<line x1="0" y1="'+y2*cell+'" x2="'+w+'" y2="'+y2*cell+'" stroke="#cbd5e1"/>')}
 else{for(var x2=0;x2<=cols;x2++)parts.push('<line x1="'+x2*cell+'" y1="0" x2="'+x2*cell+'" y2="'+h+'" stroke="#cbd5e1"/>');
  for(var y3=0;y3<=rows;y3++)parts.push('<line x1="0" y1="'+y3*cell+'" x2="'+w+'" y2="'+y3*cell+'" stroke="#cbd5e1"/>')}
 var svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'">'+parts.join('')+'</svg>';
 var text=Z('格子纸 '+w+'×'+h+'px，SVG 代码：\n','Grid paper '+w+'x'+h+'px, SVG:\n')+svg;
 if(H&&H.canvas){var c=H.canvas(w,h),ctx=c.getContext('2d');
  ctx.fillStyle='#fff';ctx.fillRect(0,0,w,h);ctx.strokeStyle='#cbd5e1';ctx.fillStyle='#94a3b8';
  if(v.style==='dot'){for(var yy=0;yy<=rows;yy++)for(var xx=0;xx<=cols;xx++){
    ctx.beginPath();ctx.arc(xx*cell,yy*cell,1.6,0,7);ctx.fill()}}
  else{ctx.beginPath();
   if(v.style!=='lines')for(var xx2=0;xx2<=cols;xx2++){ctx.moveTo(xx2*cell,0);ctx.lineTo(xx2*cell,h)}
   for(var yy2=0;yy2<=rows;yy2++){ctx.moveTo(0,yy2*cell);ctx.lineTo(w,yy2*cell)}
   ctx.stroke()}
  var blob=await H.canvasBlob(c,'image/png');
  return {text:text,downloads:[{url:H.blobUrl(blob),name:'grid-paper.png'}]}}
 return text};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
