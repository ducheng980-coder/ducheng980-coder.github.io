(function(root){
"use strict";
var L={};

L.Q=[
 ["什么东西越洗越脏？","水"],["什么门永远关不上？","球门"],["什么布剪不断？","瀑布"],
 ["什么人一年只上一天班？","圣诞老人"],["什么蛋不能吃？","脸蛋"],["什么车寸步难行？","风车"],
 ["什么书谁也没见过？","天书"],["什么瓜不能吃？","傻瓜"],["什么球不能踢？","眼球"],
 ["什么伞不能挡雨？","降落伞"],["什么河里没有水？","银河"],["什么山上没有石头？","冰山"],
 ["什么花不能摘？","火花"],["什么酒不能喝？","碘酒"],["什么灯不能点？","路灯（公共设施别乱动）"],
 ["什么字人人都会念错？","错字"],["什么东西有头无脚？","砖头"],["什么东西越用越少？","橡皮"],
 ["什么东西冬天长夏天短？","夜晚"],["什么东西只能加不能减？","年龄"],
 ["小明从不念书却得了模范生，为什么？","他不念书（出声读），但默默学习"],
 ["什么动物最没有方向感？","麋鹿（迷路）"],["什么鸡没有翅膀？","田鸡"],["什么虎不吃人？","壁虎"],
 ["什么马不会跑？","海马"],["什么鱼不能吃？","木鱼"],["什么鸟不会飞？","鸵鸟"],
 ["什么虫最勤劳？","蜜蜂"],["什么草不能种？","稻草"],["什么果不能吃？","后果"]];
L.pick=function(n,seed){
 var arr=L.Q.slice(),out=[],s=seed||Math.floor(Math.random()*1e9);
 var rnd=function(){s=(s*1103515245+12345)%2147483648;return s/2147483648};
 n=Math.max(1,Math.min(L.Q.length,+n||3));
 for(var i=0;i<n;i++){var j=Math.floor(rnd()*arr.length);out.push(arr.splice(j,1)[0])}
 return out;
};
L.run=function(v){
 var qs=L.pick(v.n);
 return qs.map(function(q,i){return (i+1)+". "+q[0]}).join("\n")+
  "\n\n——答案——\n"+qs.map(function(q,i){return (i+1)+". "+q[1]}).join("\n");
};

var _origRun=L.run;
L.run=function(v,H,lang){if(lang!=='en')return _origRun(v,H,lang);
return (async function(){

var Q=[["What gets dirtier the more you wash it?","Water"],["What door can never be closed?","A goal (soccer goal)"],
["What cloth cannot be cut?","A waterfall"],["Who works only one day a year?","Santa Claus"],
["What egg cannot be eaten?","A face (cheek, in Chinese a 'face egg')"],["What vehicle cannot move an inch?","A windmill"],
["What book has nobody ever seen?","A heavenly book (legend)"],["What melon cannot be eaten?","A fool (in Chinese, 'silly melon')"],
["What ball cannot be kicked?","An eyeball"],["What umbrella cannot block rain?","A parachute"],
["What river has no water?","The Milky Way"],["What mountain has no stones?","An iceberg"],
["What flower cannot be picked?","A spark"],["What wine cannot be drunk?","Iodine tincture"],
["What lamp should not be lit?","A street lamp (public facility)"],["What word does everyone pronounce wrong?","The word 'wrong'"],
["What has a head but no feet?","A brick"],["What shrinks the more you use it?","An eraser"],
["What is long in winter and short in summer?","The night"],["What can only increase, never decrease?","Age"],
["Xiaoming never reads aloud yet is a model student. Why?","He studies silently instead of reading aloud"],
["What animal has the worst sense of direction?","A milu deer (sounds like 'lost' in Chinese)"],
["What chicken has no wings?","A frog (called 'field chicken' in Chinese)"],["What tiger does not eat people?","A gecko (wall tiger)"],
["What horse cannot run?","A seahorse"],["What fish cannot be eaten?","A wooden fish (percussion block)"],
["What bird cannot fly?","An ostrich"],["What insect is the most diligent?","The bee"],
["What grass cannot be planted?","Straw"],["What fruit cannot be eaten?","Consequences (in Chinese, 'result fruit')"]];
var arr=Q.slice(),out=[],n=Math.max(1,Math.min(Q.length,+v.n||3));
for(var i=0;i<n;i++){var j=Math.floor(Math.random()*arr.length);out.push(arr.splice(j,1)[0])}
return out.map(function(q,i){return (i+1)+". "+q[0]}).join("\n")+
 "\n\n-- Answers --\n"+out.map(function(q,i){return (i+1)+". "+q[1]}).join("\n");

})();
};

if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
