(function(root){'use strict';

function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function compute(input){input=input||{};var a=String(input.nameA||'').trim(),b=String(input.nameB||'').trim();
 if(!a||!b)return{error:'请输入两个名字 / Enter both names'};
 var pair=[a,b].sort().join('❤');var h=hash(pair);
 var score=40+(h%61); // 40-100 趣味分
 var subs={communication:40+(hash(pair+'c')%61),values:40+(hash(pair+'v')%61),humor:40+(hash(pair+'h')%61),support:40+(hash(pair+'s')%61)};
 var level=score>=85?'默契十足':score>=70?'相处融洽':score>=55?'需要磨合':'趣味互补';
 return{nameA:a,nameB:b,score:score,level:level,subscores:subs,note:'纯趣味游戏，结果由名字哈希生成，不代表真实关系'};}

var api={compute:compute};if(typeof module!=='undefined'&&module.exports)module.exports=api;root.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
