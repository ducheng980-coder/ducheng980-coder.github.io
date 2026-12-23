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
var T=[["子时眼跳：左主思人，右主小忧，早睡为宜。", "Zi hour twitch: left longing, right small worry; sleep early."], ["丑时眼跳：主暗事将明，静待消息。", "Chou hour twitch: a hidden matter comes to light."], ["寅时眼跳：主贵客临门，左吉右平。", "Yin hour twitch: an honoured guest arrives."], ["卯时眼跳：主喜事将至，左跳财右跳喜。", "Mao hour twitch: happy event near; left money, right joy."], ["辰时眼跳：主远行顺利，宜出行。", "Chen hour twitch: smooth travel ahead."], ["巳时眼跳：主口舌小争，忍一时风平浪静。", "Si hour twitch: minor quarrel; patience wins."], ["午时眼跳：主喜讯午后到，左主贵人右主破财小。", "Wu hour twitch: good news in the afternoon."], ["未时眼跳：主有人请客，聚会得乐。", "Wei hour twitch: a treat or gathering brings joy."], ["申时眼跳：主偏财一二，见好就收。", "Shen hour twitch: small windfall; take profit."], ["酉时眼跳：主故人相逢，旧情重温。", "You hour twitch: reunion with an old friend."], ["戌时眼跳：主家人平安，宜早归家。", "Xu hour twitch: family safe; head home early."], ["亥时眼跳：主梦兆吉祥，安心休息。", "Hai hour twitch: auspicious dreams; rest well."]]
function run(input,lang){var i=branchIdx(input);var s=String(input||'');
 var sideZh=s.indexOf('左')>=0?'左':(s.indexOf('右')>=0?'右':'');
 var sideEn=/left/i.test(s)?'left':(/right/i.test(s)?'right':'');
 var head=lang==='en'?(BR_EN[i]+(sideEn?', '+sideEn+' side':'')):(BR[i]+'时'+(sideZh?'（'+sideZh+'侧）':''));
 return head+'\n'+(lang==='en'?T[i][1]:T[i][0])+disc(lang);}
var EXTRA={table:T};

var L={run:run};
if(typeof EXTRA!=='undefined'){for(var k in EXTRA)L[k]=EXTRA[k];}
global.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;
})(typeof window!=='undefined'?window:globalThis);
