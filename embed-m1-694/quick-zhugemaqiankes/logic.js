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

var P=[['大安','Da An, Great Peace','事事安稳，宜守不宜攻，谋事可成。','Stable and calm; hold your ground, plans can succeed.'],
['留连','Liu Lian, Lingering','事多拖延反复，宜耐心等待，不宜急进。','Delays and repetition; be patient, do not rush.'],
['速喜','Su Xi, Swift Joy','喜事速至，宜主动行动，消息将到。','Good news comes quickly; act proactively.'],
['赤口','Chi Kou, Sharp Tongue','易有口舌争执，宜谨言慎行，防小人。','Risk of quarrels; speak carefully.'],
['小吉','Xiao Ji, Small Luck','小有吉利，宜合作求财，渐入佳境。','Small luck; cooperation improves things.'],
['空亡','Kong Wang, Emptiness','事多落空，宜静守待时，不宜投入。','Plans may fall through; wait quietly.']];
function calc(m,d,h){return ((m-1)+(d-1)+(h-1))%6;}
function run(input,lang){var n=nums(input);var m=n[0],d=n[1],h=n[2];
 if(!(m>=1&&m<=12&&d>=1&&d<=31&&h>=1)){return (lang==='en'?'Enter lunar month, day and hour-branch number (1-12), e.g. 3 15 5. A clock hour 13-23 is also accepted.':'请输入农历月、日、时辰序（1-12，子时=1），如 3 15 5；时辰也可填13-23点的钟点。')+disc(lang);}
 var hb=h>12?Math.floor(((h+1)%24)/2)+1:h;var p=P[calc(m,d,hb)];
 var steps=lang==='en'?('Month '+m+' -> Day '+d+' -> Hour branch '+hb):('月'+m+' → 日'+d+' → 时辰序'+hb);
 return steps+'\n'+(lang==='en'?(p[1]+': '+p[3]):(p[0]+'：'+p[2]))+disc(lang);}
var EXTRA={calc:calc,palaces:P};

var L={run:run};
if(typeof EXTRA!=='undefined'){for(var k in EXTRA)L[k]=EXTRA[k];}
global.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;
})(typeof window!=='undefined'?window:globalThis);
