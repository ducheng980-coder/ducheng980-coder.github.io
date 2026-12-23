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

L.run=async function(v,H){var gap=Math.max(0,Math.floor(N(v.gap,0)));
 var files=v.imgs||[];
 if(!files.length)return Z('请先选择多张图片','Please choose images first');
 var imgs=[];for(var i=0;i<files.length;i++)imgs.push(await H.loadImage(files[i]));
 var w=0,h=0;imgs.forEach(function(im,idx){w=Math.max(w,im.width);h+=im.height+(idx?gap:0)});
 var c=H.canvas(w,h),ctx=c.getContext('2d');var y=0,css=[];
 imgs.forEach(function(im,idx){ctx.drawImage(im,0,y);
  var name=S(files[idx].name||('img'+idx)).replace(/\.[^.]+$/,'').replace(/[^a-zA-Z0-9_-]/g,'-');
  css.push('.icon-'+name+'{width:'+im.width+'px;height:'+im.height+'px;background:url(sprite.png) 0 -'+y+'px no-repeat}');
  y+=im.height+gap});
 var blob=await H.canvasBlob(c,'image/png');
 return {text:Z('精灵图 '+w+'×'+h+'，CSS 如下：\n','Sprite '+w+'x'+h+', CSS:\n')+css.join('\n'),
  downloads:[{url:H.blobUrl(blob),name:'sprite.png'}]}};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
