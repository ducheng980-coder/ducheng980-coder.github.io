"use strict";
const PLAT={douyin:{zh:"抖音",en:"Douyin",tags:["#干货分享","#涨知识"]},xiaohongshu:{zh:"小红书",en:"Xiaohongshu",tags:["#好物分享","#日常记录"]},bilibili:{zh:"B站",en:"Bilibili",tags:["#知识分享","#教程"]},shipinhao:{zh:"视频号",en:"WeChat Channels",tags:["#生活小妙招"]},youtube:{zh:"YouTube Shorts",en:"YouTube Shorts",tags:["#shorts","#tips"]}};
function compute(input){
 input=input||{};const topic=String(input.topic||"").trim();
 if(!topic)return{ok:false,error:"topic required / 请填写主题"};
 const platform=PLAT[input.platform]?input.platform:"douyin";
 const duration=[15,30,60,90].includes(+input.duration)?+input.duration:30;
 const style=["tips","story","review","funny"].includes(input.style)?input.style:"tips";
 const audience=String(input.audience||"").trim();
 const en=input.lang==="en";
 const hookZh={tips:"别再乱做了！"+topic+"，记住这3点就够了",story:"我差点因为"+topic+"吃大亏，后来才搞明白",review:topic+"到底值不值得？实测给你看",funny:"当我认真研究"+topic+"之后，整个人都不好了"}[style];
 const hookEn={tips:"Stop guessing: 3 things to know about "+topic,story:"I almost got burned by "+topic+" — here's what I learned",review:"Is "+topic+" worth it? I tested it",funny:"I looked into "+topic+" and now I can't unsee it"}[style];
 const hook=en?hookEn:hookZh;
 const body=duration-6; // hook 3 + cta 3
 const seg=[["钩子 Hook",3,hook],
  ["痛点 Pain",Math.round(body*0.25),en?("The common mistake with "+topic):(topic+"最常见的坑，很多人第一步就错了")],
  ["方法 Method",Math.round(body*0.45),en?"Show the 3 steps on camera, one close-up each":"三步演示：每步一个特写镜头，边做边说要点"],
  ["证据 Proof",0,en?"Before/after or result shot":"前后对比或结果画面，停留2秒让观众看清"],
  ["行动号召 CTA",3,en?"Follow for part 2; comment your question":"关注看下集，评论区留下你的问题"]];
 seg[3][1]=duration-seg[0][1]-seg[1][1]-seg[2][1]-seg[4][1];
 let t=0;const scenes=seg.map(s=>{const sc={name:s[0],start:t,end:t+s[1],seconds:s[1],line:s[2],shot:en?"Vertical 9:16, face or hands close-up":"竖屏9:16，人脸或手部特写"};t+=s[1];return sc;});
 const titles=en?[topic+": 3 things nobody tells you","I tried "+topic+" for a week","Stop doing "+topic+" wrong",topic+" explained in "+duration+"s","Before you try "+topic+", watch this"]
  :[topic+"，记住这3点就够了","我试了一周"+topic+"，结果出乎意料","别再这样做"+topic+"了",duration+"秒讲清"+topic,"做"+topic+"之前，先看完这条"];
 const hashtags=[...PLAT[platform].tags,"#"+topic.replace(/\s+/g,"")].concat(audience?["#"+audience]:[]);
 return{ok:true,summary:PLAT[platform][en?"en":"zh"]+" "+duration+"s, "+scenes.length+" scenes",
  topic,platform,duration,style,audience,hook,scenes,titles,hashtags,
  checklist:en?["Hook in first 3s, big captions","Shoot vertical 9:16","Pin a comment question"]:["前3秒出钩子+大字幕","竖屏9:16拍摄","置顶一条提问评论"],
  scriptText:scenes.map(s=>"["+s.start+"-"+s.end+"s] "+s.name+": "+s.line).join("\n")};
}

const api={compute:compute};
if(typeof module!=="undefined"&&module.exports)module.exports=api;
if(typeof window!=="undefined")window.ToolLogic=api;
