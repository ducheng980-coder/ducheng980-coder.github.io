(function(root){
"use strict";
var L={};

L.DATA=[
 ["01","农业","农作物种植、畜牧、渔业"],["02","林业","林木培育、采运"],["03","农产品加工","粮油、果蔬、肉类初加工"],
 ["04","食品制造","糕点、糖果、调味品、保健食品"],["05","饮料制造","酒、茶、饮料"],["06","纺织服装","面料、成衣、鞋帽"],
 ["07","皮革制品","皮具、箱包"],["08","木材家具","板材、家具"],["09","造纸印刷","纸品、印刷、包装"],
 ["10","化工产品","化肥、农药、涂料、日化"],["11","医药制造","中药饮片、中成药、化学药"],
 ["12","橡胶塑料","塑料制品、橡胶制品"],["13","金属制品","钢材、五金、工具"],["14","机械设备","农机、通用设备"],
 ["15","电子产品","手机、电脑、家电"],["16","交通运输设备","汽车、电动车、零部件"],
 ["17","建筑材料","水泥、砖瓦、玻璃"],["18","批发零售","农产品批发、零售"],
 ["19","住宿餐饮","酒店、餐馆、外卖"],["20","物流仓储","快递、冷链、仓储"],
 ["21","信息技术","软件、互联网服务"],["22","金融服务","银行、保险、支付"],
 ["23","房地产","开发、租赁、中介"],["24","教育培训","学校、职业培训"],
 ["25","医疗健康","医院、诊所、体检"],["26","文化娱乐","影视、出版、演出"],
 ["27","旅游服务","旅行社、景区、民宿"],["28","居民服务","家政、维修、美容"],
 ["29","茶叶","绿茶、红茶、普洱茶等"],["30","中药材","三七、天麻、黄精等中药材"],
 ["31","干果坚果","核桃、板栗、干枣"],["32","食用菌","香菇、木耳、松茸"],
 ["33","调味香料","花椒、八角、草果"],["34","蜂蜜蜂产品","蜂蜜、蜂蜡"],
 ["35","花卉园艺","鲜切花、盆栽、种子"],["36","水产海鲜","鱼虾蟹、干海产"],
 ["37","畜禽肉蛋","猪牛羊肉、禽蛋"],["38","粮油米面","大米、面粉、食用油"],
 ["39","酒类","白酒、果酒、啤酒"],["40","化妆品","护肤、彩妆、洗护"]];
L.search=function(q){
 q=(q||"").trim();
 if(!q)return L.DATA;
 return L.DATA.filter(function(r){return r.join(" ").indexOf(q)>=0});
};
L.run=function(v){
 var rows=L.search(v.q);
 if(!rows.length)return "内置分类子集中没找到「"+v.q+"」，换个关键词试试（如：食品、中药材、茶叶）。";
 return "找到"+rows.length+"类（内置常用子集，非完整国家标准目录）：\n"+
  rows.map(function(r){return r[0]+" "+r[1]+"——"+r[2]}).join("\n")+
  "\n\n正式填报请以最新国家标准分类目录为准。";
};

var _origRun=L.run;
L.run=function(v,H,lang){if(lang!=='en')return _origRun(v,H,lang);
return (async function(){

var EN=[["Agriculture","crops, livestock, fishery"],["Forestry","timber growing and harvesting"],["Farm produce processing","grain, fruit, vegetable and meat primary processing"],
["Food manufacturing","pastries, candy, seasonings, health food"],["Beverages","alcohol, tea, drinks"],["Textiles and clothing","fabrics, garments, shoes and hats"],
["Leather goods","leather products, bags"],["Wood and furniture","boards, furniture"],["Paper and printing","paper, printing, packaging"],
["Chemical products","fertilizer, pesticides, coatings, daily chemicals"],["Pharmaceuticals","herbal pieces, patent medicines, chemical drugs"],
["Rubber and plastics","plastic and rubber products"],["Metal products","steel, hardware, tools"],["Machinery","farm machinery, general equipment"],
["Electronics","phones, computers, home appliances"],["Transport equipment","cars, e-bikes, parts"],
["Building materials","cement, bricks, glass"],["Wholesale and retail","farm produce wholesale and retail"],
["Hotels and catering","hotels, restaurants, takeout"],["Logistics and warehousing","express, cold chain, storage"],
["Information technology","software, internet services"],["Financial services","banking, insurance, payments"],
["Real estate","development, leasing, brokerage"],["Education and training","schools, vocational training"],
["Medical and health","hospitals, clinics, checkups"],["Culture and entertainment","film, publishing, performances"],
["Tourism","travel agencies, scenic spots, homestays"],["Resident services","housekeeping, repairs, beauty"],
["Tea","green tea, black tea, Pu'er tea and more"],["Chinese medicinal herbs","sanqi, gastrodia, huangjing and other herbs"],
["Dried fruit and nuts","walnuts, chestnuts, dried dates"],["Edible mushrooms","shiitake, wood ear, matsutake"],
["Spices","Sichuan pepper, star anise, tsaoko"],["Honey and bee products","honey, beeswax"],
["Flowers and gardening","fresh flowers, potted plants, seedlings"],["Handicrafts","ethnic crafts, wood carving, embroidery"],
["Daily necessities","tissues, cleaning, kitchenware"],["Sports and outdoors","fitness gear, outdoor equipment"],
["Pet supplies","pet food, pet care"],["Auto parts and services","parts, repair, maintenance"]];
var q=(v.q||"").trim().toLowerCase();
var rows=L.DATA.map(function(r,i){return [r[0],EN[i][0],EN[i][1]]}).filter(function(r){
 return !q||r.join(" ").toLowerCase().indexOf(q)>=0});
if(!rows.length)return "No match for \""+v.q+"\" in the built-in subset. Try: food, herbs, tea.";
return "Found "+rows.length+" categories (built-in common subset, not the full national standard catalog):\n"+
 rows.map(function(r){return r[0]+" "+r[1]+" - "+r[2]}).join("\n")+
 "\n\nFor official filing, use the latest national standard classification catalog.";

})();
};

if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
