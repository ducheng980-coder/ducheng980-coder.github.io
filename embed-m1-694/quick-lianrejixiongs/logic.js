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
var T=[["子时面热：夜里心绪不宁，宜静心早睡。", "Zi hour hot face: restless mind; calm down and sleep."], ["丑时面热：主小有烦忧，天亮自解。", "Chou hour hot face: small worry that clears by dawn."], ["寅时面热：主朝气渐升，宜晨练开运。", "Yin hour hot face: rising energy; morning exercise helps."], ["卯时面热：主桃花渐旺，人缘转好。", "Mao hour hot face: popularity and romance improve."], ["辰时面热：主工作得势，宜主动汇报。", "Chen hour hot face: momentum at work; report proactively."], ["巳时面热：主口舌临近，降火少争。", "Si hour hot face: quarrel near; cool down."], ["午时面热：主喜气盈门，午后有客。", "Wu hour hot face: joyful air; a guest in the afternoon."], ["未时面热：主有人暗中相助。", "Wei hour hot face: secret help from someone."], ["申时面热：主财气渐聚，宜谈合作。", "Shen hour hot face: wealth gathers; talk cooperation."], ["酉时面热：主故人夸赞，名声小扬。", "You hour hot face: praise from an old acquaintance."], ["戌时面热：主家中和乐，宜聚餐。", "Xu hour hot face: family harmony; share a meal."], ["亥时面热：主心事将了，安心入梦。", "Hai hour hot face: a worry resolves; sleep in peace."]]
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
