(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}function r2(n){return Math.round(n*100)/100;}function err(m){return{ok:false,error:m};}

function compute(input){input=input||{};var w={humor:20,kindness:25,cooking:15,talent:15,companionship:20,luck:5};
 var names={humor:'幽默/Humor',kindness:'体贴/Kindness',cooking:'厨艺/Cooking',talent:'才艺/Talent',companionship:'陪伴/Companionship',luck:'幸运/Luck'};
 var total=0,rows=[];for(var k in w){var v=num(input[k]);if(!(v>=0&&v<=10))return err('invalid_'+k);var pts=Math.round(v/10*w[k]*100);total+=pts;rows.push([names[k].split('/')[0],names[k].split('/')[1],pts,pts]);}
 var tierPair=total>=9000?['无价之宝（欢乐点封顶）','Priceless (max cheer points)']:total>=7000?['稀世珍宝级','Rare treasure tier']:total>=5000?['闪闪发光级','Sparkling tier']:total>=3000?['小确幸级','Little-happiness tier']:['潜力股级','Potential tier'];
 return{ok:true,points:total,maxPoints:10000,tier:tierPair[0],tierEn:tierPair[1],display:rows.concat([['欢乐点总分','Total cheer points',total+' / 10000',total+' / 10000'],['趣味评级','Fun tier',tierPair[0],tierPair[1]],['说明','Note','仅供娱乐，人不能用价格衡量','Entertainment only; people cannot be priced']])};}

var api={compute:compute};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
