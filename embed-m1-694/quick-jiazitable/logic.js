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

var STEM=['甲','乙','丙','丁','戊','己','庚','辛','壬','癸'];
var STEM_EN=['Jia','Yi','Bing','Ding','Wu','Ji','Geng','Xin','Ren','Gui'];
var BR_EN2=['Zi','Chou','Yin','Mao','Chen','Si','Wu','Wei','Shen','You','Xu','Hai'];
var ELEM=['木','木','火','火','土','土','金','金','水','水'];
var ELEM_EN=['Wood','Wood','Fire','Fire','Earth','Earth','Metal','Metal','Water','Water'];
var ZOD=['鼠','牛','虎','兔','龙','蛇','马','羊','猴','鸡','狗','猪'];
var ZOD_EN=['Rat','Ox','Tiger','Rabbit','Dragon','Snake','Horse','Goat','Monkey','Rooster','Dog','Pig'];
function name(i){return STEM[i%10]+BR[i%12];}
function one(i,lang){return lang==='en'?((i+1)+'. '+STEM_EN[i%10]+BR_EN2[i%12]+' ('+ELEM_EN[i%10]+', '+ZOD_EN[i%12]+')'):((i+1)+'. '+name(i)+'（'+ELEM[i%10]+'，'+ZOD[i%12]+'）');}
function run(input,lang){var s=String(input||'').trim();
 if(s==='全部'||s.toLowerCase()==='all'){var a=[];for(var i=0;i<60;i++)a.push(one(i,lang));return a.join('\n')+disc(lang);}
 var n=nums(s);
 if(n.length&&n[0]>60){var y=n[0];var idx=((y-4)%60+60)%60;
  return (lang==='en'?(y+' is the year of '+one(idx,lang)):(y+'年为'+name(idx)+'年，'+one(idx,lang)))+disc(lang);}
 if(n.length&&n[0]>=1&&n[0]<=60)return one(n[0]-1,lang)+disc(lang);
 for(var i=0;i<60;i++){if(s&&name(i)===s)return one(i,lang)+disc(lang);}
 return (lang==='en'?'Enter a year (e.g. 2024), a number 1-60, a name like JiaZi in Chinese, or "all".':'请输入年份（如2024）、序号1-60、甲子名（如甲子），或「全部」。')+disc(lang);}
var EXTRA={name:name};

var L={run:run};
if(typeof EXTRA!=='undefined'){for(var k in EXTRA)L[k]=EXTRA[k];}
global.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;
})(typeof window!=='undefined'?window:globalThis);
