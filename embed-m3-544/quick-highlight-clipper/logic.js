"use strict";
function parseTime(v){const s=String(v).trim();if(/^\d+(\.\d+)?$/.test(s))return +s;const p=s.split(":").map(Number);if(p.some(isNaN)||p.length>3)return NaN;return p.reduce((a,x)=>a*60+x,0);}
function tc(s){s=Math.max(0,s);const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;const p=n=>String(n).padStart(2,"0");return p(h)+":"+p(m)+":"+p(Math.floor(x))+":"+p(Math.round((x%1)*25));}
function csvCell(s){s=String(s==null?"":s);return /[",\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s;}
function compute(input){
 input=input||{};const fn=String(input.filename||"live.mp4").replace(/"/g,"")||"live.mp4";
 const clips=[];const warnings=[];
 const lines=Array.isArray(input.clips)?input.clips.map(c=>c.start+" "+c.end+" "+(c.label||"")):String(input.text||"").split(/\n/);
 lines.forEach((line,idx)=>{const t=String(line).trim();if(!t)return;
  const m=t.match(/^(\S+)\s+(\S+)\s*(.*)$/);if(!m){warnings.push("line "+(idx+1)+" unparsed / 无法解析");return;}
  const start=parseTime(m[1]),end=parseTime(m[2]);
  if(!isFinite(start)||!isFinite(end)||end<=start){warnings.push("line "+(idx+1)+" invalid range / 区间无效");return;}
  const parts=(m[3]||"").split("|");
  clips.push({start,end,seconds:+(end-start).toFixed(3),label:(parts[0]||"").trim()||("clip"+(clips.length+1)),note:(parts[1]||"").trim()});});
 if(!clips.length)return{ok:false,error:"no valid clips / 无有效片段",warnings};
 clips.sort((a,b)=>a.start-b.start);
 for(let i=1;i<clips.length;i++)if(clips[i].start<clips[i-1].end)warnings.push("overlap: "+clips[i-1].label+" / "+clips[i].label+" 重叠");
 clips.forEach((c,i)=>{c.index=i+1;c.output="highlight_"+String(i+1).padStart(2,"0")+".mp4";
  c.ffmpeg='ffmpeg -ss '+c.start+' -to '+c.end+' -i "'+fn+'" -c copy -avoid_negative_ts make_zero "'+c.output+'"';});
 const total=+clips.reduce((a,c)=>a+c.seconds,0).toFixed(3);
 const csv="index,start,end,seconds,label,note,output\n"+clips.map(c=>[c.index,c.start,c.end,c.seconds,csvCell(c.label),csvCell(c.note),c.output].join(",")).join("\n");
 let acc=0;const edl="TITLE: highlights\nFCM: NON-DROP FRAME\n"+clips.map(c=>{const line=String(c.index).padStart(3,"0")+"  AX       V     C        "+tc(c.start)+" "+tc(c.end)+" "+tc(acc)+" "+tc(acc+c.seconds)+"  * "+c.label;acc+=c.seconds;return line;}).join("\n");
 return{ok:true,summary:clips.length+" clip(s), "+total+"s total",clips,totalSeconds:total,warnings,csv,edl,
  json:JSON.stringify(clips,null,2),ffmpegScript:clips.map(c=>c.ffmpeg).join("\n")};
}

const api={compute:compute};
if(typeof module!=="undefined"&&module.exports)module.exports=api;
if(typeof window!=="undefined")window.ToolLogic=api;
