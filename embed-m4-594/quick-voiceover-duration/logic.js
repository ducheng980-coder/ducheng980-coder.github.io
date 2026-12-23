(function(root){
"use strict";
var L={};

L.estimate=function(text,speed){
 var clean=(text||"").replace(/\s+/g,"");
 var chars=Array.from(clean).length;
 var pauses=((text||"").match(/[。！？；.!?;]/g)||[]).length*0.4+((text||"").match(/[，、,]/g)||[]).length*0.15;
 var sp=Math.max(60,Math.min(600,+speed||240));
 var sec=chars/sp*60+pauses;
 return {chars:chars,seconds:sec,perSec:sp/60,
   budget:{15:Math.round(sp/60*15),30:Math.round(sp/60*30),60:Math.round(sp/60*60)}};
};
L.fmt=function(sec){var m=Math.floor(sec/60),s=Math.round(sec%60);return m>0?m+"分"+s+"秒":s+"秒"};
L.run=function(v){var r=L.estimate(v.text,v.speed);
 return "字数（不含空白）："+r.chars+"\n预计朗读时长：约"+L.fmt(r.seconds)+"（"+r.seconds.toFixed(1)+"秒，含标点停顿估算）\n"+
 "当前语速每秒约"+r.perSec.toFixed(1)+"字\n卡时长字数参考：15秒≈"+r.budget[15]+"字，30秒≈"+r.budget[30]+"字，60秒≈"+r.budget[60]+"字\n"+
 (r.seconds<=15?"结论：15秒内可读完。":r.seconds<=30?"结论：适合30秒视频。":r.seconds<=60?"结论：适合60秒视频。":"结论：超过60秒，建议删减或分段。");};

var _origRun=L.run;
L.run=function(v,H,lang){if(lang!=='en')return _origRun(v,H,lang);
return (async function(){

var r=L.estimate(v.text,v.speed);
var fmt=function(sec){var m=Math.floor(sec/60),s=Math.round(sec%60);return m>0?m+"m "+s+"s":s+"s"};
return "Characters (no spaces): "+r.chars+"\nEstimated reading time: about "+fmt(r.seconds)+" ("+r.seconds.toFixed(1)+"s, incl. punctuation pauses)\n"+
"Current pace: about "+r.perSec.toFixed(1)+" chars/sec\nCharacter budgets: 15s = "+r.budget[15]+", 30s = "+r.budget[30]+", 60s = "+r.budget[60]+"\n"+
(r.seconds<=15?"Conclusion: fits within 15 seconds.":r.seconds<=30?"Conclusion: fits a 30-second video.":r.seconds<=60?"Conclusion: fits a 60-second video.":"Conclusion: over 60 seconds; trim or split it.");

})();
};

if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
