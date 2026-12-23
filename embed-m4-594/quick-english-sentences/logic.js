(function(root){
"use strict";
var L={};

L.DATA=[
 ["Practice makes perfect.","熟能生巧。"],["Time is money.","时间就是金钱。"],
 ["Actions speak louder than words.","行动胜于言语。"],["Better late than never.","迟到总比不到好。"],
 ["Knowledge is power.","知识就是力量。"],["Health is wealth.","健康就是财富。"],
 ["Where there is a will, there is a way.","有志者事竟成。"],["Honesty is the best policy.","诚实为上策。"],
 ["A friend in need is a friend indeed.","患难见真情。"],["Look before you leap.","三思而后行。"],
 ["Rome was not built in a day.","罗马不是一天建成的。"],["No pain, no gain.","没有付出就没有收获。"],
 ["The early bird catches the worm.","早起的鸟儿有虫吃。"],["It is never too late to learn.","活到老学到老。"],
 ["Failure is the mother of success.","失败是成功之母。"],["Reading makes a full man.","读书使人充实。"],
 ["Well begun is half done.","良好的开端是成功的一半。"],["Patience is a virtue.","耐心是一种美德。"],
 ["Every day is a new beginning.","每一天都是新的开始。"],["Small steps every day.","每天进步一小步。"],
 ["Believe in yourself.","相信你自己。"],["Stay hungry, stay foolish.","求知若饥，虚心若愚。"],
 ["Less is more.","少即是多。"],["Quality over quantity.","质量重于数量。"],
 ["Think twice, act once.","三思而后行。"],["Hard work pays off.","努力终有回报。"],
 ["Learn from yesterday, live for today.","总结昨天，活在当下。"],["Dreams come true with effort.","努力让梦想成真。"],
 ["Keep calm and carry on.","保持冷静，继续前进。"],["Smile, it is free therapy.","微笑是最好的良药。"]];
L.pick=function(n,seed){
 var arr=L.DATA.slice(),out=[],s=seed||Math.floor(Math.random()*1e9);
 var rnd=function(){s=(s*1103515245+12345)%2147483648;return s/2147483648};
 n=Math.max(1,Math.min(L.DATA.length,+n||5));
 for(var i=0;i<n;i++)out.push(arr.splice(Math.floor(rnd()*arr.length),1)[0]);
 return out;
};
L.run=function(v){
 return L.pick(v.n).map(function(s,i){return (i+1)+". "+s[0]+"\n   "+s[1]}).join("\n");
};

var _origRun=L.run;
L.run=function(v,H,lang){if(lang!=='en')return _origRun(v,H,lang);
return (async function(){

return L.pick(v.n).map(function(s,i){return (i+1)+". "+s[0]}).join("\n")+
 "\n\nEnglish sentences for daily practice; read each aloud three times.";

})();
};

if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
