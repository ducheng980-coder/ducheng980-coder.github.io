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
var T=[["子时耳鸣：夜深有人惦记，宜静心休息。", "Zi hour ringing: someone thinks of you; rest quietly."], ["丑时耳鸣：主暗中有议论，谨言慎行。", "Chou hour ringing: gossip in the dark; be discreet."], ["寅时耳鸣：主天亮有好消息。", "Yin hour ringing: good news at dawn."], ["卯时耳鸣：主有人夸你，人缘转佳。", "Mao hour ringing: praise and better popularity."], ["辰时耳鸣：主远方消息将至。", "Chen hour ringing: news from afar is coming."], ["巳时耳鸣：主口舌小争，少言为妙。", "Si hour ringing: minor quarrel; speak less."], ["午时耳鸣：主喜讯临门，左喜右财。", "Wu hour ringing: happy news; left joy, right money."], ["未时耳鸣：主有人请托，量力而行。", "Wei hour ringing: a favour is asked; know your limits."], ["申时耳鸣：主小有进账。", "Shen hour ringing: a small payment arrives."], ["酉时耳鸣：主旧友联系，聚会将至。", "You hour ringing: an old friend calls; gathering ahead."], ["戌时耳鸣：主家人挂念，报个平安。", "Xu hour ringing: family misses you; call home."], ["亥时耳鸣：主梦兆安稳，早些休息。", "Hai hour ringing: peaceful dreams; rest early."]]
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
