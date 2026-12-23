(function(root){'use strict';

var POOLS={ancient:{a:['清风','明月','山有木兮','云深','归舟','长安','青衫','听雪'],b:['揽月','清欢','木有枝','不知处','晚照','故里','烟雨','煮茶'],sig:['山河远阔，人间烟火','与君初相识，犹如故人归','岁岁年年，共占春风']},
funny:{a:['干饭第一名','熬夜冠军','奶茶续命','摸鱼大师','快乐源泉','暴富预备役'],b:['干饭第二名','早起困难户','珍珠加倍','摸鱼搭子','快乐制造机','暴富合伙人'],sig:['干饭不积极，思想有问题','一起变胖，一起快乐','今天也要开心鸭']},
literary:{a:['星河滚烫','人间理想','晚风清凉','月色真美','半盏清茶','纸短情长'],b:['你是人间理想','星河长明','夏夜漫长','风也温柔','一壶浊酒','诉不完衷肠'],sig:['星河滚烫，你是人间理想','月色与雪色之间，你是第三种绝色','慢慢即漫漫']}};
function rng(seed){var s=seed>>>0||1;return function(){s=Math.imul(s^s>>>15,2246822519);s^=s>>>13;return(s>>>0)/4294967296}}
function hash(s){var h=0;for(var i=0;i<s.length;i++)h=(Math.imul(h,31)+s.charCodeAt(i))>>>0;return h}
function compute(input){input=input||{};var style=POOLS[input.style]?input.style:'ancient';
 var count=Math.max(1,Math.min(10,Number(input.count)||5));
 var seed=hash(String(input.keyword||style));var rand=rng(seed);var pool=POOLS[style];var pairs=[],used={};
 for(var i=0;i<count;i++){var ai=Math.floor(rand()*pool.a.length),bi=Math.floor(rand()*pool.b.length),guard=0;
  while(used[ai+'-'+bi]&&guard++<20){bi=(bi+1)%pool.b.length}
  used[ai+'-'+bi]=1;
  pairs.push({a:pool.a[ai],b:pool.b[bi],signature:pool.sig[Math.floor(rand()*pool.sig.length)]});}
 return{style:style,count:count,pairs:pairs};}

var api={compute:compute};if(typeof module!=='undefined'&&module.exports)module.exports=api;root.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
