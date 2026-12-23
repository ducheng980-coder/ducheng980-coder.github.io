(function(root){
"use strict";
var L={};

L.parseSrt=function(text){
 var out=[];
 (text||"").split(/\n\s*\n/).forEach(function(block){
  var m=block.match(/(\d+):(\d+):(\d+)[,.](\d+)\s*-->\s*(\d+):(\d+):(\d+)[,.](\d+)/);
  if(!m)return;
  var lines=block.split(/\n/).filter(function(s){return s.trim()&&!/^\d+$/.test(s.trim())&&s.indexOf("-->")<0});
  var t=function(a,b,c,d){return (+a)*3600+(+b)*60+(+c)+(+d)/1000};
  out.push({start:t(m[1],m[2],m[3],m[4]),end:t(m[5],m[6],m[7],m[8]),text:lines.join(" ")});
 });
 return out.sort(function(a,b){return a.start-b.start});
};
L.at=function(cues,time){
 for(var i=0;i<cues.length;i++){if(time>=cues[i].start&&time<=cues[i].end)return cues[i].text}
 return "";
};
L.run=async function(v,H){
 var cues=L.parseSrt(v.srt);
 if(!cues.length)return "没有解析到字幕，请检查SRT格式（时间轴行如 00:00:00,000 --> 00:00:03,000）。";
 if(!v.file)return "已解析"+cues.length+"条字幕。请再选择视频文件后点开始。";
 var video=document.createElement("video");video.src=URL.createObjectURL(v.file);video.playsInline=true;
 await new Promise(function(res,rej){video.onloadedmetadata=res;video.onerror=function(){rej(new Error("浏览器无法解码该视频"))}});
 var c=H.canvas(video.videoWidth,video.videoHeight),ctx=c.getContext("2d");
 var stream=c.captureStream(30);
 try{var vs=video.captureStream?video.captureStream():null;
  if(vs)vs.getAudioTracks().forEach(function(t){stream.addTrack(t)})}catch(e){}
 var rec=new MediaRecorder(stream,{mimeType:"video/webm",videoBitsPerSecond:2500000});
 var chunks=[];rec.ondataavailable=function(e){if(e.data.size)chunks.push(e.data)};
 var done=new Promise(function(res){rec.onstop=res});rec.start(500);
 await video.play();
 await new Promise(function(res){
  (function draw(){
   ctx.drawImage(video,0,0,c.width,c.height);
   var txt=L.at(cues,video.currentTime);
   if(txt){var fs=Math.max(20,Math.round(c.height*0.045));
    ctx.font="bold "+fs+"px sans-serif";ctx.textAlign="center";
    ctx.lineWidth=fs/6;ctx.strokeStyle="rgba(0,0,0,.85)";ctx.fillStyle="#fff";
    ctx.strokeText(txt,c.width/2,c.height-fs);ctx.fillText(txt,c.width/2,c.height-fs);}
   if(video.ended||video.paused)res();else requestAnimationFrame(draw);
  })();
 });
 rec.stop();await done;
 var blob=new Blob(chunks,{type:"video/webm"});
 return {text:"完成：烧录"+cues.length+"条字幕，输出WebM "+(blob.size/1048576).toFixed(2)+"MB。",
  downloads:[{name:"subtitled.webm",url:H.blobUrl(blob)}]};
};

var _origRun=L.run;
L.run=function(v,H,lang){if(lang!=='en')return _origRun(v,H,lang);
return (async function(){

var cues=L.parseSrt(v.srt);
if(!cues.length)return "No subtitles parsed. Check the SRT format (time line like 00:00:00,000 --> 00:00:03,000).";
if(!v.file)return "Parsed "+cues.length+" subtitles. Now choose a video file and press Run.";
var r=await _origRun(v,H,lang);
var tr=function(s){return s.replace("完成：烧录","Done: burned ").replace("条字幕，输出WebM "," subtitles, output WebM ")};
if(typeof r==="string")return tr(r); if(r&&r.text)r.text=tr(r.text); return r;

})();
};

if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
