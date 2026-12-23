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
var T=[["子时喷嚏：民间说有人夜里念叨你，宜早休息。", "Zi hour sneeze: folklore says someone thinks of you at night; rest early."], ["丑时喷嚏：主小有破财，守好钱包。", "Chou hour sneeze: minor expense ahead; guard your wallet."], ["寅时喷嚏：主贵人相助，天亮有好消息。", "Yin hour sneeze: a helper appears; good news at dawn."], ["卯时喷嚏：主有人请客吃饭，人缘佳。", "Mao hour sneeze: someone may treat you to a meal."], ["辰时喷嚏：主远方来信或快递将至。", "Chen hour sneeze: a letter or parcel is on its way."], ["巳时喷嚏：主口舌小争，少说话为妙。", "Si hour sneeze: minor quarrel risk; speak less."], ["午时喷嚏：主喜事临门，午后顺遂。", "Wu hour sneeze: happy event near; smooth afternoon."], ["未时喷嚏：主有人夸你，工作得认可。", "Wei hour sneeze: praise at work is coming."], ["申时喷嚏：主小有收获，偏财一二。", "Shen hour sneeze: small gain or windfall."], ["酉时喷嚏：主故人相逢，旧友联系。", "You hour sneeze: an old friend gets in touch."], ["戌时喷嚏：主家中平安，宜陪家人。", "Xu hour sneeze: family peace; spend time at home."], ["亥时喷嚏：主梦兆吉祥，安心入睡。", "Hai hour sneeze: auspicious dreams; sleep well."]]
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
