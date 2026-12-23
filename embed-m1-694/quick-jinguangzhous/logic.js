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
var Z=["天地玄宗，万炁本根。", "广修亿劫，证吾神通。", "三界内外，惟道独尊。", "体有金光，覆映吾身。", "视之不见，听之不闻。", "包罗天地，养育群生。", "诵持万遍，身有光明。", "三界侍卫，五帝司迎。", "万神朝礼，驭使雷霆。", "鬼妖丧胆，精怪亡形。", "内有霹雳，雷神隐名。", "洞慧交彻，五炁腾腾。", "金光速现，覆护真人。", "急急如律令。"];var E=["The Mysterious Ancestor of heaven and earth is the root of all qi.", "Through countless eons of cultivation, my divine power is proven.", "Within and beyond the Three Realms, the Dao alone is supreme.", "Golden light dwells in my body and shines over me.", "Looked for, it is not seen; listened for, it is not heard.", "It embraces heaven and earth and nourishes all beings.", "Recited ten thousand times, the body radiates light.", "Guardians of the Three Realms attend; the Five Emperors welcome.", "Myriad spirits pay homage and thunder is commanded.", "Ghosts and demons lose courage; spectres lose form.", "Within is thunderclap; the thunder god hides his name.", "Insight penetrates all; the five qi surge upward.", "Golden light, appear swiftly and protect the true person.", "Swiftly, swiftly, as the law commands."]
function run(input,lang){var s=String(input||'').trim();var lines=lang==='en'?E:Z;
 if(!s)return lines.join('\n')+disc(lang);
 var hit=lines.filter(function(l){return l.toLowerCase().indexOf(s.toLowerCase())>=0;});
 if(hit.length)return hit.join('\n')+disc(lang);
 return (lang==='en'?'No line contains that text. Leave blank to read the full text.':'没有包含该文字的句子，留空可读全文。')+disc(lang);}
var EXTRA={linesZh:Z,linesEn:E};

var L={run:run};
if(typeof EXTRA!=='undefined'){for(var k in EXTRA)L[k]=EXTRA[k];}
global.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;
})(typeof window!=='undefined'?window:globalThis);
