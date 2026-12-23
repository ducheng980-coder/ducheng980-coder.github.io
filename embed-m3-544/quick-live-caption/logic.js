"use strict";
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function hex(v,d){return /^#[0-9a-fA-F]{6}$/.test(String(v||""))?v:d;}
function ts(s,comma){s=Math.max(0,s);const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;const p=n=>String(n).padStart(2,"0");return p(h)+":"+p(m)+":"+p(Math.floor(x))+(comma?",":".")+String(Math.round((x%1)*1000)).padStart(3,"0");}
function compute(input){
 input=input||{};const raw=Array.isArray(input.lines)?input.lines.join("\n"):String(input.text||"");
 const per=Math.min(60,Math.max(0.5,+input.secondsPerLine||3));
 const size=Math.min(120,Math.max(14,+input.size||40)),color=hex(input.color,"#ffffff"),bg=hex(input.bg,"#000000");
 let cursor=0;const cues=[];
 for(const line of raw.split(/\n/)){const t=line.trim();if(!t)continue;
  const m=t.match(/^(?:(\d+):)?(\d{1,2}):(\d{2}(?:\.\d+)?)\s+(.+)$/)||t.match(/^(\d+(?:\.\d+)?)s?\s+(.+)$/);
  let start,text;
  if(m&&m.length===5){start=(+m[1]||0)*3600+(+m[2])*60+(+m[3]);text=m[4];}
  else if(m&&m.length===3){start=+m[1];text=m[2];}
  else{start=cursor;text=t;}
  cues.push({start:+start.toFixed(3),end:+(start+per).toFixed(3),text:text.trim()});cursor=start+per;}
 if(!cues.length)return{ok:false,error:"no caption lines / 无字幕行"};
 cues.sort((a,b)=>a.start-b.start);
 for(let i=0;i<cues.length-1;i++)if(cues[i].end>cues[i+1].start)cues[i].end=cues[i+1].start;
 const srt=cues.map((c,i)=>(i+1)+"\n"+ts(c.start,true)+" --> "+ts(c.end,true)+"\n"+c.text).join("\n\n");
 const vtt="WEBVTT\n\n"+cues.map(c=>ts(c.start,false)+" --> "+ts(c.end,false)+"\n"+c.text).join("\n\n");
 const overlayHtml="<!DOCTYPE html><html><head><meta charset='utf-8'><style>body{margin:0;background:transparent;font-family:system-ui,sans-serif}#cap{position:absolute;left:5%;right:5%;bottom:6%;text-align:center;background:"+bg+";color:"+color+";font-size:"+size+"px;font-weight:700;padding:10px;border-radius:10px}</style></head><body><div id='cap'>"+esc(cues[cues.length-1].text)+"</div><!-- Edit the text above, or drive it from your own local page. Manual captions only. --></body></html>";
 return{ok:true,summary:cues.length+" cue(s)",cues,srt,vtt,overlayHtml,size,color,bg,
  note:"Local manual-caption version: no speech API, no keys, no upload. / 本地手动字幕版：不接语音 API、不收密钥、不上传。"};
}

const api={compute:compute};
if(typeof module!=="undefined"&&module.exports)module.exports=api;
if(typeof window!=="undefined")window.ToolLogic=api;
