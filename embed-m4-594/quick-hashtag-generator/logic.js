(function(root){
"use strict";
var L={};

L.tags=function(topic,platform){
 var words=(topic||"").split(/[\s,，、]+/).filter(Boolean);
 if(!words.length)words=["日常分享"];
 var base=words.slice();
 var suffix={"抖音":["上热门","干货分享","涨知识","生活小技巧"],"小红书":["日常","好物分享","生活记录","避坑指南"],
  "B站":["知识分享","教程","实测"],"视频号":["生活","健康生活","日常分享"]}[platform]||[];
 var combos=[];
 words.forEach(function(w){combos.push(w);combos.push(w+"教程");combos.push(w+"怎么选");combos.push("新手"+w)});
 if(words.length>1)combos.push(words.join(""));
 var all=base.concat(combos,suffix);
 var seen={},out=[];
 all.forEach(function(x){if(!seen[x]){seen[x]=1;out.push("#"+x)}});
 return out.slice(0,20);
};
L.run=function(v){var t=L.tags(v.topic,v.platform);
 return v.platform+"话题标签（"+t.length+"个）：\n"+t.join(" ")+"\n\n建议：正文里放5-10个最贴合的，不要堆无关热门标签。";};

var _origRun=L.run;
L.run=function(v,H,lang){if(lang!=='en')return _origRun(v,H,lang);
return (async function(){

var words=(v.topic||"").split(/[\s,]+/).filter(Boolean);
if(!words.length)words=["dailyshare"];
var suffix={"Douyin":["trending","howto","learnontiktok","lifetips"],"Xiaohongshu":["daily","goodfinds","lifelog","pitfalls"],
"Bilibili":["knowledge","tutorial","tested"],"Channels":["life","healthylife","dailyshare"],"WeChat Channels":["life","healthylife","dailyshare"]}[v.platform]||[];
var combos=[];words.forEach(function(w){combos.push(w);combos.push(w+"tutorial");combos.push("howto"+w);combos.push("beginner"+w)});
if(words.length>1)combos.push(words.join(""));
var seen={},out=[];words.concat(combos,suffix).forEach(function(x){x=x.replace(/\s+/g,"");if(x&&!seen[x]){seen[x]=1;out.push("#"+x)}});
out=out.slice(0,20);
return (v.platform||"Platform")+" hashtags ("+out.length+"):\n"+out.join(" ")+"\n\nTip: use the 5-10 most relevant tags in the post; do not pile on unrelated trending tags.";

})();
};

if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
