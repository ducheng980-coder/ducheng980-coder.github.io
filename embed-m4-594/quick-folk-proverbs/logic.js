(function(root){
"use strict";
var L={};

L.DATA=[
 ["农业","春雨贵如油"],["农业","清明前后，种瓜点豆"],["农业","谷雨前后，栽瓜种豆"],
 ["农业","人误地一时，地误人一年"],["农业","深耕细作，丰产丰收"],["农业","庄稼一枝花，全靠肥当家"],
 ["天气","朝霞不出门，晚霞行千里"],["天气","燕子低飞蛇过道，大雨不久就来到"],
 ["天气","蚂蚁搬家蛇过道，明日必有大雨到"],["天气","天上钩钩云，地上雨淋淋"],
 ["天气","久晴大雾阴，久雨大雾晴"],["天气","东虹日头西虹雨"],
 ["生活","远亲不如近邻"],["生活","家和万事兴"],["生活","吃不穷，穿不穷，算计不到就受穷"],
 ["生活","好记性不如烂笔头"],["生活","路遥知马力，日久见人心"],["生活","众人拾柴火焰高"],
 ["生活","磨刀不误砍柴工"],["生活","一年之计在于春，一日之计在于晨"],
 ["生活","冬吃萝卜夏吃姜"],["生活","饭后百步走，活到九十九"],
 ["生活","笑一笑，十年少"],["生活","勤是摇钱树，俭是聚宝盆"],
 ["农业","白露早，寒露迟，秋分种麦正当时"],["天气","八月十五云遮月，正月十五雪打灯"],
 ["生活","有理走遍天下，无理寸步难行"],["生活","吃一堑，长一智"],
 ["农业","水是庄稼血，肥是庄稼粮"],["天气","南风吹到底，北风来还礼"]];
L.search=function(q){
 q=(q||"").trim();
 if(!q)return null;
 return L.DATA.filter(function(r){return r[0].indexOf(q)>=0||r[1].indexOf(q)>=0});
};
L.random=function(n,seed){
 var arr=L.DATA.slice(),out=[],s=seed||Math.floor(Math.random()*1e9);
 var rnd=function(){s=(s*1103515245+12345)%2147483648;return s/2147483648};
 for(var i=0;i<Math.min(n,arr.length);i++)out.push(arr.splice(Math.floor(rnd()*arr.length),1)[0]);
 return out;
};
L.run=function(v){
 var rows=L.search(v.q);
 if(rows===null)rows=L.random(5);
 if(!rows.length)return "没找到含「"+v.q+"」的谚语，换个词试试（农业/天气/生活）。";
 return rows.map(function(r,i){return (i+1)+". 【"+r[0]+"】"+r[1]}).join("\n");
};

var _origRun=L.run;
L.run=function(v,H,lang){if(lang!=='en')return _origRun(v,H,lang);
return (async function(){

var EN=[["Farming","Spring rain is as precious as oil"],["Farming","Around Qingming, plant melons and beans"],
["Farming","Around Guyu, plant melons and beans"],["Farming","Delay the land a moment, and it delays you a year"],
["Farming","Deep plowing and careful tending bring a rich harvest"],["Farming","Crops are like flowers; fertilizer is their parent"],
["Weather","Red sky in the morning, stay home; red sky at night, travel far"],
["Weather","Swallows fly low and snakes cross the road: heavy rain is near"],
["Weather","Ants move house and snakes cross the road: rain tomorrow"],
["Weather","Hook-shaped clouds in the sky, rain on the ground"],
["Weather","Fog after long sun means cloud; fog after long rain means clear skies"],
["Weather","Rainbow in the east, sun; rainbow in the west, rain"],
["Life","A near neighbor is better than a distant relative"],["Life","A harmonious family prospers in everything"],
["Life","Eating and clothing will not ruin you; poor planning will"],
["Life","A good memory is no match for a worn pen"],["Life","Distance tests a horse's strength; time reveals a person's heart"],
["Life","Many hands make light work"],["Life","Sharpening the axe does not delay cutting wood"],
["Life","The year's plan starts in spring; the day's plan starts in the morning"],
["Life","Eat radish in winter and ginger in summer"],["Life","Walk a hundred steps after meals and live to ninety-nine"],
["Life","A smile makes you ten years younger"],["Life","Diligence is a money tree; thrift is a treasure bowl"],
["Farming","Early at Bailu, late at Hanlu; the autumn equinox is right for wheat"],
["Weather","The moon of the 15th hides on the 16th; snow of the 15th shows on the lanterns"],
["Life","With reason you can go anywhere; without it, not one step"],
["Life","A fall into a pit, a gain in wisdom"],["Farming","Water is the blood of crops; fertilizer is their food"],
["Weather","South wind blows to the end; north wind returns the courtesy"]];
var q=(v.q||"").trim().toLowerCase();
var rows=q?EN.filter(function(r){return r[0].toLowerCase().indexOf(q)>=0||r[1].toLowerCase().indexOf(q)>=0}):null;
if(rows===null){var arr=EN.slice();rows=[];for(var i=0;i<5;i++){var j=Math.floor(Math.random()*arr.length);rows.push(arr.splice(j,1)[0])}}
if(!rows.length)return "No proverb matching \""+v.q+"\". Try a category: Farming, Weather, Life.";
return rows.map(function(r,i){return (i+1)+". ["+r[0]+"] "+r[1]}).join("\n");

})();
};

if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
