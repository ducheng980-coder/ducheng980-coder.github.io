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

async function procImg(v,H,fn,name){
 if(!v.img)return Z('请先选择图片','Please choose an image first');
 var img=await H.loadImage(v.img);
 var sc=Math.min(1,1200/Math.max(img.width,img.height));
 var w=Math.max(1,Math.round(img.width*sc)),h=Math.max(1,Math.round(img.height*sc));
 var c=H.canvas(w,h),ctx=c.getContext('2d');ctx.drawImage(img,0,0,w,h);
 var id=ctx.getImageData(0,0,w,h);fn(id.data,w,h);ctx.putImageData(id,0,0);
 var blob=await H.canvasBlob(c,'image/png');
 return {text:Z('处理完成：'+w+'×'+h+'，点下方链接下载 PNG。','Done: '+w+'x'+h+'. Download the PNG below.'),
  downloads:[{url:H.blobUrl(blob),name:name}]}}
function clamp255(x){return x<0?0:x>255?255:x}

L.run=function(v,H){var sat=N(v.sat,140),bright=N(v.bright,105);
 if(sat<0||sat>300||bright<50||bright>150)
  return Z('饱和度或亮度超出范围','Saturation or brightness out of range');
 if(!v.img)return Z('请先选择图片','Please choose an image first');
 return procImg(v,H,function(d){var sf=sat/100,bf=bright/100;
  for(var i=0;i<d.length;i+=4){var r=d[i],g=d[i+1],b=d[i+2];
   var gray=0.299*r+0.587*g+0.114*b;
   d[i]=clamp255((gray+(r-gray)*sf)*bf);
   d[i+1]=clamp255((gray+(g-gray)*sf)*bf);
   d[i+2]=clamp255((gray+(b-gray)*sf)*bf)}},'color-enhanced.png')};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
