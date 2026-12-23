"use strict";
const SPECS=[
 {id:"douyin",zh:"抖音",en:"Douyin",w:1080,h:1920,cover:"1080x1440"},
 {id:"shipinhao",zh:"视频号",en:"WeChat Channels",w:1080,h:1260,cover:"1080x1260"},
 {id:"xiaohongshu",zh:"小红书",en:"Xiaohongshu",w:1080,h:1440,cover:"1080x1440"},
 {id:"bilibili",zh:"B站",en:"Bilibili",w:1920,h:1080,cover:"1146x717"},
 {id:"shorts",zh:"Shorts/TikTok/Reels",en:"Shorts/TikTok/Reels",w:1080,h:1920,cover:"1080x1350"}];
function gcd(a,b){return b?gcd(b,a%b):a;}
function compute(input){
 input=input||{};const w=Math.round(+input.width),h=Math.round(+input.height);
 if(!w||!h||w<1||h<1)return{ok:false,error:"width/height required / 请填写宽高"};
 const g=gcd(w,h),rw=w/g,rh=h/g;
 const orientation=w>h?"landscape 横屏":w<h?"portrait 竖屏":"square 方形";
 const fits=SPECS.map(s=>{
  const scaleFit=Math.min(s.w/w,s.h/h),scaleFill=Math.max(s.w/w,s.h/h);
  const cropPercent=+((1-(s.w/s.h)/(w/h)>0?1-(s.w/s.h)/(w/h):1-(w/h)/(s.w/s.h))*100).toFixed(1);
  return{platform:s.id,nameZh:s.zh,nameEn:s.en,spec:s.w+"x"+s.h,cover:s.cover,
   exactRatio:(w/h)===(s.w/s.h),
   fitSize:Math.round(w*scaleFit)+"x"+Math.round(h*scaleFit),
   fillSize:Math.round(w*scaleFill)+"x"+Math.round(h*scaleFill),
   cropPercentWhenFilling:Math.max(0,cropPercent)};});
 const focus=input.platform&&input.platform!=="all"?fits.filter(f=>f.platform===input.platform):fits;
 const safeArea={note:"9:16 estimate / 估算: keep key text inside",topPercent:10,bottomPercent:20,sidePercent:6,
  for1080x1920:{x:65,y:192,width:950,height:1344}};
 return{ok:true,summary:w+"x"+h+" = "+rw+":"+rh+" "+orientation,width:w,height:h,
  ratio:[rw,rh],ratioText:rw+":"+rh,decimal:+(w/h).toFixed(4),orientation,
  megapixels:+(w*h/1e6).toFixed(2),fits:focus.length?focus:fits,allSpecs:SPECS,safeArea,
  note:"Common reference specs; platforms change requirements, verify before publishing. / 常用参考规格，平台要求会变，发布前请核对。"};
}

const api={compute:compute};
if(typeof module!=="undefined"&&module.exports)module.exports=api;
if(typeof window!=="undefined")window.ToolLogic=api;
