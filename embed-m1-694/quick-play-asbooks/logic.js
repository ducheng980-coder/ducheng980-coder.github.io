(function(global){
'use strict';

function disc(lang){return lang==='en'?"\nFor entertainment only, free of charge. Do not use it for decisions.":"\n仅供娱乐，不收费，请勿当作决策依据。";}
function nums(s){var m=String(s||'').match(/-?\d+/g);return m?m.map(Number):[];}
var BR=['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'];
var BR_EN=['Zi (23:00-01:00)','Chou (01:00-03:00)','Yin (03:00-05:00)','Mao (05:00-07:00)','Chen (07:00-09:00)','Si (09:00-11:00)','Wu (11:00-13:00)','Wei (13:00-15:00)','Shen (15:00-17:00)','You (17:00-19:00)','Xu (19:00-21:00)','Hai (21:00-23:00)'];
function branchIdx(input){var s=String(input||'');for(var i=0;i<12;i++){if(s.indexOf(BR[i])>=0)return i;}
 var n=nums(s);if(!n.length)return Math.floor(((new Date().getHours()+1)%24)/2);
 var h=n[n.length-1];if(h>=0&&h<=23&&n.length===1||h>12)return Math.floor(((h+1)%24)/2);
 if(h>=1&&h<=12)return h-1;return Math.floor(((h+1)%24)/2);}
var A=[["是的，就现在。", "Yes, right now."], ["再等一等，时机未到。", "Wait a little; the time is not yet."], ["相信你的第一直觉。", "Trust your first instinct."], ["换个角度看问题。", "Look at it from another angle."], ["先休息，明天再决定。", "Rest first; decide tomorrow."], ["大胆去做，别回头。", "Be bold and do not look back."], ["这件事值得慢慢来。", "This is worth taking slowly."], ["答案在你心里，你早知道。", "The answer is in your heart; you already know."], ["先问问身边可信的人。", "Ask someone you trust first."], ["放下执念，顺其自然。", "Let go of attachment and let it flow."], ["小步快跑，先做一小步。", "Take one small step first."], ["不，至少现在不要。", "No, at least not now."], ["会有转机，坚持住。", "A turning point is coming; hold on."], ["把计划写下来再行动。", "Write the plan down, then act."], ["这正是你需要的机会。", "This is exactly the chance you need."], ["先把手头的事做完。", "Finish what is already in your hands."], ["去见你想见的人。", "Go see the person you miss."], ["省一点，未雨绸缪。", "Save a little for a rainy day."], ["说出来，别憋在心里。", "Say it out loud; do not keep it in."], ["答案是肯定的，但要耐心。", "The answer is yes, but be patient."], ["别被面子耽误了。", "Do not let pride hold you back."], ["试一试，失败也无妨。", "Try it; failure is acceptable."], ["这条路走不通，换一条。", "This road is blocked; take another."], ["好运正在路上。", "Good luck is on its way."], ["先照顾好身体。", "Take care of your health first."], ["把期待放低，惊喜会来。", "Lower expectations; surprise will come."], ["你比自己以为的更强。", "You are stronger than you think."], ["现在不是冒险的时候。", "Now is not the time to gamble."], ["去学习新东西吧。", "Go learn something new."], ["原谅别人，也放过自己。", "Forgive others and free yourself."], ["坚持你的选择。", "Stick with your choice."], ["答案藏在细节里。", "The answer hides in the details."], ["先道歉，关系更重要。", "Apologize first; the relationship matters more."], ["财在勤中求，动起来。", "Wealth comes from effort; get moving."], ["静一静，答案自现。", "Be still and the answer appears."], ["这件事宜早不宜迟。", "Sooner is better than later here."], ["别听闲话，按计划走。", "Ignore gossip; follow your plan."], ["会有贵人相助。", "A helpful person will appear."], ["先存钱，再谈梦想。", "Save money first, then chase the dream."], ["微笑面对，一切会好。", "Face it with a smile; all will be well."]]
function hash(s){var h=0;for(var i=0;i<s.length;i++){h=(h*31+s.charCodeAt(i))>>>0;}return h;}
function run(input,lang){var s=String(input||'').trim();
 var idx=s?hash(s)%A.length:Math.floor(Math.random()*A.length);
 var q=lang==='en'?(s?'Your question: '+s+'\n':''):(s?'你的问题：'+s+'\n':'');
 return q+(lang==='en'?('The Book of Answers says: '+A[idx][1]):('答案之书说：'+A[idx][0]))+disc(lang);}
var EXTRA={answers:A,hash:hash};

var L={run:run};
if(typeof EXTRA!=='undefined'){for(var k in EXTRA)L[k]=EXTRA[k];}
global.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;
})(typeof window!=='undefined'?window:globalThis);
