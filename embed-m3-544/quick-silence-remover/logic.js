"use strict";
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function tc(s){s=Math.max(0,s);const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;const p=n=>String(n).padStart(2,"0");return p(h)+":"+p(m)+":"+p(Math.floor(x))+":"+p(Math.round((x%1)*25));}
function compute(input){
 input=input||{};
 let samples=[];
 if(Array.isArray(input.samples))samples=input.samples.map(s=>({t:Number(s.t),db:Number(s.db)})).filter(s=>isFinite(s.t)&&isFinite(s.db));
 else if(typeof input.text==="string"){for(const line of input.text.split(/\n/)){const m=line.trim().match(/^(-?[\d.]+)[\s,;]+(-?[\d.]+)$/);if(m)samples.push({t:+m[1],db:+m[2]});}}
 samples.sort((a,b)=>a.t-b.t);
 if(!samples.length)return{ok:false,error:"no samples / 无采样数据"};
 const threshold=isFinite(+input.threshold)&&input.threshold!==""?+input.threshold:-45;
 const minSilence=Math.max(0,+input.minSilence||0);
 const padding=Math.max(0,+input.padding||0);
 let step=0.5; if(samples.length>1){const diffs=[];for(let i=1;i<samples.length;i++)if(samples[i].t>samples[i-1].t)diffs.push(samples[i].t-samples[i-1].t);diffs.sort((a,b)=>a-b);if(diffs.length)step=diffs[Math.floor(diffs.length/2)];}
 const duration=isFinite(+input.duration)&&+input.duration>0?+input.duration:samples[samples.length-1].t+step;
 const removed=[];let runStart=null,runEnd=null;
 function flush(){if(runStart!==null&&(runEnd-runStart)>=minSilence){const a=runStart+padding,b=runEnd-padding;if(b>a)removed.push({start:+a.toFixed(3),end:+b.toFixed(3)});}runStart=null;}
 for(const s of samples){if(s.db<=threshold){if(runStart===null)runStart=s.t;runEnd=s.t+step;}else flush();}
 flush();
 const keep=[];let cur=0;
 for(const r of removed){if(r.start>cur)keep.push({start:+cur.toFixed(3),end:r.start});cur=Math.max(cur,r.end);}
 if(cur<duration)keep.push({start:+cur.toFixed(3),end:+duration.toFixed(3)});
 const kept=keep.reduce((a,k)=>a+k.end-k.start,0), cut=removed.reduce((a,k)=>a+k.end-k.start,0);
 const fn=String(input.filename||"input.mp4").replace(/"/g,"");
 const csv="start,end,duration\n"+keep.map(k=>k.start+","+k.end+","+(k.end-k.start).toFixed(3)).join("\n");
 const edl="TITLE: silence-removed\nFCM: NON-DROP FRAME\n"+keep.map((k,i)=>String(i+1).padStart(3,"0")+"  AX       V     C        "+tc(k.start)+" "+tc(k.end)+" "+tc(keep.slice(0,i).reduce((a,x)=>a+x.end-x.start,0))+" "+tc(keep.slice(0,i+1).reduce((a,x)=>a+x.end-x.start,0))).join("\n");
 const filters=keep.map((k,i)=>"[0:v]trim="+k.start+":"+k.end+",setpts=PTS-STARTPTS[v"+i+"];[0:a]atrim="+k.start+":"+k.end+",asetpts=PTS-STARTPTS[a"+i+"]").join(";");
 const concat=keep.map((k,i)=>"[v"+i+"][a"+i+"]").join("")+"concat=n="+keep.length+":v=1:a=1[v][a]";
 const ffmpeg=keep.length?'ffmpeg -i "'+fn+'" -filter_complex "'+filters+";"+concat+'" -map "[v]" -map "[a]" output.mp4':"";
 return{ok:true,summary:"keep "+keep.length+" segment(s), cut "+cut.toFixed(2)+"s",duration:+duration.toFixed(3),step,threshold,keep,removed,keptSeconds:+kept.toFixed(3),cutSeconds:+cut.toFixed(3),cutPercent:duration?+(cut/duration*100).toFixed(1):0,csv,edl,ffmpeg};
}

const api={compute:compute};
if(typeof module!=="undefined"&&module.exports)module.exports=api;
if(typeof window!=="undefined")window.ToolLogic=api;
