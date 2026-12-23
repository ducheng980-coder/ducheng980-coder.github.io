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

L.run=async function(v,H){var q=N(v.quality,NaN);
 if(!isFinite(q)||q<10||q>100)
  return Z('质量要在 10 到 100 之间','Quality must be between 10 and 100');
 var files=v.imgs||[];
 if(!files.length)return Z('请先选择图片（可多选）','Please choose images (multiple allowed)');
 var fmt=v.fmt==='png'?'png':'jpeg',downloads=[],ok=0,fail=0;
 var list=files.slice(0,50);
 for(var i=0;i<list.length;i++){
  try{var img=await H.loadImage(list[i]);
   var c=H.canvas(img.width,img.height),ctx=c.getContext('2d');
   if(fmt==='jpeg'){ctx.fillStyle='#ffffff';ctx.fillRect(0,0,img.width,img.height)}
   ctx.drawImage(img,0,0);
   var blob=await H.canvasBlob(c,'image/'+fmt,fmt==='jpeg'?q/100:undefined);
   downloads.push({url:H.blobUrl(blob),
    name:'clean-'+(i+1)+'.'+(fmt==='png'?'png':'jpg')});ok++;
  }catch(e){fail++}}
 return {text:Z('已清除元数据 ','Metadata stripped from ')+ok+Z(' 张',' image(s)')+
   (fail?Z('，失败 ','; failed ')+fail:'')+
   (files.length>50?Z('（超过 50 张的部分已忽略）',' (files beyond 50 ignored)'):'')+
   Z('。重编码后 EXIF/GPS/拍摄参数不再保留。',
     '. EXIF/GPS/camera data are gone after re-encoding.'),
  downloads:downloads}};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
