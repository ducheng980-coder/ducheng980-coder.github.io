(function(root){
"use strict";
var L={};

L.DATA=[
 ["王","姬姓，周灵王太子晋之后","太原、琅琊"],["李","嬴姓，皋陶之后，唐朝国姓","陇西、赵郡"],
 ["张","姬姓，黄帝之孙挥始制弓矢","清河、范阳"],["刘","祁姓，尧帝之后，汉朝国姓","彭城、沛国"],
 ["陈","妫姓，舜帝之后陈胡公","颍川、汝南"],["杨","姬姓，周宣王之子尚父","弘农、天水"],
 ["黄","嬴姓，伯益之后黄国","江夏"],["周","姬姓，周平王少子","汝南、庐江"],
 ["吴","姬姓，周太王之子泰伯","延陵、渤海"],["徐","嬴姓，伯益之后徐国","东海"],
 ["孙","姬姓，卫武公之后惠孙","乐安、富春"],["胡","妫姓，陈胡公谥号","安定、淮阳"],
 ["朱","曹姓，邾国之后","沛国、吴郡"],["高","姜姓，齐太公之后高傒","渤海、广陵"],
 ["林","子姓，比干之后坚避难长林","西河、下邳"],["何","姬姓，韩王安之后音转","庐江、东海"],
 ["郭","姬姓，周文王弟虢叔","太原、华阴"],["马","嬴姓，赵奢封马服君","扶风、邯郸"],
 ["罗","熊姓，罗国之后","豫章、长沙"],["梁","嬴姓，伯益之后梁国","安定、河南"],
 ["宋","子姓，宋国之后","广平、敦煌"],["郑","姬姓，周宣王弟郑桓公","荥阳"],
 ["谢","姜姓，申伯之后谢邑","陈郡、会稽"],["韩","姬姓，晋国韩武子","南阳、昌黎"],
 ["唐","祁姓，尧帝之后唐国","晋阳、北海"],["冯","姬姓，周文王之后冯国","长乐、始平"],
 ["于","姬姓，周武王之子邘叔","河南、东海"],["董","己姓，董父豢龙","陇西、济阳"],
 ["萧","子姓，宋国萧邑","兰陵、河南"],["程","姬姓，周宣王弟程伯休父","广平、安定"]];
L.search=function(q){
 q=(q||"").trim();
 if(!q)return L.DATA;
 return L.DATA.filter(function(r){return r[0]===q||r.join(" ").indexOf(q)>=0});
};
L.run=function(v){
 var rows=L.search(v.q);
 if(!rows.length)return "内置常用30姓中没找到「"+v.q+"」。";
 return rows.map(function(r){return r[0]+"姓：起源（传统说法）"+r[1]+"；郡望："+r[2]}).join("\n")+
  "\n\n注：姓氏起源多为传统谱牒说法，各支派可能不同，仅供参考。";
};

var _origRun=L.run;
L.run=function(v,H,lang){if(lang!=='en')return _origRun(v,H,lang);
return (async function(){

var EN=[["Wang","Ji surname; descendants of Prince Jin of King Ling of Zhou","Taiyuan, Langya"],
["Li","Ying surname; descendants of Gaoyao; imperial surname of Tang","Longxi, Zhao"],
["Zhang","Ji surname; Hui, grandson of the Yellow Emperor, first made bows and arrows","Qinghe, Fanyang"],
["Liu","Qi surname; descendants of Emperor Yao; imperial surname of Han","Pengcheng, Pei"],
["Chen","Gui surname; Duke Hu of Chen, descendant of Emperor Shun","Yingchuan, Runan"],
["Yang","Ji surname; Shangfu, son of King Xuan of Zhou","Hongnong, Tianshui"],
["Huang","Ying surname; the state of Huang, descendants of Boyi","Jiangxia"],
["Zhou","Ji surname; younger son of King Ping of Zhou","Runan, Lujiang"],
["Wu","Ji surname; Taibo, son of King Tai of Zhou","Yanling, Bohai"],
["Xu","Ying surname; the state of Xu, descendants of Boyi","Donghai"],
["Sun","Ji surname; Huisun, descendant of Duke Wu of Wei","Le'an, Fuchun"],
["Hu","Gui surname; posthumous name of Duke Hu of Chen","Anding, Huaiyang"],
["Zhu","Cao surname; descendants of the state of Zhu","Pei, Wu"],
["Gao","Jiang surname; Gao Xi, descendant of Jiang Ziya of Qi","Bohai, Guangling"],
["Lin","Zi surname; Jian, descendant of Bi Gan, took refuge in a forest","Xihe, Xiapi"],
["He","Ji surname; sound change from Han, after King An of Han","Lujiang, Donghai"],
["Guo","Ji surname; Guo Shu, younger brother of King Wen of Zhou","Taiyuan, Huayin"],
["Ma","Ying surname; Zhao She was enfeoffed as Lord Mafu","Fufeng, Handan"],
["Luo","Xiong surname; descendants of the state of Luo","Yuzhang, Changsha"],
["Liang","Ying surname; the state of Liang, descendants of Boyi","Anding, Henan"],
["Song","Zi surname; descendants of the state of Song","Guangping, Dunhuang"],
["Zheng","Ji surname; Duke Huan of Zheng, younger brother of King Xuan of Zhou","Xingyang"],
["Xie","Jiang surname; Xie town of Shen Bo","Chen, Kuaiji"],
["Han","Ji surname; Han Wuzi of Jin","Nanyang, Changli"],
["Tang","Qi surname; the state of Tang, descendants of Emperor Yao","Jinyang, Beihai"],
["Feng","Ji surname; the state of Feng, descendants of King Wen of Zhou","Changle, Shiping"],
["Yu","Ji surname; Shu of Yu, son of King Wu of Zhou","Henan, Donghai"],
["Dong","Ji surname; Dongfu who raised dragons","Longxi, Jiyang"],
["Xiao","Zi surname; Xiao town of the state of Song","Lanling, Henan"],
["Cheng","Ji surname; Cheng Bo Xiufu, younger brother of King Xuan of Zhou","Guangping, Anding"]];
var q=(v.q||"").trim().toLowerCase();
var rows=EN.filter(function(r){return !q||r[0].toLowerCase()===q||r[0].toLowerCase().indexOf(q)===0});
if(!rows.length)return "No match for \""+v.q+"\" among the 30 common surnames built in. Try a pinyin surname such as Wang.";
return rows.map(function(r){return r[0]+": origin (traditional account) "+r[1]+"; ancestral seats: "+r[2]}).join("\n")+
 "\n\nNote: surname origins are mostly traditional genealogy accounts and may differ by branch; for reference only.";

})();
};

if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
