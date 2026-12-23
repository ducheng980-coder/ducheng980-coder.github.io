"use strict";
function parseTime(v){if(v===null||v===undefined||v==="")return NaN;if(typeof v==="number")return v;const s=String(v).trim();if(/^\d+(\.\d+)?$/.test(s))return +s;const p=s.split(":").map(Number);if(p.some(isNaN)||p.length>3)return NaN;return p.reduce((a,x)=>a*60+x,0);}
function fmt(s){const m=Math.floor(s/60),x=s%60;return String(m).padStart(2,"0")+":"+x.toFixed(1).padStart(4,"0");}
function outName(fn,i){const m=String(fn).match(/^(.*?)(\.[^.]+)?$/);return m[1]+"_clip"+(i||"")+(m[2]||".mp4");}
function compute(input){
 input=input||{};const fn=String(input.filename||"input.mp4").replace(/"/g,"")||"input.mp4";
 let ranges=[];
 if(typeof input.ranges==="string"&&input.ranges.trim()){for(const line of input.ranges.split(/\n/)){const m=line.trim().split(/\s*[-~]\s*/);if(m.length===2)ranges.push({start:parseTime(m[0]),end:parseTime(m[1])});}}
 if(!ranges.length)ranges=[{start:parseTime(input.start),end:parseTime(input.end)}];
 const dur=+input.duration||0;const warnings=[];const clips=[];
 ranges.forEach((r,i)=>{
  if(!isFinite(r.start)||!isFinite(r.end)||r.end<=r.start){warnings.push("range "+(i+1)+" invalid / 区间无效");return;}
  let end=r.end;if(dur>0&&end>dur){warnings.push("range "+(i+1)+" end clamped to duration / 结束已钳制到总时长");end=dur;}
  const out=outName(fn,ranges.length>1?i+1:"");
  clips.push({index:i+1,start:r.start,end,startText:fmt(r.start),endText:fmt(end),seconds:+(end-r.start).toFixed(3),output:out,
   losslessCommand:'ffmpeg -ss '+r.start+' -to '+end+' -i "'+fn+'" -c copy -avoid_negative_ts make_zero "'+out+'"',
   preciseCommand:'ffmpeg -i "'+fn+'" -ss '+r.start+' -to '+end+' -c:v libx264 -c:a aac "'+out.replace(/(\.[^.]+)$/,"_precise$1")+'"'});
 });
 if(!clips.length)return{ok:false,error:"invalid start/end / 起止时间无效",warnings};
 return{ok:true,summary:clips.length+" clip(s), total "+clips.reduce((a,c)=>a+c.seconds,0).toFixed(1)+"s",clips,warnings,
  note:"Lossless -c copy cuts at the nearest keyframe, so the actual start may shift; use the precise command for frame accuracy. / 无损切点落在关键帧，实际起点可能偏移；需逐帧精确请用重编码命令。",
  script:clips.map(c=>c.losslessCommand).join("\n")};
}

const api={compute:compute};
if(typeof module!=="undefined"&&module.exports)module.exports=api;
if(typeof window!=="undefined")window.ToolLogic=api;
