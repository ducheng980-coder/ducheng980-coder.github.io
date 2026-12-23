"use strict";
function compute(input){
 input=input||{};
 const names=(Array.isArray(input.guests)?input.guests:String(input.text||"").split(/\n/)).map(s=>String(s).trim()).filter(Boolean).slice(0,9);
 if(!names.length)return{ok:false,error:"no guests / 无嘉宾名单"};
 const layout=["grid","speaker","side"].includes(input.layout)?input.layout:"grid";
 const ratio=["16:9","9:16","1:1"].includes(input.ratio)?input.ratio:"16:9";
 const n=names.length;const slots=[];
 const R=(v)=>+v.toFixed(2);
 if(layout==="speaker"&&n>1){slots.push({name:names[0],x:0,y:0,w:72,h:100});
  const h=100/(n-1);for(let i=1;i<n;i++)slots.push({name:names[i],x:72,y:R((i-1)*h),w:28,h:R(h)});}
 else if(layout==="side"&&n>1){const w=100/n;names.forEach((name,i)=>slots.push({name,x:R(i*w),y:0,w:R(w),h:100}));}
 else{const cols=Math.ceil(Math.sqrt(n)),rows=Math.ceil(n/cols);
  names.forEach((name,i)=>slots.push({name,x:R((i%cols)*100/cols),y:R(Math.floor(i/cols)*100/rows),w:R(100/cols),h:R(100/rows)}));}
 return{ok:true,summary:n+" guest(s), "+layout+" "+ratio,layout,ratio,count:n,slots,
  obsChecklist:["Create one OBS scene per layout / 每种布局建一个 OBS 场景",
   "Add each guest as window/display capture from your meeting app / 每位嘉宾用会议软件窗口捕获加入",
   "Position each source using the slot % above (canvas 1920x1080: x% of 1920) / 按上方百分比摆放（1920x1080 画布换算）",
   "Add name labels under each slot / 每格下方加名字标签","Test audio levels before going live / 开播前测音量"],
  note:"Local layout preview only: no P2P connection, no room link. / 仅本地布局预览：不建 P2P 连接、不生成房间链接。"};
}

const api={compute:compute};
if(typeof module!=="undefined"&&module.exports)module.exports=api;
if(typeof window!=="undefined")window.ToolLogic=api;
