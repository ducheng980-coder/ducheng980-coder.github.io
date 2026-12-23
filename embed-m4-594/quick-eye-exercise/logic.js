(function(root){
"use strict";
var L={};

L.STEPS=[
 "第一节 按揉攒竹穴：双手拇指按揉眉头内侧凹陷处，8拍×4。",
 "第二节 按压睛明穴：食指按压内眼角上方，8拍×4。",
 "第三节 按揉四白穴：食指按揉眼眶下缘正中凹陷处，8拍×4。",
 "第四节 按太阳穴轮刮眼眶：拇指按太阳穴，食指轮刮眼眶，8拍×4。",
 "第五节 按揉风池穴：双手按揉后颈发际两侧凹陷处，8拍×4。",
 "第六节 揉捏耳垂脚趾抓地：揉捏耳垂，同时脚趾抓地，8拍×4。"];
L.advice=function(minutes){
 minutes=Math.max(0,+minutes||0);
 if(minutes<20)return "用眼"+minutes+"分钟，还在20分钟内，继续保持，每20分钟远眺一次。";
 if(minutes<60)return "已连续用眼"+minutes+"分钟，建议现在远眺6米外20秒（20-20-20法则），并做一节眼保健操。";
 return "已连续用眼"+minutes+"分钟，明显过久：请立刻休息5-10分钟，远眺+活动身体，再回来。";
};
L.run=function(v){
 return L.advice(v.minutes)+"\n\n眼保健操步骤（每节约30秒，全套约5分钟）：\n"+
  L.STEPS.join("\n")+"\n\n注：手要洗净、指甲剪短；眼部不适持续请就医，本工具不作医疗判断。";
};

var _origRun=L.run;
L.run=function(v,H,lang){if(lang!=='en')return _origRun(v,H,lang);
return (async function(){

var m=Math.max(0,+v.minutes||0);
var advice=m<20?"You have used your eyes for "+m+" minutes, still within 20 minutes. Keep it up and look far away every 20 minutes.":
 m<60?"You have used your eyes for "+m+" minutes straight. Look at something 6m away for 20 seconds now (20-20-20 rule) and do one set of eye exercises.":
 "You have used your eyes for "+m+" minutes straight, far too long: rest 5-10 minutes now, look far away and move your body before coming back.";
var steps=["1. Press the Cuanzhu points: thumbs on the inner ends of the eyebrows, 8 beats x4.",
"2. Press the Jingming points: index fingers above the inner corners of the eyes, 8 beats x4.",
"3. Press the Sibai points: index fingers in the hollows below the eye sockets, 8 beats x4.",
"4. Press the temples and scrape around the eye sockets: thumbs on temples, index fingers circle the sockets, 8 beats x4.",
"5. Press the Fengchi points: both hands on the hollows at the back of the neck by the hairline, 8 beats x4.",
"6. Pinch the earlobes while gripping the floor with your toes, 8 beats x4."];
return advice+"\n\nEye exercise steps (about 30s each, about 5 minutes total):\n"+steps.join("\n")+
 "\n\nNote: wash hands and trim nails first; if eye discomfort persists, see a doctor. This tool makes no medical judgment.";

})();
};

if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
