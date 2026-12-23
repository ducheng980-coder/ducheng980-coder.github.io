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

function lzwDecode(data,minCode,expected){
 var clear=1<<minCode,eoi=clear+1,out=new Uint8Array(expected),oi=0,bitPos=0;
 function read(size){var val=0;
  for(var i=0;i<size;i++){var bp=bitPos+i;
   if((bp>>3)<data.length)val|=((data[bp>>3]>>(bp&7))&1)<<i}
  bitPos+=size;return val}
 var dict,codeSize,next;
 function reset(){dict=[];for(var i=0;i<clear;i++)dict[i]=[i];
  dict[clear]=null;dict[eoi]=null;next=eoi+1;codeSize=minCode+1}
 reset();var prevEntry=null;
 while(oi<expected){var code=read(codeSize);
  if(code===eoi)break;
  if(code===clear){reset();prevEntry=null;continue}
  var entry;
  if(dict[code])entry=dict[code];
  else if(code===next&&prevEntry)entry=prevEntry.concat(prevEntry[0]);
  else break;
  for(var i=0;i<entry.length&&oi<expected;i++)out[oi++]=entry[i];
  if(prevEntry){dict[next]=prevEntry.concat(entry[0]);next++;
   if(next-1===(1<<codeSize)&&codeSize<12)codeSize++}
  prevEntry=entry}
 return out}
function gifDecode(b){
 if(b.length<13||b[0]!==0x47||b[1]!==0x49||b[2]!==0x46)
  throw new Error(Z('不是 GIF 文件','Not a GIF file'));
 var w=b[6]|(b[7]<<8),h=b[8]|(b[9]<<8),packed=b[10],pos=13,gct=null;
 function readPal(n){var p=[];for(var i=0;i<n;i++){p.push([b[pos],b[pos+1],b[pos+2]]);pos+=3}return p}
 if(packed&0x80)gct=readPal(1<<((packed&7)+1));
 var frames=[],delay=10,trans=-1,disposal=0;
 var canvas=new Uint8ClampedArray(w*h*4),prev=null;
 while(pos<b.length){var tag=b[pos++];
  if(tag===0x3B)break;
  if(tag===0x21){var label=b[pos++];
   if(label===0xF9){var sz=b[pos++];var pk=b[pos];
    disposal=(pk>>2)&7;delay=b[pos+1]|(b[pos+2]<<8);
    trans=(pk&1)?b[pos+3]:-1;pos+=sz+1}
   else{var s;while(pos<b.length&&(s=b[pos++])>0)pos+=s}
  }else if(tag===0x2C){
   var x=b[pos]|(b[pos+1]<<8),y=b[pos+2]|(b[pos+3]<<8);
   var fw=b[pos+4]|(b[pos+5]<<8),fh=b[pos+6]|(b[pos+7]<<8),fp=b[pos+8];pos+=9;
   var pal=gct;if(fp&0x80)pal=readPal(1<<((fp&7)+1));
   var minCode=b[pos++],data=[],s2;
   while(pos<b.length&&(s2=b[pos++])>0){
    for(var i=0;i<s2;i++)data.push(b[pos+i]);pos+=s2}
   var idx=lzwDecode(new Uint8Array(data),minCode,fw*fh);
   if(disposal===3)prev=canvas.slice();
   var order=[];
   if(fp&0x40){var starts=[0,4,2,1],steps=[8,8,4,2];
    for(var pass=0;pass<4;pass++)
     for(var r=starts[pass];r<fh;r+=steps[pass])order.push(r)}
   else for(var r2=0;r2<fh;r2++)order.push(r2);
   for(var row=0;row<fh;row++){var yy=y+order[row];if(yy>=h)continue;
    for(var col=0;col<fw;col++){var xx=x+col;if(xx>=w)continue;
     var ci=idx[row*fw+col];
     if(ci===trans||!pal||!pal[ci])continue;
     var o=(yy*w+xx)*4;
     canvas[o]=pal[ci][0];canvas[o+1]=pal[ci][1];
     canvas[o+2]=pal[ci][2];canvas[o+3]=255}}
   frames.push({rgba:canvas.slice(),delay:delay||10});
   if(disposal===2){
    for(var yy2=y;yy2<Math.min(h,y+fh);yy2++)
     for(var xx2=x;xx2<Math.min(w,x+fw);xx2++)canvas[(yy2*w+xx2)*4+3]=0}
   else if(disposal===3&&prev)canvas.set(prev);
   trans=-1;disposal=0;
  }else break}
 return {w:w,h:h,frames:frames}}
L.run=async function(v,H){var maxF=Math.round(N(v.maxFrames,NaN));
 if(!isFinite(maxF)||maxF<1||maxF>1000)
  return Z('最多处理帧数要在 1 到 1000 之间','Max frames must be between 1 and 1000');
 if(!v.img)return Z('请先选择 GIF 动图','Please choose a GIF file first');
 var b=await H.bytes(v.img),gif;
 try{gif=gifDecode(b)}catch(e){return e.message}
 if(!gif.frames.length)return Z('没解出任何帧，文件可能损坏','No frames decoded; file may be corrupt');
 var scale=N(v.scale,1),colors=parseInt(v.colors,10)||256;
 var levels={'256':[8,8,4],'128':[8,4,4],'64':[4,4,4],'32':[4,4,2]}[String(colors)]||[8,8,4];
 var nw=Math.max(1,Math.round(gif.w*scale)),nh=Math.max(1,Math.round(gif.h*scale));
 var used=gif.frames.slice(0,maxF);
 var frames=used.map(function(fr){
  var small=new Uint8ClampedArray(nw*nh*4);
  for(var yy=0;yy<nh;yy++){var sy=Math.min(gif.h-1,Math.floor(yy/scale));
   for(var xx=0;xx<nw;xx++){var sx=Math.min(gif.w-1,Math.floor(xx/scale));
    var so=(sy*gif.w+sx)*4,do2=(yy*nw+xx)*4;
    small[do2]=fr.rgba[so];small[do2+1]=fr.rgba[so+1];
    small[do2+2]=fr.rgba[so+2];small[do2+3]=255}}
  return {idx:quantizeLevels(small,levels[0],levels[1],levels[2]),delay:fr.delay}});
 var bytes=gifEncode(frames,nw,nh);
 var blob=new Blob([bytes],{type:'image/gif'});
 var pct=b.length?Math.round(bytes.length/b.length*100):0;
 return {text:Z('压缩完成：','Compressed: ')+gif.w+'x'+gif.h+' -> '+nw+'x'+nh+
   Z('，帧数 ','; frames ')+used.length+
   (gif.frames.length>used.length?Z('（已截断，原 ',' (truncated from ')+gif.frames.length+Z(' 帧）',' frames)'):'')+
   '\n'+Z('大小 ','Size ')+Math.round(b.length/1024)+' KB -> '+
   Math.round(bytes.length/1024)+' KB ('+pct+'%)',
  downloads:[{url:H.blobUrl(blob),name:'compressed.gif'}]}};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
