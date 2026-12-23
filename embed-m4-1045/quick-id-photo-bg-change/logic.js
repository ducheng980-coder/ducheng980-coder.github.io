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

function hexRgb(hex){var n=parseInt(S(hex).replace('#',''),16);
 return [(n>>16)&255,(n>>8)&255,n&255]}
function replaceBg(d,w,h,target,tol){
 var pts=[[2,2],[w-3,2],[2,h-3],[w-3,h-3]],sr=0,sg=0,sb=0;
 pts.forEach(function(p){var x=Math.max(0,Math.min(w-1,p[0])),y=Math.max(0,Math.min(h-1,p[1]));
  var i=(y*w+x)*4;sr+=d[i];sg+=d[i+1];sb+=d[i+2]});
 sr/=4;sg/=4;sb/=4;var replaced=0;
 for(var i=0;i<d.length;i+=4){var dr=d[i]-sr,dg=d[i+1]-sg,db=d[i+2]-sb;
  if(Math.sqrt(dr*dr+dg*dg+db*db)<=tol){
   d[i]=target[0];d[i+1]=target[1];d[i+2]=target[2];replaced++}}
 return replaced}

L.run=async function(v,H){var tol=N(v.tol,NaN);
 if(!isFinite(tol)||tol<0||tol>200)return Z('容差要在 0 到 200 之间','Tolerance must be between 0 and 200');
 if(!v.img)return Z('请先选择证件照','Please choose an ID photo first');
 var img=await H.loadImage(v.img);
 var scale=Math.min(1,2048/Math.max(img.width,img.height));
 var w=Math.max(1,Math.round(img.width*scale)),h=Math.max(1,Math.round(img.height*scale));
 var c=H.canvas(w,h),ctx=c.getContext('2d');ctx.drawImage(img,0,0,w,h);
 var id=ctx.getImageData(0,0,w,h);
 var replaced=replaceBg(id.data,w,h,hexRgb(v.bg),tol);
 ctx.putImageData(id,0,0);
 var blob=await H.canvasBlob(c,'image/png');
 return {text:Z('换底完成 ','Background swapped ')+w+'x'+h+
   Z('，替换背景像素 ','; background pixels replaced ')+Math.round(replaced/(w*h)*100)+
   Z('%。若人物边缘被误换，请调小容差重试。','%. If edges were eaten, lower the tolerance and retry.'),
  downloads:[{url:H.blobUrl(blob),name:'id-photo-bg.png'}]}};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
