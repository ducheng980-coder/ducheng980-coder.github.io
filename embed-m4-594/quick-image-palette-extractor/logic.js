(function(root){
"use strict";
var L={};

L.palette=function(pixels,count){
 var buckets={};
 for(var i=0;i<pixels.length;i+=4){
  if(pixels[i+3]<128)continue;
  var r=pixels[i]>>4,g=pixels[i+1]>>4,b=pixels[i+2]>>4;
  var key=(r<<8)|(g<<4)|b;
  if(!buckets[key])buckets[key]={r:0,g:0,b:0,n:0};
  var bk=buckets[key];bk.r+=pixels[i];bk.g+=pixels[i+1];bk.b+=pixels[i+2];bk.n++;
 }
 return Object.values(buckets).sort(function(a,b){return b.n-a.n})
  .slice(0,Math.max(1,Math.min(16,+count||6)))
  .map(function(bk){
   var r=Math.round(bk.r/bk.n),g=Math.round(bk.g/bk.n),b=Math.round(bk.b/bk.n);
   var hex="#"+[r,g,b].map(function(x){return x.toString(16).padStart(2,"0")}).join("").toUpperCase();
   return {hex:hex,rgb:"rgb("+r+","+g+","+b+")",n:bk.n};
  });
};
L.run=async function(v,H){
 if(!v.file)return "请先选择图片。";
 var img=await H.loadImage(v.file);
 var scale=Math.min(1,200/Math.max(img.width,img.height));
 var w=Math.max(1,Math.round(img.width*scale)),h=Math.max(1,Math.round(img.height*scale));
 var c=H.canvas(w,h),ctx=c.getContext("2d");ctx.drawImage(img,0,0,w,h);
 var data=ctx.getImageData(0,0,w,h).data;
 var pal=L.palette(data,v.count);
 var total=pal.reduce(function(a,p){return a+p.n},0)||1;
 return "调色板（主色调按占比排序）：\n"+pal.map(function(p,i){
  return (i+1)+". "+p.hex+"  "+p.rgb+"  约占采样"+(p.n/total*100).toFixed(1)+"%";
 }).join("\n")+"\n\nHEX清单："+pal.map(function(p){return p.hex}).join(" ");
};

var _origRun=L.run;
L.run=function(v,H,lang){if(lang!=='en')return _origRun(v,H,lang);
return (async function(){

var TR=[["请先选择视频文件。","Please choose a video file first."],["请先选择图片（可多选）。","Please choose images first (multiple allowed)."],
["请先选择照片。","Please choose a photo first."],["请先选择图片。","Please choose an image first."],["请选两张图片。","Please choose two images."],
["完成：","Done: "],["完成","Done "],["预览见上方画布。","Preview is on the canvas above."],["预览见上方。","Preview is above."],
["原文件","Original "],["字节"," bytes"],["调色板（主色调按占比排序）：","Color palette (dominant colors by share):"],["约占采样","about "],
["HEX清单：","HEX list: "],["本地暖色调上色（非AI模型），强度","Local warm-tone colorizing (not an AI model), strength "],
["本地插值+锐化，非AI超分","local interpolation + sharpening, not AI super-resolution"],
["放大后像素过大（","Upscaled size too large ("],["），请选小一点的图或2倍。","), choose a smaller image or 2x."],
["对比区域","Compared area "],["（取两图交集），差异像素"," (intersection of both), differing pixels "],
["，占比",", ratio "],["%。红色为差异处，灰色为相同处。","%. Red marks differences, gray marks identical areas."],
["已写入PNG文本块：","PNG text chunks written: "],["已写入JPEG注释段","JPEG comment segment written"],
["浏览器无法解码该文件（可能是AVIF解码不支持或文件损坏）。","The browser cannot decode this file (AVIF may be unsupported or the file is damaged)."],
["当前浏览器不支持编码为","This browser cannot encode "],["（实际得到"," (got "],["）。请换JPG/PNG/WebP，或用Chrome新版再试AVIF。", "). Try JPG/PNG/WebP, or a recent Chrome for AVIF."],
["共","Total "],["张，新文件名："," files, new names:"],["点下方链接逐张下载（浏览器可能询问是否允许多文件下载）。","Use the links below to download each file (the browser may ask about multiple downloads)."],
["故障风文字图，","glitch text image, "],["渐变文字图","gradient text image "],["CSS代码（网页里用）：","CSS code (for web pages):"],
["CSS代码：","CSS code:"],["预览见上方画布。","Preview is on the canvas above."],
["说明：浏览器本地转码输出WebM；需要MP4请再用剪辑软件转换。","Note: local browser transcoding outputs WebM; convert with an editor if you need MP4."],
["，原文件",", original "],["条字幕，输出WebM "," subtitles burned in, output WebM "],["烧录","Burned "],
["ICO含","ICO with sizes "],["共6个尺寸，"," (6 sizes), "],["字节。原图按居中裁剪为正方形。"," bytes. The image is center-cropped to a square."],
["不支持的图片格式，请用PNG或JPEG。","Unsupported image format; use PNG or JPEG."],
["坐标格式应为 经度,纬度","Coordinates must be longitude,latitude"]];
var tr=function(s){TR.forEach(function(p){s=s.split(p[0]).join(p[1])});return s};
var r=await _origRun(v,H,lang);
if(typeof r==="string")return tr(r);
if(r&&r.text)r.text=tr(r.text);
return r;

})();
};

if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
