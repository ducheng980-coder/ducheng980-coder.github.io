"use strict";
function ts(s,comma){s=Math.max(0,s);const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;const p=n=>String(n).padStart(2,"0");return p(h)+":"+p(m)+":"+p(Math.floor(x))+(comma?",":".")+String(Math.round((x%1)*1000)).padStart(3,"0");}
function compute(input){
 input=input||{};const raw=String(input.text||"").trim();
 if(!raw)return{ok:false,error:"no transcript / 无文稿"};
 const fixed=+input.secondsPerCue||0;
 const maxChars=Math.min(200,Math.max(8,Math.round(+input.maxChars||42)));
 let sentences=raw.replace(/\r/g,"").split(/(?<=[。！？!?；;])\s*|\n+/).map(s=>s.trim()).filter(Boolean);
 const pieces=[];
 for(const s of sentences){if(s.length<=maxChars){pieces.push(s);continue;}
  let rest=s;while(rest.length>maxChars){let cut=rest.lastIndexOf("，",maxChars);if(cut<maxChars*0.4)cut=rest.lastIndexOf(",",maxChars);if(cut<maxChars*0.4)cut=maxChars;pieces.push(rest.slice(0,cut+ (cut<maxChars?1:0)).trim());rest=rest.slice(cut+(cut<maxChars?1:0)).trim();}if(rest)pieces.push(rest);}
 let cursor=0;const cues=pieces.map(text=>{
  const dur=fixed>0?fixed:Math.min(8,Math.max(1.2,text.replace(/\s/g,"").length/4));
  const cue={start:+cursor.toFixed(3),end:+(cursor+dur).toFixed(3),text};cursor+=dur;return cue;});
 const srt=cues.map((c,i)=>(i+1)+"\n"+ts(c.start,true)+" --> "+ts(c.end,true)+"\n"+c.text).join("\n\n");
 const vtt="WEBVTT\n\n"+cues.map(c=>ts(c.start,false)+" --> "+ts(c.end,false)+"\n"+c.text).join("\n\n");
 const chars=raw.replace(/\s/g,"").length;
 return{ok:true,summary:cues.length+" cue(s), est. "+cursor.toFixed(1)+"s",cues,srt,vtt,txt:pieces.join("\n"),
  stats:{chars,cues:cues.length,estimatedSeconds:+cursor.toFixed(2)},
  note:"Local transcript-to-subtitle version: no Whisper model, no cloud ASR. Timing is estimated; adjust in your editor. / 本地文稿转字幕版：无 Whisper 模型、无云端识别；时间轴为估算，请在剪辑软件微调。"};
}

const api={compute:compute};
if(typeof module!=="undefined"&&module.exports)module.exports=api;
if(typeof window!=="undefined")window.ToolLogic=api;
