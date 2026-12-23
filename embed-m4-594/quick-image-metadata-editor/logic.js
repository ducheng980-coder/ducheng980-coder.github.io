(function(root){
"use strict";
var L={};

L.crc32=function(bytes){
 var table=L._crcTable;
 if(!table){table=[];for(var n=0;n<256;n++){var c=n;for(var k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;table[n]=c>>>0}L._crcTable=table}
 var crc=0xFFFFFFFF;
 for(var i=0;i<bytes.length;i++)crc=table[(crc^bytes[i])&0xFF]^(crc>>>8);
 return (crc^0xFFFFFFFF)>>>0;
};
L.pngTextChunk=function(keyword,text){
 var enc=new TextEncoder();
 var data=enc.encode(keyword+"\0"+text);
 var chunk=new Uint8Array(12+data.length);
 var dv=new DataView(chunk.buffer);
 dv.setUint32(0,data.length);
 chunk.set(enc.encode("tEXt"),4);
 chunk.set(data,8);
 dv.setUint32(8+data.length,L.crc32(chunk.slice(4,8+data.length)));
 return chunk;
};
L.insertPngText=function(bytes,pairs){
 if(bytes[0]!==0x89||bytes[1]!==0x50)throw new Error("不是PNG");
 // 插在IHDR之后（签名8 + IHDR块25 = 33）
 var pos=33,parts=[bytes.slice(0,pos)];
 pairs.forEach(function(p){if(p[1])parts.push(L.pngTextChunk(p[0],p[1]))});
 parts.push(bytes.slice(pos));
 var total=parts.reduce(function(a,p){return a+p.length},0);
 var out=new Uint8Array(total),o=0;
 parts.forEach(function(p){out.set(p,o);o+=p.length});
 return out;
};
L.run=async function(v,H){
 if(!v.file)return "请先选择图片。";
 var bytes=await H.bytes(v.file);
 var pairs=[["Title",v.title],["Author",v.author],["Keywords",v.keywords]];
 if(bytes[0]===0x89){
  var out=L.insertPngText(bytes,pairs);
  return {text:"已写入PNG文本块："+pairs.filter(function(p){return p[1]}).map(function(p){return p[0]+"="+p[1]}).join("；"),
   downloads:[{name:"with-metadata.png",url:H.blobUrl(new Blob([out],{type:"image/png"}))}]};
 }
 if(bytes[0]===0xFF&&bytes[1]===0xD8){
  var comment=new TextEncoder().encode(pairs.map(function(p){return p[0]+":"+p[1]}).join("; "));
  var seg=new Uint8Array(4+comment.length);
  seg[0]=0xFF;seg[1]=0xFE;seg[2]=(comment.length+2)>>8;seg[3]=(comment.length+2)&0xFF;
  seg.set(comment,4);
  var out2=new Uint8Array(2+seg.length+bytes.length-2);
  out2.set(bytes.slice(0,2),0);out2.set(seg,2);out2.set(bytes.slice(2),2+seg.length);
  return {text:"已写入JPEG注释段（COM）。如需清除原EXIF，请用600号EXIF查看器的清除功能。",
   downloads:[{name:"with-metadata.jpg",url:H.blobUrl(new Blob([out2],{type:"image/jpeg"}))}]};
 }
 return "只支持PNG或JPEG。";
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
