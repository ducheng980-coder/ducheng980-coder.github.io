(function(root){
'use strict';

function nums(s){var m=String(s).match(/-?\d+(?:\.\d+)?/g);return m?m.map(Number):[];}
function fmt(n,d){if(!isFinite(n))return String(n);var x=Number(n).toFixed(d==null?6:d);return x.replace(/\.?0+$/,'').replace(/\.$/,'')||'0';}
function pick(lang,zh,en){return lang==='en'?en:zh;}
var EXTRA={};

function makeGif(width,height,frames,palette){
 // frames: array of Uint8Array palette indices; palette: [[r,g,b]x4]; 2-bit LZW with frequent clear codes
 var bytes=[];
 function push(){for(var i=0;i<arguments.length;i++)bytes.push(arguments[i]&255);}
 'GIF89a'.split('').forEach(function(c){push(c.charCodeAt(0));});
 push(width&255,width>>8,height&255,height>>8,0xF1,0,0); // GCT 4 colors
 for(var i=0;i<4;i++){var c=palette[i]||[255,255,255];push(c[0],c[1],c[2]);}
 push(0x21,0xFF,11);'NETSCAPE2.0'.split('').forEach(function(c){push(c.charCodeAt(0));});
 push(3,1,0,0,0);
 frames.forEach(function(px){
  push(0x21,0xF9,4,0,10,0,0,0); // GCE delay 100ms
  push(0x2C,0,0,0,0,width&255,width>>8,height&255,height>>8,0);
  push(2); // LZW min code size
  var codes=[],clear=4,eoi=5;
  codes.push(clear);
  for(var j=0;j<px.length;j++){codes.push(px[j]&3);if(j%2===1)codes.push(clear);}
  codes.push(eoi);
  var bitBuf=0,bitCnt=0,data=[];
  codes.forEach(function(code){bitBuf|=code<<bitCnt;bitCnt+=3;
   while(bitCnt>=8){data.push(bitBuf&255);bitBuf>>=8;bitCnt-=8;}});
  if(bitCnt>0)data.push(bitBuf&255);
  for(var k=0;k<data.length;k+=255){var chunk=data.slice(k,k+255);push(chunk.length);chunk.forEach(function(b){push(b);});}
  push(0);
 });
 push(0x3B);
 return new Uint8Array(bytes);
}
EXTRA.makeGif=makeGif;

function run(input,lang){
 var t=input.trim();
 if(!t)return pick(lang,'请输入要防识别的文字。','Enter the text to protect.');
 return pick(lang,'文字：','Text: ')+t+'\n'+
  pick(lang,'点「生成 GIF」得到 3 帧抖动噪点动图（640x180），肉眼可读、OCR 难认。',
       'Press Make GIF for a 3-frame jittered noisy animation (640x180): readable by eye, hard for OCR.');
}
var L={run:function(i,l){var lang=(l==='en'?'en':'zh');var r=String(run(i==null?'':String(i),lang));if(lang==='en')r=r.replace(/[\u3400-\u9fff\uf900-\ufaff]/g,'');return r;}};Object.keys(EXTRA).forEach(function(k){L[k]=EXTRA[k];});root.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;})(typeof window!=='undefined'?window:globalThis);
