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

function quantizeLevels(data,lr,lg,lb){var n=data.length/4,idx=new Uint8Array(n);
 for(var i=0;i<n;i++){var r=Math.round(Math.round(data[i*4]/255*(lr-1))*7/(lr-1));
  var g=Math.round(Math.round(data[i*4+1]/255*(lg-1))*7/(lg-1));
  var b=Math.round(Math.round(data[i*4+2]/255*(lb-1))*3/(lb-1));
  idx[i]=(r<<5)|(g<<2)|b}
 return idx}
function lzwEncode(idx,minCode){
 var clear=1<<minCode,eoi=clear+1,out=[],cur=0,curBits=0;
 function emit(code,size){cur|=code<<curBits;curBits+=size;
  while(curBits>=8){out.push(cur&255);cur>>=8;curBits-=8}}
 var dict=new Map(),next,codeSize;
 function reset(){dict.clear();next=eoi+1;codeSize=minCode+1}
 emit(clear,minCode+1);reset();
 var prefix=idx[0];
 for(var i=1;i<idx.length;i++){var k=idx[i],key=(prefix<<8)|k;
  if(dict.has(key)){prefix=dict.get(key)}
  else{emit(prefix,codeSize);
   if(next<4096){dict.set(key,next);next++;
    if(next-1===(1<<codeSize)&&codeSize<12)codeSize++}
   else{emit(clear,codeSize);reset()}
   prefix=k}}
 emit(prefix,codeSize);emit(eoi,codeSize);
 if(curBits>0)out.push(cur&255);
 return out}
function gifEncode(frames,w,h){
 var out=[];
 function push(){for(var i=0;i<arguments.length;i++)out.push(arguments[i]&255)}
 function str(s){for(var i=0;i<s.length;i++)out.push(s.charCodeAt(i))}
 str('GIF89a');push(w,w>>8,h,h>>8,0xF7,0,0);
 for(var i=0;i<256;i++){var r=(i>>5)&7,g=(i>>2)&7,b=i&3;
  push(Math.round(r*255/7),Math.round(g*255/7),Math.round(b*255/3))}
 push(0x21,0xFF,11);str('NETSCAPE2.0');push(3,1,0,0,0);
 frames.forEach(function(fr){
  var delay=Math.max(2,fr.delay||10);
  push(0x21,0xF9,4,0,delay,delay>>8,0,0);
  push(0x2C,0,0,0,0,w,w>>8,h,h>>8,0);
  push(8);
  var data=lzwEncode(fr.idx,8);
  for(var p=0;p<data.length;p+=255){var n=Math.min(255,data.length-p);
   push(n);for(var k=0;k<n;k++)out.push(data[p+k])}
  push(0)});
 push(0x3B);
 return new Uint8Array(out)}
function mkCanvas(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;return c}

L.run=async function(v,H){
 var nFrames=Math.round(N(v.frames,NaN)),delay=N(v.delay,NaN);
 if(!isFinite(nFrames)||nFrames<2||nFrames>60)
  return Z('帧数要在 2 到 60 之间','Frames must be between 2 and 60');
 if(!isFinite(delay)||delay<20||delay>2000)
  return Z('帧间隔要在 20 到 2000 毫秒之间','Frame delay must be between 20 and 2000 ms');
 if(!v.img)return Z('请先选择图片','Please choose an image first');
 var img=await H.loadImage(v.img);
 var scale=Math.min(1,480/img.width);
 var w=Math.max(1,Math.round(img.width*scale));
 var h=Math.max(1,Math.round(img.height*scale));
 var base=mkCanvas(w,h),bctx=base.getContext('2d');
 bctx.drawImage(img,0,0,w,h);
 var baseData=bctx.getImageData(0,0,w,h).data;
 var effect=S(v.effect),frames=[];
 var off=mkCanvas(w,h),octx=off.getContext('2d');
 for(var f=0;f<nFrames;f++){
  var phase=f/nFrames,sin=Math.sin(phase*Math.PI*2);
  var id=octx.createImageData(w,h),d=id.data;
  if(effect==='pulse'){
   octx.fillStyle='#ffffff';octx.fillRect(0,0,w,h);
   var sc=1+0.08*sin,dw=w*sc,dh=h*sc;
   octx.drawImage(base,(w-dw)/2,(h-dh)/2,dw,dh);
   d.set(octx.getImageData(0,0,w,h).data);
  }else{
   var bright=1+0.55*sin,invert=(f%2===1);
   var ang=phase*Math.PI*2,cosA=Math.cos(ang),sinA=Math.sin(ang);
   for(var i=0;i<d.length;i+=4){
    var r=baseData[i],g=baseData[i+1],b=baseData[i+2];
    if(effect==='flash'){r*=bright;g*=bright;b*=bright}
    else if(effect==='invert'&&invert){r=255-r;g=255-g;b=255-b}
    else if(effect==='hue'){
     var nr=r*(0.299+0.701*cosA+0.168*sinA)+
            g*(0.587-0.587*cosA+0.330*sinA)+
            b*(0.114-0.114*cosA-0.5*sinA);
     var ng=r*(0.299-0.299*cosA-0.328*sinA)+
            g*(0.587+0.413*cosA+0.035*sinA)+
            b*(0.114-0.114*cosA+0.292*sinA);
     var nb=r*(0.299-0.3*cosA+1.25*sinA)+
            g*(0.587-0.588*cosA-1.05*sinA)+
            b*(0.114+0.886*cosA-0.203*sinA);
     r=nr;g=ng;b=nb}
    d[i]=r;d[i+1]=g;d[i+2]=b;d[i+3]=255}}
  frames.push({idx:quantizeLevels(d,8,8,4),
               delay:Math.max(2,Math.round(delay/10))})}
 var bytes=gifEncode(frames,w,h);
 var c=H.canvas(w,h);c.getContext('2d').drawImage(base,0,0);
 var blob=new Blob([bytes],{type:'image/gif'});
 return {text:Z('闪图 GIF 已生成：','Flash GIF ready: ')+w+'x'+h+Z('，','; ')+
   nFrames+Z(' 帧，大小 ',' frames; size ')+
   Math.round(bytes.length/1024)+' KB',
  downloads:[{url:H.blobUrl(blob),name:'flash.gif'}]}};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
