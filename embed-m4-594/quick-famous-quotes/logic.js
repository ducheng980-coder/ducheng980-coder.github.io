(function(root){
"use strict";
var L={};

L.DATA=[
 ["励志","天行健，君子以自强不息。","《周易》"],["励志","不积跬步，无以至千里。","《荀子》"],
 ["励志","宝剑锋从磨砺出，梅花香自苦寒来。","《警世贤文》"],["励志","长风破浪会有时，直挂云帆济沧海。","李白"],
 ["励志","千磨万击还坚劲，任尔东西南北风。","郑燮"],["励志","山重水复疑无路，柳暗花明又一村。","陆游"],
 ["学习","学而不思则罔，思而不学则殆。","《论语》"],["学习","温故而知新，可以为师矣。","《论语》"],
 ["学习","书山有路勤为径，学海无涯苦作舟。","韩愈"],["学习","问渠那得清如许？为有源头活水来。","朱熹"],
 ["学习","纸上得来终觉浅，绝知此事要躬行。","陆游"],["学习","业精于勤，荒于嬉。","韩愈"],
 ["人生","海内存知己，天涯若比邻。","王勃"],["人生","但愿人长久，千里共婵娟。","苏轼"],
 ["人生","采菊东篱下，悠然见南山。","陶渊明"],["人生","不畏浮云遮望眼，自缘身在最高层。","王安石"],
 ["人生","人生自古谁无死？留取丹心照汗青。","文天祥"],["人生","落红不是无情物，化作春泥更护花。","龚自珍"]];
L.pick=function(theme,n,seed){
 var pool=L.DATA.filter(function(q){return theme==="all"||q[0]===theme});
 var arr=pool.slice(),out=[],s=seed||Math.floor(Math.random()*1e9);
 var rnd=function(){s=(s*1103515245+12345)%2147483648;return s/2147483648};
 n=Math.max(1,Math.min(pool.length,+n||3));
 for(var i=0;i<n;i++)out.push(arr.splice(Math.floor(rnd()*arr.length),1)[0]);
 return out;
};
L.run=function(v){
 return L.pick(v.theme,v.n).map(function(q,i){
  return (i+1)+". "+q[1]+" ——"+q[2]+"（"+q[0]+"）"}).join("\n");
};

var _origRun=L.run;
L.run=function(v,H,lang){if(lang!=='en')return _origRun(v,H,lang);
return (async function(){

var EN=[["Inspiration","As heaven keeps vigor through movement, a gentleman should unremittingly practice self-improvement.","I Ching"],
["Inspiration","Without accumulating small steps, one cannot reach a thousand miles.","Xunzi"],
["Inspiration","A sword's edge comes from grinding; plum fragrance comes from bitter cold.","Xianwen"],
["Inspiration","A time will come to ride the wind and cleave the waves.","Li Bai"],
["Inspiration","Through countless blows it still stands firm, whatever wind blows from any direction.","Zheng Xie"],
["Inspiration","After endless mountains and rivers, there is a village among blossoms.","Lu You"],
["Study","Learning without thinking is labor lost; thinking without learning is perilous.","Analects"],
["Study","Review the old and learn the new, and you may become a teacher.","Analects"],
["Study","The path of learning is diligence; the sea of learning is endless effort.","Han Yu"],
["Study","How can the pond be so clear? Because fresh water keeps flowing in.","Zhu Xi"],
["Study","What comes from paper stays shallow; true knowledge needs practice.","Lu You"],
["Study","Excellence comes from diligence, ruin from play.","Han Yu"],
["Life","A true friend afar brings distant lands near.","Wang Bo"],
["Life","May we live long and share the moonlight though far apart.","Su Shi"],
["Life","Picking chrysanthemums by the eastern fence, I calmly see the southern mountain.","Tao Yuanming"],
["Life","Fear not the clouds that block your view; you stand at the highest level.","Wang Anshi"],
["Life","Since ancient times, who has escaped death? Leave a loyal heart to shine in history.","Wen Tianxiang"],
["Life","Fallen petals are not heartless; they turn to spring mud to nourish flowers.","Gong Zizhen"]];
var themeMap={"Inspiration":"Inspiration","Study":"Study","Life":"Life","all":"all"};
var theme=themeMap[v.theme]||"all";
var pool=EN.filter(function(q){return theme==="all"||q[0]===theme});
var arr=pool.slice(),out=[],n=Math.max(1,Math.min(pool.length,+v.n||3));
for(var i=0;i<n;i++){var j=Math.floor(Math.random()*arr.length);out.push(arr.splice(j,1)[0])}
return out.map(function(q,i){return (i+1)+". "+q[1]+" -- "+q[2]+" ("+q[0]+")"}).join("\n");

})();
};

if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
