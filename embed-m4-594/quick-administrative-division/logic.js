(function(root){
"use strict";
var L={};

L.DATA=[
 ["110000","北京市","北京"],["120000","天津市","天津"],["130000","河北省","石家庄"],["140000","山西省","太原"],
 ["150000","内蒙古自治区","呼和浩特"],["210000","辽宁省","沈阳"],["220000","吉林省","长春"],["230000","黑龙江省","哈尔滨"],
 ["310000","上海市","上海"],["320000","江苏省","南京"],["330000","浙江省","杭州"],["340000","安徽省","合肥"],
 ["350000","福建省","福州"],["360000","江西省","南昌"],["370000","山东省","济南"],["410000","河南省","郑州"],
 ["420000","湖北省","武汉"],["430000","湖南省","长沙"],["440000","广东省","广州"],["450000","广西壮族自治区","南宁"],
 ["460000","海南省","海口"],["500000","重庆市","重庆"],["510000","四川省","成都"],["520000","贵州省","贵阳"],
 ["530000","云南省","昆明"],["540000","西藏自治区","拉萨"],["610000","陕西省","西安"],["620000","甘肃省","兰州"],
 ["630000","青海省","西宁"],["640000","宁夏回族自治区","银川"],["650000","新疆维吾尔自治区","乌鲁木齐"],
 ["710000","台湾省","台北"],["810000","香港特别行政区","香港"],["820000","澳门特别行政区","澳门"]];
L.search=function(q){
 q=(q||"").trim();
 if(!q)return L.DATA;
 return L.DATA.filter(function(r){return r.join(" ").indexOf(q)>=0});
};
L.run=function(v){
 var rows=L.search(v.q);
 if(!rows.length)return "省级子集中没找到「"+v.q+"」。本工具内置省级行政区，市县级代码请查民政部最新区划代码表。";
 return rows.map(function(r){return r[0]+"  "+r[1]+"  省会/首府："+r[2]}).join("\n")+
  "\n\n注：内置省级子集（34个），市县级未收录。";
};

var _origRun=L.run;
L.run=function(v,H,lang){if(lang!=='en')return _origRun(v,H,lang);
return (async function(){

var EN=[["Beijing","Beijing"],["Tianjin","Tianjin"],["Hebei","Shijiazhuang"],["Shanxi","Taiyuan"],
["Inner Mongolia","Hohhot"],["Liaoning","Shenyang"],["Jilin","Changchun"],["Heilongjiang","Harbin"],
["Shanghai","Shanghai"],["Jiangsu","Nanjing"],["Zhejiang","Hangzhou"],["Anhui","Hefei"],
["Fujian","Fuzhou"],["Jiangxi","Nanchang"],["Shandong","Jinan"],["Henan","Zhengzhou"],
["Hubei","Wuhan"],["Hunan","Changsha"],["Guangdong","Guangzhou"],["Guangxi","Nanning"],
["Hainan","Haikou"],["Chongqing","Chongqing"],["Sichuan","Chengdu"],["Guizhou","Guiyang"],
["Yunnan","Kunming"],["Tibet","Lhasa"],["Shaanxi","Xi'an"],["Gansu","Lanzhou"],
["Qinghai","Xining"],["Ningxia","Yinchuan"],["Xinjiang","Urumqi"],
["Taiwan","Taipei"],["Hong Kong","Hong Kong"],["Macao","Macao"]];
var q=(v.q||"").trim().toLowerCase();
var rows=L.DATA.map(function(r,i){return [r[0],EN[i][0],EN[i][1]]}).filter(function(r){
 return !q||r.join(" ").toLowerCase().indexOf(q)>=0||r[0].indexOf(q)>=0});
if(!rows.length)return "No match for \""+v.q+"\" in the provincial subset. This tool covers provincial-level divisions; for city/county codes see the latest official code table.";
return rows.map(function(r){return r[0]+"  "+r[1]+"  Capital: "+r[2]}).join("\n")+
 "\n\nNote: built-in provincial subset (34 entries); city and county levels are not included.";

})();
};

if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
