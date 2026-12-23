(function(root){
"use strict";
var L={};

L.DATA=[
 ["三七","田七","温","甘、微苦","肝、胃"],["天麻","赤箭","平","甘","肝"],["黄精","老虎姜","平","甘","脾、肺、肾"],
 ["石斛","仙斛","微寒","甘","胃、肾"],["当归","秦归","温","甘、辛","肝、心、脾"],["党参","潞党参","平","甘","脾、肺"],
 ["黄芪","绵芪","微温","甘","脾、肺"],["枸杞子","红耳坠","平","甘","肝、肾"],["菊花","甘菊","微寒","甘、苦","肺、肝"],
 ["金银花","双花","寒","甘","肺、心、胃"],["陈皮","橘皮","温","苦、辛","脾、肺"],["山药","淮山","平","甘","脾、肺、肾"],
 ["茯苓","云苓","平","甘、淡","心、肺、脾、肾"],["甘草","国老","平","甘","心、肺、脾、胃"],
 ["白术","于术","温","甘、苦","脾、胃"],["川芎","芎藭","温","辛","肝、胆、心包"],
 ["丹参","紫丹参","微寒","苦","心、肝"],["红花","草红花","温","辛","心、肝"],
 ["桃仁","桃核仁","平","苦、甘","心、肝、大肠"],["麦冬","麦门冬","微寒","甘、微苦","心、肺、胃"],
 ["玉竹","萎蕤","微寒","甘","肺、胃"],["百合","白百合","寒","甘","心、肺"],
 ["莲子","莲实","平","甘、涩","脾、肾、心"],["芡实","鸡头米","平","甘、涩","脾、肾"],
 ["薏苡仁","薏米","凉","甘、淡","脾、胃、肺"],["山楂","红果","微温","酸、甘","脾、胃、肝"],
 ["决明子","草决明","微寒","甘、苦、咸","肝、大肠"],["桑葚","桑果","寒","甘、酸","心、肝、肾"],
 ["玫瑰花","徘徊花","温","甘、微苦","肝、脾"],["三七花","田七花","凉","甘","肝、胃"]];
L.search=function(q){
 q=(q||"").trim();
 if(!q)return L.DATA;
 return L.DATA.filter(function(r){return r.join(" ").indexOf(q)>=0});
};
L.run=function(v){
 var rows=L.search(v.q);
 if(!rows.length)return "名录中没找到「"+v.q+"」（内置常用30味）。";
 return rows.map(function(r){
  return r[0]+"（别名："+r[1]+"）性"+r[2]+"，味"+r[3]+"，归"+r[4]+"经";
 }).join("\n")+"\n\n注：性味归经为传统本草记载；本工具不提供功效承诺与用量，药用请遵医嘱，孕妇及特殊人群慎用。";
};

var _origRun=L.run;
L.run=function(v,H,lang){if(lang!=='en')return _origRun(v,H,lang);
return (async function(){

var EN=[["Sanqi","Tianqi"],["Tianma","Chijian"],["Huangjing","Laohujiang"],["Shihu","Xianhu"],["Danggui","Qingui"],
["Dangshen","Ludangshen"],["Huangqi","Mianqi"],["Gouqizi (goji)","Hong'erzhui"],["Juhua (chrysanthemum)","Ganju"],
["Jinyinhua (honeysuckle)","Shuanghua"],["Chenpi (tangerine peel)","Jupi"],["Shanyao (yam)","Huaishan"],
["Fuling (poria)","Yunling"],["Gancao (licorice)","Guolao"],["Baizhu","Yushu"],["Chuanxiong","Xiongqiong"],
["Danshen","Zidanshen"],["Honghua (safflower)","Caohonghua"],["Taoren (peach kernel)","Taohere"],["Maidong","Maimendong"],
["Yuzhu","Weirui"],["Baihe (lily bulb)","Baibaihe"],["Lianzi (lotus seed)","Lianshi"],["Qianshi","Jitoumi"],
["Yiyiren (coix seed)","Yimi"],["Shanzha (hawthorn)","Hongguo"],["Juemingzi (cassia seed)","Caojueming"],
["Sangshen (mulberry)","Sangguo"],["Meiguihua (rose)","Paihuihua"],["Sanqihua (sanqi flower)","Tianqihua"]];
var NAT={"温":"warm","平":"neutral","微寒":"slightly cold","寒":"cold","凉":"cool","微温":"slightly warm"};
var FL={"甘":"sweet","微苦":"slightly bitter","苦":"bitter","辛":"pungent","淡":"bland","涩":"astringent","酸":"sour","咸":"salty"};
var MER={"肝":"Liver","胃":"Stomach","脾":"Spleen","肺":"Lung","肾":"Kidney","心":"Heart","胆":"Gallbladder","心包":"Pericardium","大肠":"Large Intestine"};
var tr=function(s,map){return s.split("、").map(function(x){return map[x]||x}).join(", ")};
var q=(v.q||"").trim().toLowerCase();
var rows=L.DATA.map(function(r,i){return [EN[i][0],EN[i][1],NAT[r[2]]||r[2],tr(r[3],FL),tr(r[4],MER)]})
 .filter(function(r){return !q||r.join(" ").toLowerCase().indexOf(q)>=0});
if(!rows.length)return "No match for \""+v.q+"\" in the directory (30 common herbs built in). Try a pinyin name such as sanqi.";
return rows.map(function(r){
 return r[0]+" (also "+r[1]+"): nature "+r[2]+", flavor "+r[3]+", meridians "+r[4];
}).join("\n")+"\n\nNote: nature/flavor/meridians are traditional materia medica records; this tool makes no efficacy claims and gives no dosage. Follow medical advice; pregnant people and special groups should be cautious.";

})();
};

if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
