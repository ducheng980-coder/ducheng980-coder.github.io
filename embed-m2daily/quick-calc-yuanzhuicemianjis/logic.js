(function(root,factory){if(typeof module==='object'&&module.exports){module.exports=factory();}else{root.ToolLogic=factory();}})(typeof self!=='undefined'?self:this,function(){'use strict';
function isTyped(a){return ArrayBuffer.isView(a);}
function isChannelList(a){return Array.isArray(a)&&a.length>0&&(Array.isArray(a[0])||isTyped(a[0]));}
function toFloat32(a){return a instanceof Float32Array?a:Float32Array.from(a);}
function clampSample(v){v=Number(v);if(!isFinite(v))return 0;return Math.max(-1,Math.min(1,v));}
function formatTime(sec){sec=Number(sec);if(!isFinite(sec)||sec<0)throw new Error('时间不能为负数 / Time must not be negative');
 var m=Math.floor(sec/60),s=sec-m*60;var ss=s<10?'0'+s.toFixed(1):s.toFixed(1);return m+':'+ss;}
function parseNums(s){if(s===null||s===undefined||String(s).trim()==='')throw new Error('请输入参数 / Please enter parameters');
 return String(s).split(/[,，\s]+/).filter(function(x){return x!=='';}).map(function(x){var n=Number(x);if(!isFinite(n))throw new Error('参数不是有效数字: '+x+' / Not a valid number: '+x);return n;});}
function encodeWAV(samples,sampleRate,channels){
 var chans;
 if(isChannelList(samples)){chans=samples.map(toFloat32);}
 else{var flat=toFloat32(samples);var ch=channels?Math.floor(channels):1;
  if(ch<1||ch>8)throw new Error('声道数无效 / Invalid channel count');
  if(flat.length%ch!==0)throw new Error('采样数与声道数不匹配 / Sample count does not match channels');
  chans=[];for(var c=0;c<ch;c++){var arr=new Float32Array(flat.length/ch);
   for(var i=0;i<arr.length;i++)arr[i]=flat[i*ch+c];chans.push(arr);}}
 if(!chans.length||!chans[0].length)throw new Error('没有音频采样 / No audio samples');
 var frames=chans[0].length;
 for(var k=1;k<chans.length;k++)if(chans[k].length!==frames)throw new Error('各声道长度不一致 / Channel lengths differ');
 sampleRate=Math.floor(Number(sampleRate));
 if(!isFinite(sampleRate)||sampleRate<=0)throw new Error('采样率无效 / Invalid sample rate');
 var numCh=chans.length,bytesPerSample=2,blockAlign=numCh*bytesPerSample;
 var dataSize=frames*blockAlign,buffer=new ArrayBuffer(44+dataSize),view=new DataView(buffer);
 function wstr(off,str){for(var i=0;i<str.length;i++)view.setUint8(off+i,str.charCodeAt(i));}
 wstr(0,'RIFF');view.setUint32(4,36+dataSize,true);wstr(8,'WAVE');wstr(12,'fmt ');
 view.setUint32(16,16,true);view.setUint16(20,1,true);view.setUint16(22,numCh,true);
 view.setUint32(24,sampleRate,true);view.setUint32(28,sampleRate*blockAlign,true);
 view.setUint16(32,blockAlign,true);view.setUint16(34,16,true);
 wstr(36,'data');view.setUint32(40,dataSize,true);
 var off=44;
 for(var f=0;f<frames;f++)for(var c2=0;c2<numCh;c2++){
  var v=clampSample(chans[c2][f]);view.setInt16(off,v<0?v*32768:v*32767,true);off+=2;}
 return new Uint8Array(buffer);}
function reverseSamples(samples){
 if(isChannelList(samples))return samples.map(function(ch){return reverseSamples(toFloat32(ch));});
 var a=toFloat32(samples),out=new Float32Array(a.length);
 for(var i=0;i<a.length;i++)out[i]=a[a.length-1-i];return out;}
function resampleSpeed(samples,speed){
 speed=Number(speed);
 if(!isFinite(speed)||speed<0.5||speed>2)throw new Error('倍速须在 0.5–2 之间 / Speed must be between 0.5 and 2');
 if(isChannelList(samples))return samples.map(function(ch){return resampleSpeed(toFloat32(ch),speed);});
 var a=toFloat32(samples);if(!a.length)throw new Error('没有音频采样 / No audio samples');
 var outLen=Math.max(1,Math.floor(a.length/speed)),out=new Float32Array(outLen);
 for(var i=0;i<outLen;i++){var pos=i*speed,idx=Math.floor(pos),frac=pos-idx;
  var v1=a[Math.min(idx,a.length-1)],v2=a[Math.min(idx+1,a.length-1)];
  out[i]=v1+(v2-v1)*frac;}
 return out;}
function validateRange(start,end,duration){
 start=Number(start);end=Number(end);
 if(!isFinite(start)||!isFinite(end))throw new Error('起止秒须为数字 / Start and end must be numbers');
 if(start<0)throw new Error('开始秒不能小于 0 / Start must not be below 0');
 if(end<=start)throw new Error('结束秒必须大于开始秒 / End must be greater than start');
 if(duration!==undefined&&duration!==null&&isFinite(Number(duration))){
  if(start>=Number(duration))throw new Error('开始秒超出媒体时长 / Start is beyond the media duration');
  if(end>Number(duration)+0.001)throw new Error('结束秒超出媒体时长 / End is beyond the media duration');}
 return {start:start,end:end,length:end-start};}
function sliceSamples(samples,sampleRate,startSec,endSec){
 sampleRate=Number(sampleRate);
 if(!isFinite(sampleRate)||sampleRate<=0)throw new Error('采样率无效 / Invalid sample rate');
 if(isChannelList(samples)){
  var dur=samples[0].length/sampleRate;validateRange(startSec,endSec,dur);
  return samples.map(function(ch){return sliceSamples(toFloat32(ch),sampleRate,startSec,endSec);});}
 var a=toFloat32(samples);validateRange(startSec,endSec,a.length/sampleRate);
 var s=Math.floor(startSec*sampleRate),e=Math.min(a.length,Math.floor(endSec*sampleRate));
 if(e<=s)throw new Error('剪切段为空 / Selected segment is empty');
 return a.slice(s,e);}
function splitRanges(duration,n){
 duration=Number(duration);n=Number(n);
 if(!isFinite(duration)||duration<=0)throw new Error('时长须大于 0 / Duration must be greater than 0');
 if(!Number.isInteger(n)||n<1||n>100)throw new Error('份数须为 1–100 的整数 / Parts must be an integer from 1 to 100');
 var ranges=[],step=duration/n;
 for(var i=0;i<n;i++)ranges.push({index:i,start:i*step,end:(i===n-1?duration:(i+1)*step)});
 return ranges;}
var MIME_CANDIDATES=['video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm','video/mp4;codecs=avc1,mp4a.40.2','video/mp4'];
function pickMimeType(isSupported){
 if(typeof isSupported!=='function')throw new Error('需要 MediaRecorder 支持检测函数 / A MediaRecorder support checker is required');
 for(var i=0;i<MIME_CANDIDATES.length;i++){try{if(isSupported(MIME_CANDIDATES[i]))return MIME_CANDIDATES[i];}catch(e){}}
 return '';}
function extForMime(mime){mime=String(mime||'').toLowerCase();
 if(mime.indexOf('mp4')>=0)return 'mp4';if(mime.indexOf('webm')>=0)return 'webm';
 throw new Error('不支持的录制格式: '+mime+' / Unsupported recording format: '+mime);}
function fmtNum(x){return String(Math.round(Number(x)*1e6)/1e6);}

function calcCone(r,value,mode){r=Number(r);value=Number(value);mode=mode||'l';
 if(!isFinite(r)||r<=0)throw new Error('半径 r 须大于 0 / Radius r must be greater than 0');
 if(!isFinite(value)||value<=0)throw new Error((mode==='h'?'高 h':'母线 l')+' 须大于 0 / '+(mode==='h'?'Height h':'Slant height l')+' must be greater than 0');
 var l,h;
 if(mode==='h'){h=value;l=Math.sqrt(r*r+h*h);}
 else if(mode==='l'){l=value;if(l<=r)throw new Error('母线 l 必须大于半径 r / Slant height l must be greater than radius r');h=Math.sqrt(l*l-r*r);}
 else throw new Error('模式须为 l 或 h / Mode must be l or h');
 var lateral=Math.PI*r*l,base=Math.PI*r*r;
 return {r:r,l:l,h:h,lateral:lateral,base:base,total:lateral+base};}
function run(s){var str=String(s||'').trim();if(!str)throw new Error('用法: run("3,5") 或 run("3,h=4") / Usage: run("3,5") or run("3,h=4")');
 var mode='l',m=str.match(/h\s*=\s*([0-9]*\.?[0-9]+)/i),clean=str;
 if(m){mode='h';clean=str.replace(m[0],m[1]);}
 else if(/[,，\s]h\s*$/i.test(str)){mode='h';clean=str.replace(/h\s*$/i,'');}
 var a=parseNums(clean);if(a.length!==2)throw new Error('用法: run("半径,母线") 或 run("半径,h=高") / Usage: run("r,l") or run("r,h=h")');
 var c=calcCone(a[0],a[1],mode);
 return '母线 slant l = '+fmtNum(c.l)+'\n高 height h = '+fmtNum(c.h)+'\n侧面积 lateral area πrl = '+fmtNum(c.lateral)+'\n底面积 base area πr² = '+fmtNum(c.base)+'\n全面积 total area = '+fmtNum(c.total);}
return {run:run,encodeWAV:encodeWAV,reverseSamples:reverseSamples,resampleSpeed:resampleSpeed,sliceSamples:sliceSamples,splitRanges:splitRanges,formatTime:formatTime,validateRange:validateRange,pickMimeType:pickMimeType,extForMime:extForMime,parseNums:parseNums,fmtNum:fmtNum,MIME_CANDIDATES:MIME_CANDIDATES,calcCone:calcCone};});
