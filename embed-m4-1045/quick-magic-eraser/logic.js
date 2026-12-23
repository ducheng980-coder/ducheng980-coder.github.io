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

L.run=async function(v,H){
 var x=N(v.x,NaN),y=N(v.y,NaN),w=N(v.w,NaN),h=N(v.h,NaN);
 if(![x,y,w,h].every(isFinite)||x<0||y<0||w<1||h<1||x+w>100||y+h>100)
  return Z('区域百分比不对：左/上 0-100，宽/高至少 1，且不能超出图片',
           'Bad rectangle: left/top 0-100, width/height at least 1, must fit inside the image');
 if(!v.img)return Z('请先选择图片','Please choose an image first');
 var img=await H.loadImage(v.img);
 var scale=Math.min(1,1200/Math.max(img.width,img.height));
 var W=Math.max(1,Math.round(img.width*scale)),Hh=Math.max(1,Math.round(img.height*scale));
 var c=H.canvas(W,Hh),ctx=c.getContext('2d');ctx.drawImage(img,0,0,W,Hh);
 var id=ctx.getImageData(0,0,W,Hh),d=id.data;
 var x0=Math.floor(W*x/100),y0=Math.floor(Hh*y/100);
 var x1=Math.min(W,Math.ceil(W*(x+w)/100)),y1=Math.min(Hh,Math.ceil(Hh*(y+h)/100));
 var sr=0,sg=0,sb=0,cnt=0;
 function sample(px,py){if(px<0||py<0||px>=W||py>=Hh)return;
  var i=(py*W+px)*4;sr+=d[i];sg+=d[i+1];sb+=d[i+2];cnt++}
 for(var px=x0;px<x1;px++){sample(px,y0-1);sample(px,y1)}
 for(var py=y0;py<y1;py++){sample(x0-1,py);sample(x1,py)}
 if(cnt){sr/=cnt;sg/=cnt;sb/=cnt}
 for(var py2=y0;py2<y1;py2++)for(var px2=x0;px2<x1;px2++){
  var i2=(py2*W+px2)*4;d[i2]=sr;d[i2+1]=sg;d[i2+2]=sb}
 var iters=Math.min(300,Math.max(x1-x0,y1-y0)*2);
 for(var it=0;it<iters;it++){
  for(var py3=y0;py3<y1;py3++)for(var px3=x0;px3<x1;px3++){
   var i3=(py3*W+px3)*4;
   for(var ch=0;ch<3;ch++){
    var sum=0,n2=0;
    if(px3>0){sum+=d[i3-4+ch];n2++}
    if(px3<W-1){sum+=d[i3+4+ch];n2++}
    if(py3>0){sum+=d[i3-W*4+ch];n2++}
    if(py3<Hh-1){sum+=d[i3+W*4+ch];n2++}
    if(n2)d[i3+ch]=sum/n2}}}
 ctx.putImageData(id,0,0);
 var blob=await H.canvasBlob(c,'image/png');
 return {text:Z('已填充消除区域 ','Filled rectangle ')+
   (x1-x0)+'x'+(y1-y0)+Z(' 像素。纯色/渐变背景效果最好，复杂纹理会有涂抹感。',
   ' px. Works best on plain/gradient backgrounds; complex textures will look smeared.'),
  downloads:[{url:H.blobUrl(blob),name:'erased.png'}]}};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
