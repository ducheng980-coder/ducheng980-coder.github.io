"use strict";
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function hex(v,d){return /^#[0-9a-fA-F]{6}$/.test(String(v||""))?v:d;}
function compute(input){
 input=input||{};
 const msgs=(Array.isArray(input.messages)?input.messages:String(input.text||"").split(/\n/)).map(s=>String(s).trim()).filter(Boolean).slice(0,200);
 if(!msgs.length)return{ok:false,error:"no messages / 无弹幕文案"};
 const tracks=Math.min(12,Math.max(1,Math.round(+input.tracks||4)));
 const speed=Math.min(10,Math.max(1,+input.speed||5));
 const size=Math.min(80,Math.max(12,+input.size||28));
 const color=hex(input.color,"#ffffff");
 const duration=+(16-speed).toFixed(2);
 const items=msgs.map((text,i)=>({text,track:i%tracks,topPercent:+( (i%tracks)*100/tracks ).toFixed(2),delay:+((i*0.9)%duration).toFixed(2),duration}));
 const spans=items.map(it=>'<span class="dm" style="top:'+it.topPercent+'%;animation-duration:'+it.duration+'s;animation-delay:'+it.delay+'s">'+esc(it.text)+"</span>").join("");
 const overlayHtml="<!DOCTYPE html><html><head><meta charset='utf-8'><style>body{margin:0;background:transparent;overflow:hidden;font-family:system-ui,sans-serif}.dm{position:absolute;right:0;white-space:nowrap;color:"+color+";font-size:"+size+"px;font-weight:700;text-shadow:1px 1px 2px #000;animation:dm linear infinite}@keyframes dm{from{transform:translateX(100%)}to{transform:translateX(-120vw)}}</style></head><body>"+spans+"</body></html>";
 return{ok:true,summary:items.length+" message(s), "+tracks+" track(s)",tracks,speed,size,color,duration,items,overlayHtml,
  obsSteps:["Save overlayHtml as danmaku.html / 存为 danmaku.html","OBS: add Browser Source (local file), full-canvas size / OBS 添加浏览器源（本地文件），尺寸设为画布大小"]};
}

const api={compute:compute};
if(typeof module!=="undefined"&&module.exports)module.exports=api;
if(typeof window!=="undefined")window.ToolLogic=api;
