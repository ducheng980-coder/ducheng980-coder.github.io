(function(root){
"use strict";
var L={};

L.DATA=[
 ["中国","86","CN"],["中国香港","852","HK"],["中国台湾","886","TW"],["中国澳门","853","MO"],
 ["日本","81","JP"],["韩国","82","KR"],["美国","1","US"],["加拿大","1","CA"],["英国","44","GB"],
 ["法国","33","FR"],["德国","49","DE"],["意大利","39","IT"],["西班牙","34","ES"],["俄罗斯","7","RU"],
 ["印度","91","IN"],["泰国","66","TH"],["越南","84","VN"],["马来西亚","60","MY"],["新加坡","65","SG"],
 ["印度尼西亚","62","ID"],["菲律宾","63","PH"],["缅甸","95","MM"],["柬埔寨","855","KH"],["老挝","856","LA"],
 ["澳大利亚","61","AU"],["新西兰","64","NZ"],["巴西","55","BR"],["墨西哥","52","MX"],["阿根廷","54","AR"],
 ["南非","27","ZA"],["埃及","20","EG"],["土耳其","90","TR"],["阿联酋","971","AE"],["沙特阿拉伯","966","SA"],
 ["巴基斯坦","92","PK"],["孟加拉国","880","BD"],["尼泊尔","977","NP"],["蒙古","976","MN"],
 ["荷兰","31","NL"],["瑞士","41","CH"],["瑞典","46","SE"],["挪威","47","NO"],["丹麦","45","DK"],
 ["波兰","48","PL"],["乌克兰","380","UA"],["希腊","30","GR"],["葡萄牙","351","PT"],["爱尔兰","353","IE"],
 ["芬兰","358","FI"],["奥地利","43","AT"],["比利时","32","BE"]];
L.search=function(q){
 q=(q||"").trim().replace(/^\+/,"");
 if(!q)return L.DATA;
 return L.DATA.filter(function(r){
  return r[0].indexOf(q)>=0||r[1]===q||r[2].toLowerCase()===q.toLowerCase()});
};
L.run=function(v){
 var rows=L.search(v.q);
 if(!rows.length)return "常用子集中没找到「"+v.q+"」（内置50个国家/地区）。";
 return rows.map(function(r){return r[0]+"  区号 +"+r[1]+"  ISO "+r[2]}).join("\n")+
  "\n\n拨打国际长途：00（或+）+区号+号码（去掉号码开头的0）。";
};

var _origRun=L.run;
L.run=function(v,H,lang){if(lang!=='en')return _origRun(v,H,lang);
return (async function(){

var EN=["China","Hong Kong, China","Taiwan, China","Macao, China","Japan","South Korea","United States","Canada","United Kingdom",
"France","Germany","Italy","Spain","Russia","India","Thailand","Vietnam","Malaysia","Singapore",
"Indonesia","Philippines","Myanmar","Cambodia","Laos","Australia","New Zealand","Brazil","Mexico","Argentina",
"South Africa","Egypt","Turkey","United Arab Emirates","Saudi Arabia","Pakistan","Bangladesh","Nepal","Mongolia",
"Netherlands","Switzerland","Sweden","Norway","Denmark","Poland","Ukraine","Greece","Portugal","Ireland",
"Finland","Austria","Belgium"];
var q=(v.q||"").trim().replace(/^\+/,"").toLowerCase();
var rows=L.DATA.map(function(r,i){return [EN[i],r[1],r[2]]}).filter(function(r){
 return !q||r[0].toLowerCase().indexOf(q)>=0||r[1]===q||r[2].toLowerCase()===q});
if(!rows.length)return "No match for \""+v.q+"\" in the common subset (51 countries/regions built in).";
return rows.map(function(r){return r[0]+"  dialing code +"+r[1]+"  ISO "+r[2]}).join("\n")+
 "\n\nInternational dialing: 00 (or +) + country code + number (drop the leading 0 of the number).";

})();
};

if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
