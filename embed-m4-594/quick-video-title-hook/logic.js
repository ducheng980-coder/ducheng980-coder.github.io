(function(root){
"use strict";
var L={};

L.titles=function(topic,platform,kind){
 var t=(topic||"").trim()||"这个话题";
 var tpl={
 "干货":["{t}，3个步骤讲清楚","新手必看：{t}的正确做法","{t}别乱来，先看完这条","一分钟学会{t}","{t}全攻略（建议收藏）"],
 "避坑":["{t}最容易踩的3个坑","别再这样{t}了！","{t}之前，先避开这几个误区","90%的人{t}都做错了","{t}避坑清单，照着查"],
 "测评":["{t}实测：到底值不值得","{t}横向对比，结果没想到","亲测{t}，优缺点一次说清","{t}怎么选？看完再决定"],
 "故事":["我{t}的真实经历","{t}这件事，我走了弯路","从0到1：{t}全记录","{t}之后，我才明白这件事"]};
 var hooks=["先别划走，{t}有个关键点很多人不知道。","如果你也在{t}，这3秒一定要看完。","{t}做错一步，后面全白费。","我把{t}的经验压缩成一句话：先看结论。","结尾有清单，{t}照着做就行。"];
 var pick=(tpl[kind]||tpl["干货"]).map(function(s){return s.replace("{t}",t)});
 return {titles:pick,hooks:hooks.map(function(s){return s.replace("{t}",t)}),platform:platform};
};
L.run=function(v){var r=L.titles(v.topic,v.platform,v.kind);
 return "【"+r.platform+"标题候选】\n"+r.titles.map(function(s,i){return (i+1)+". "+s}).join("\n")+
 "\n\n【3秒开场钩子】\n"+r.hooks.map(function(s,i){return (i+1)+". "+s}).join("\n")+
 "\n\n提示：标题须与内容一致，不夸大、不写未证实的功效或数据。";};

var _origRun=L.run;
L.run=function(v,H,lang){if(lang!=='en')return _origRun(v,H,lang);
return (async function(){

var t=((v.topic||"").trim())||"this topic";
var kindMap={"How-to":"howto","Pitfalls":"pitfalls","Review":"review","Story":"story","干货":"howto","避坑":"pitfalls","测评":"review","故事":"story"};
var tpl={howto:["{t}, explained in 3 steps","Beginners must see: the right way to do {t}","Do not rush {t}; watch this first","Learn {t} in one minute","{t}: the complete guide (save this)"],
pitfalls:["The 3 easiest mistakes in {t}","Stop doing {t} like this","Avoid these traps before {t}","90% of people get {t} wrong","{t} checklist: check before you start"],
review:["{t} tested: is it worth it","{t} compared side by side, surprising result","I tried {t}: pros and cons in one video","How to choose {t}? Watch before deciding"],
story:["My real experience with {t}","{t}: the detours I took","From 0 to 1: my full {t} record","After {t}, I finally understood this"]};
var hooks=["Do not scroll away: one key point about {t} most people miss.","If you are into {t}, watch these 3 seconds.","One wrong step in {t} wastes everything after it.","I compressed my {t} experience into one line: conclusion first.","Checklist at the end: just follow it for {t}."];
var pick=(tpl[kindMap[v.kind]]||tpl.howto).map(function(s){return s.replace("{t}",t)});
return "["+(v.platform||"Video")+" title candidates]\n"+pick.map(function(s,i){return (i+1)+". "+s}).join("\n")+
"\n\n[3-second opening hooks]\n"+hooks.map(function(s,i){return (i+1)+". "+s}).join("\n")+
"\n\nNote: titles must match the content; do not exaggerate or claim unverified effects or data.";

})();
};

if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
