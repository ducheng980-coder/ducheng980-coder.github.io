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

var ACT=[['宜出行、求财','good for travel and wealth'],['宜签约、合作','good for contracts and cooperation'],
['宜学习、考试','good for study and exams'],['宜访友、聚会','good for visiting friends'],
['宜动土、装修','good for building and renovation'],['宜求医、养生','good for health care'],
['宜表白、约会','good for dates and confessions'],['宜开业、发布','good for launches'],
['宜静守、复盘','good for quiet review'],['宜谈判、求职','good for negotiation and job hunting'],
['宜购物、添置','good for shopping'],['宜休息、早睡','good for rest']];
function daySeed(s){var m=String(s||'').match(/(\d{4})\D(\d{1,2})\D(\d{1,2})/);
 if(m)return (+m[1])*372+(+m[2])*31+(+m[3]);
 var t=new Date();return t.getFullYear()*372+(t.getMonth()+1)*31+t.getDate();}
function table(seed){var out=[];for(var i=0;i<12;i++){var v=(seed*7+i*5)%5;
 out.push(v<2?'吉':(v<4?'平':'凶'));}return out;}
function run(input,lang){var seed=daySeed(input);var t=table(seed);var lines=[];
 var m=String(input||'').match(/(\d{4})\D(\d{1,2})\D(\d{1,2})/);
 lines.push(lang==='en'?('Hourly fortune for '+(m?m[0]:'today')+':'):((m?m[0]:'今天')+'时辰吉凶表：'));
 for(var i=0;i<12;i++){var luck=t[i];var luckEn=luck==='吉'?'Lucky':(luck==='平'?'Neutral':'Unlucky');
  var act=ACT[(seed+i)%12];
  lines.push(lang==='en'?(BR_EN[i]+' - '+luckEn+', '+act[1]):(BR[i]+'时 - '+luck+'，'+act[0]));}
 return lines.join('\n')+disc(lang);}
var EXTRA={table:table,daySeed:daySeed};

var L={run:run};
if(typeof EXTRA!=='undefined'){for(var k in EXTRA)L[k]=EXTRA[k];}
global.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;
})(typeof window!=='undefined'?window:globalThis);
