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

function reduce(n){while(n>9){var s=0;String(n).split('').forEach(function(c){s+=+c;});n=s;}return n===0?9:n;}
function run(input,lang){var s=String(input||'');var m=s.match(/(\d{4})\D(\d{1,2})\D(\d{1,2})/);
 if(!m)return (lang==='en'?'Enter your birth date, e.g. 1990-05-20.':'请输入出生日期，如 1990-05-20。')+disc(lang);
 var y=+m[1],mo=+m[2],d=+m[3];
 if(mo<1||mo>12||d<1||d>31)return (lang==='en'?'That date looks invalid.':'日期看起来不对，请检查。')+disc(lang);
 var main=reduce(y+mo+d);var seed=y*10000+mo*100+d;var set=[];
 for(var i=0;i<5;i++){seed=(seed*1103515245+12345)%2147483648;var v=seed%99+1;if(set.indexOf(v)<0)set.push(v);else i--;}
 var color=['红','橙','黄','绿','青','蓝','紫','金','白'][main-1];
 var colorEn=['red','orange','yellow','green','teal','blue','purple','gold','white'][main-1];
 return (lang==='en'?('Your lucky number is '+main+'.\nLucky set: '+set.join(', ')+'\nLucky colour: '+colorEn):('你的幸运数字是 '+main+'。\n幸运数字组：'+set.join('、')+'\n幸运色：'+color))+disc(lang);}
var EXTRA={reduce:reduce};

var L={run:run};
if(typeof EXTRA!=='undefined'){for(var k in EXTRA)L[k]=EXTRA[k];}
global.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;
})(typeof window!=='undefined'?window:globalThis);
