(function(root){
"use strict";
var L={};

L.convert=function(dateStr){
 var parts=(dateStr||"").split("-").map(Number);
 if(parts.length!==3||parts.some(isNaN))throw new Error("日期格式不对");
 var d=new Date(parts[0],parts[1]-1,parts[2]);
 var lunar=new Intl.DateTimeFormat("zh-u-ca-chinese",{dateStyle:"full"}).format(d);
 var animals=["鼠","牛","虎","兔","龙","蛇","马","羊","猴","鸡","狗","猪"];
 // 农历年以立春/正月初一为界，此处用农历年份数字推算生肖
 var m=lunar.match(/(\d{4})/);
 var year=m?+m[1]:parts[0];
 var zodiac=animals[((year-4)%12+12)%12];
 return {lunar:lunar,zodiac:zodiac,year:year};
};
L.run=function(v){
 try{var r=L.convert(v.date)}catch(e){return "请选择有效日期。"}
 return "公历："+v.date+"\n农历："+r.lunar+"\n生肖："+r.zodiac+"（农历"+r.year+"年）"+
  "\n\n说明：农历由浏览器内置中国历法换算；农历转公历请逐日试填公历日期对照。";
};

var _origRun=L.run;
L.run=function(v,H,lang){if(lang!=='en')return _origRun(v,H,lang);
return (async function(){

var parts=(v.date||"").split("-").map(Number);
if(parts.length!==3||parts.some(isNaN))return "Please choose a valid date.";
var d=new Date(parts[0],parts[1]-1,parts[2]);
var lunar=new Intl.DateTimeFormat("en-u-ca-chinese",{dateStyle:"full"}).format(d);
var m=lunar.match(/(\d{4})/); var year=m?+m[1]:parts[0];
var animals=["Rat","Ox","Tiger","Rabbit","Dragon","Snake","Horse","Goat","Monkey","Rooster","Dog","Pig"];
var zodiac=animals[((year-4)%12+12)%12];
return "Gregorian: "+v.date+"\nLunar: "+lunar+"\nZodiac: "+zodiac+" (lunar year "+year+")"+
 "\n\nNote: the lunar date is converted with the browser's built-in Chinese calendar; to go from lunar to Gregorian, try Gregorian dates day by day.";

})();
};

if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
