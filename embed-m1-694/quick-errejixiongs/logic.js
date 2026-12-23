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
var T=[["子时耳热：有人深夜惦记，左主思念右主惦念。", "Zi hour hot ears: someone misses you late at night."], ["丑时耳热：主暗中有小人议论，谨言慎行。", "Chou hour hot ears: gossip behind your back; be careful."], ["寅时耳热：主贵人提携，宜早起行动。", "Yin hour hot ears: a mentor helps; start early."], ["卯时耳热：主有人夸奖，名声渐起。", "Mao hour hot ears: praise and reputation rising."], ["辰时耳热：主远客将至，准备接待。", "Chen hour hot ears: a guest from afar arrives."], ["巳时耳热：主口舌是非，左热防争右热防谤。", "Si hour hot ears: quarrel or slander risk."], ["午时耳热：主喜讯传来，左主喜右主财。", "Wu hour hot ears: good news; left joy, right money."], ["未时耳热：主有人请托，量力而行。", "Wei hour hot ears: someone asks a favour; know your limits."], ["申时耳热：主偏财小进，见好就收。", "Shen hour hot ears: small windfall; take profit."], ["酉时耳热：主旧友相约，聚会有喜。", "You hour hot ears: old friends invite you out."], ["戌时耳热：主家人挂念，报个平安。", "Xu hour hot ears: family is thinking of you; call home."], ["亥时耳热：主梦里有喜，安心休息。", "Hai hour hot ears: joyful dreams; rest well."]]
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
