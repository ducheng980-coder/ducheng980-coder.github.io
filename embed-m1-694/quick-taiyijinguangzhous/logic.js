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
var Z=["金光烁屋，瑞气盈庭。", "太乙道炁，周流古今。", "甘露灌顶，光明浴身。", "三业清净，五脏玄明。", "内外明彻，显我元神。", "连天通地，祥光佑众。", "宇宙万有，皆是吾真。", "三清圣祖，感诚而应。", "诵之万遍，光明临身。", "一炁演化，杳杳冥冥。"];var E=["Golden light sparkles through the house; auspicious qi fills the hall.", "The Dao-qi of Taiyi flows through past and present.", "Sweet dew pours over the crown; light bathes the body.", "The three deeds are pure; the five organs are mysteriously bright.", "Clear within and without, my primal spirit appears.", "Joining heaven and earth, auspicious light blesses all.", "All things in the universe are my true nature.", "The holy ancestors of the Three Pure Ones respond to sincerity.", "Recited ten thousand times, light descends upon the body.", "One qi transforms all, deep and mysterious."]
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
