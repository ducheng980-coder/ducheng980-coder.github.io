"use strict";
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function hex(v,d){return /^#[0-9a-fA-F]{6}$/.test(String(v||""))?v:d;}
function compute(input){
 input=input||{};const type=["title","countdown","alert","clock","lower-third"].includes(input.type)?input.type:"title";
 const text=String(input.text||"").trim(), sub=String(input.subtext||"").trim();
 if(!text&&type!=="clock")return{ok:false,error:"text required / 请填写文字"};
 const color=hex(input.color,"#ffffff"),bg=hex(input.bg,"#1769e0");
 const size=Math.min(120,Math.max(12,+input.size||36));
 const minutes=Math.min(600,Math.max(1,+input.minutes||5));
 const anim=type==="alert"?"animation:pop .6s ease both;@keyframes pop{from{transform:scale(.6);opacity:0}to{transform:scale(1);opacity:1}}":"";
 const pos=type==="lower-third"?"position:absolute;left:40px;bottom:60px;":"display:inline-block;margin:20px;";
 let body='<div class="w">'+esc(text||"")+(sub?'<div class="s">'+esc(sub)+"</div>":"")+"</div>",script="";
 if(type==="countdown"){body='<div class="w"><span id="t"></span>'+(text?'<div class="s">'+esc(text)+"</div>":"")+"</div>";
  script="<script>let s="+Math.round(minutes*60)+";function f(){const m=String(Math.floor(s/60)).padStart(2,'0'),x=String(s%60).padStart(2,'0');document.getElementById('t').textContent=m+':'+x;if(s>0)s--;}f();setInterval(f,1000);<\/script>";}
 if(type==="clock"){body='<div class="w"><span id="t"></span>'+(text?'<div class="s">'+esc(text)+"</div>":"")+"</div>";
  script="<script>function f(){document.getElementById('t').textContent=new Date().toLocaleTimeString();}f();setInterval(f,1000);<\/script>";}
 const snippet="<!DOCTYPE html><html><head><meta charset='utf-8'><style>body{margin:0;background:transparent;font-family:system-ui,sans-serif}.w{"+pos+"background:"+bg+";color:"+color+";font-size:"+size+"px;font-weight:700;padding:14px 24px;border-radius:12px;"+anim+"}.s{font-size:"+Math.round(size*0.45)+"px;font-weight:400;opacity:.9}</style></head><body>"+body+script+"</body></html>";
 return{ok:true,summary:type+" widget, "+snippet.length+" chars",type,text,subtext:sub,color,bg,size,minutes,snippet,
  obsSteps:["Save snippet as widget.html / 把代码存为 widget.html","OBS: add Browser Source, check Local file / OBS 添加浏览器源并勾选本地文件","Set width/height, refresh when scene active / 设置宽高，场景激活时刷新"]};
}

const api={compute:compute};
if(typeof module!=="undefined"&&module.exports)module.exports=api;
if(typeof window!=="undefined")window.ToolLogic=api;
