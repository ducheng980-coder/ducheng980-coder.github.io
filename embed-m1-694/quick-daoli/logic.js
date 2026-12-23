(function(root){
'use strict';

function nums(s){var m=String(s).match(/-?\d+(?:\.\d+)?/g);return m?m.map(Number):[];}
function fmt(n,d){if(!isFinite(n))return String(n);var x=Number(n).toFixed(d==null?6:d);return x.replace(/\.?0+$/,'').replace(/\.$/,'')||'0';}
function pick(lang,zh,en){return lang==='en'?en:zh;}
var EXTRA={};

var LUNAR_INFO=[0x04bd8,0x04ae0,0x0a570,0x054d5,0x0d260,0x0d950,0x16554,0x056a0,0x09ad0,0x055d2,0x04ae0,0x0a5b6,0x0a4d0,0x0d250,0x1d255,0x0b540,0x0d6a0,0x0ada2,0x095b0,0x14977,0x04970,0x0a4b0,0x0b4b5,0x06a50,0x06d40,0x1ab54,0x02b60,0x09570,0x052f2,0x04970,0x06566,0x0d4a0,0x0ea50,0x06e95,0x05ad0,0x02b60,0x186e3,0x092e0,0x1c8d7,0x0c950,0x0d4a0,0x1d8a6,0x0b550,0x056a0,0x1a5b4,0x025d0,0x092d0,0x0d2b2,0x0a950,0x0b557,0x06ca0,0x0b550,0x15355,0x04da0,0x0a5b0,0x14573,0x052b0,0x0a9a8,0x0e950,0x06aa0,0x0aea6,0x0ab50,0x04b60,0x0aae4,0x0a570,0x05260,0x0f263,0x0d950,0x05b57,0x056a0,0x096d0,0x04dd5,0x04ad0,0x0a4d0,0x0d4d4,0x0d250,0x0d558,0x0b540,0x0b6a0,0x195a6,0x095b0,0x049b0,0x0a974,0x0a4b0,0x0b27a,0x06a50,0x06d40,0x0af46,0x0ab60,0x09570,0x04af5,0x04970,0x064b0,0x074a3,0x0ea50,0x06b58,0x055c0,0x0ab60,0x096d5,0x092e0,0x0c960,0x0d954,0x0d4a0,0x0da50,0x07552,0x056a0,0x0abb7,0x025d0,0x092d0,0x0cab5,0x0a950,0x0b4a0,0x0baa4,0x0ad50,0x055d9,0x04ba0,0x0a5b0,0x15176,0x052b0,0x0a930,0x07954,0x06aa0,0x0ad50,0x05b52,0x04b60,0x0a6e6,0x0a4e0,0x0d260,0x0ea65,0x0d530,0x05aa0,0x076a3,0x096d0,0x04afb,0x04ad0,0x0a4d0,0x1d0b6,0x0d250,0x0d520,0x0dd45,0x0b5a0,0x056d0,0x055b2,0x049b0,0x0a577,0x0a4b0,0x0aa50,0x1b255,0x06d20,0x0ada0];
function leapMonth(y){return LUNAR_INFO[y-1900]&0xf;}
function leapDays(y){return leapMonth(y)?((LUNAR_INFO[y-1900]&0x10000)?30:29):0;}
function monthDays(y,m){return (LUNAR_INFO[y-1900]&(0x10000>>m))?30:29;}
function yearDays(y){var s=348;for(var i=0x8000;i>0x8;i>>=1)s+=(LUNAR_INFO[y-1900]&i)?1:0;return s+leapDays(y);}
function solarToLunar(y,m,d){
 var base=Date.UTC(1900,0,31),cur=Date.UTC(y,m-1,d);
 var offset=Math.round((cur-base)/86400000),yy=1900,days;
 while(offset>= (days=yearDays(yy))){offset-=days;yy++;}
 var leap=leapMonth(yy),isLeap=false,mm=1;
 while(mm<=12){
  if(leap>0&&mm===leap+1&&!isLeap){isLeap=true;mm--;days=leapDays(yy);}
  else days=monthDays(yy,mm);
  if(offset<days)break;
  offset-=days;
  if(isLeap&&mm===leap)isLeap=false;
  mm++;
 }
 return {year:yy,month:mm,day:offset+1,leap:isLeap};
}

var STEM='甲乙丙丁戊己庚辛壬癸',BRANCH='子丑寅卯辰巳午未申酉戌亥';
var STEM_EN=['Jia','Yi','Bing','Ding','Wu','Ji','Geng','Xin','Ren','Gui'];
var BRANCH_EN=['Zi','Chou','Yin','Mao','Chen','Si','Wu','Wei','Shen','You','Xu','Hai'];
var FEST={'1-1':['元始天尊圣诞 / 春节','Yuanshi Tianzun birthday / Spring Festival'],'1-9':['玉皇大帝圣诞','Jade Emperor birthday'],
'1-15':['上元节（天官赐福）','Shangyuan Festival'],'2-15':['太上老君圣诞','Laozi birthday'],
'3-3':['真武大帝圣诞','Zhenwu Emperor birthday'],'4-14':['吕祖纯阳真人圣诞','Lu Dongbin birthday'],
'5-5':['端午节','Dragon Boat Festival'],'6-24':['关圣帝君圣诞','Guan Yu birthday'],
'7-15':['中元节（地官赦罪）','Zhongyuan Festival'],'8-15':['中秋节','Mid-Autumn Festival'],
'9-9':['重阳节 / 斗姆元君圣诞','Double Ninth / Doumu birthday'],'10-15':['下元节（水官解厄）','Xiayuan Festival'],
'12-23':['祭灶日','Kitchen God day']};
function run(input,lang){
 var m=input.match(/(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
 var y,mo,d;
 if(m){y=+m[1];mo=+m[2];d=+m[3];}
 else{var now=new Date();y=now.getFullYear();mo=now.getMonth()+1;d=now.getDate();}
 if(y<1901||y>2100)return pick(lang,'支持 1901-2100 年的日期。','Dates from 1901 to 2100 are supported.');
 var lu=solarToLunar(y,mo,d);
 var gzIdx=((lu.year-4)%60+60)%60;
 var gz=lang==='en'?STEM_EN[gzIdx%10]+BRANCH_EN[gzIdx%12]:STEM[gzIdx%10]+BRANCH[gzIdx%12];
 var daoYear=lu.year+2697;
 var fest=FEST[lu.month+'-'+lu.day];
 var lines=[pick(lang,'公历：','Gregorian: ')+y+'-'+mo+'-'+d,
  pick(lang,'农历：','Lunar: ')+lu.year+pick(lang,'年','-')+(lu.leap?pick(lang,'闰','leap '):'')+lu.month+pick(lang,'月','-')+lu.day+pick(lang,'日',''),
  pick(lang,'干支纪年：','Sexagenary year: ')+gz+pick(lang,'年',''),
  pick(lang,'道历纪年（黄帝纪年）：','Taoist year (Huangdi era): ')+daoYear,
  pick(lang,'道教节日：','Taoist festival: ')+(fest?(lang==='en'?fest[1]:fest[0]):pick(lang,'今日无主要道教节日','none today'))];
 return lines.join('\n');
}
var L={run:function(i,l){var lang=(l==='en'?'en':'zh');var r=String(run(i==null?'':String(i),lang));if(lang==='en')r=r.replace(/[\u3400-\u9fff\uf900-\ufaff]/g,'');return r;}};Object.keys(EXTRA).forEach(function(k){L[k]=EXTRA[k];});root.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;})(typeof window!=='undefined'?window:globalThis);
