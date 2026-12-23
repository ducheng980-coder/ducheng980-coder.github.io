(function(root){
'use strict';

function nums(s){var m=String(s).match(/-?\d+(?:\.\d+)?/g);return m?m.map(Number):[];}
function fmt(n,d){if(!isFinite(n))return String(n);var x=Number(n).toFixed(d==null?6:d);return x.replace(/\.?0+$/,'').replace(/\.$/,'')||'0';}
function pick(lang,zh,en){return lang==='en'?en:zh;}
var EXTRA={};

var SAMPLES=[
 ['Chrome Windows','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36','含 Chrome/ 与 Windows NT','contains Chrome/ and Windows NT'],
 ['Chrome Android','Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36','含 Android 与 Mobile','contains Android and Mobile'],
 ['Safari iPhone','Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1','含 iPhone 与 Version/，无 Chrome/','contains iPhone and Version/, no Chrome/'],
 ['Safari macOS','Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Safari/605.1.15','含 Macintosh 与 Version/','contains Macintosh and Version/'],
 ['Firefox Windows','Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:127.0) Gecko/20100101 Firefox/127.0','含 Firefox/ 与 Gecko/ 日期','contains Firefox/ and Gecko/ date'],
 ['Edge Windows','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36 Edg/126.0.0.0','末尾含 Edg/','ends with Edg/'],
 ['WeChat Android','Mozilla/5.0 (Linux; Android 14; SM-S9180) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/126.0.0.0 Mobile Safari/537.36 MicroMessenger/8.0.49','含 MicroMessenger/','contains MicroMessenger/'],
 ['WeChat iPhone','Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 MicroMessenger/8.0.49','iPhone 加 MicroMessenger/','iPhone plus MicroMessenger/'],
 ['Googlebot','Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)','含 Googlebot','contains Googlebot'],
 ['Baiduspider','Mozilla/5.0 (compatible; Baiduspider/2.0; +http://www.baidu.com/search/spider.html)','含 Baiduspider','contains Baiduspider'],
 ['curl','curl/8.7.1','以 curl/ 开头','starts with curl/'],
 ['Postman','PostmanRuntime/7.39.0','以 PostmanRuntime/ 开头','starts with PostmanRuntime/']];
function run(input,lang){
 var q=input.trim().toLowerCase();
 var hits=SAMPLES.filter(function(s){return !q||s[0].toLowerCase().includes(q)||s[1].toLowerCase().includes(q);});
 if(!hits.length)return pick(lang,'没找到，试试关键词：Chrome、iPhone、微信(WeChat)、爬虫(bot)、curl。','No match. Try Chrome, iPhone, WeChat, bot, curl.');
 var lines=[pick(lang,'找到 ','Found ')+hits.length+pick(lang,' 条样本：',' samples:')];
 hits.forEach(function(s){
  lines.push('['+s[0]+'] '+pick(lang,'识别要点：','Tip: ')+(lang==='en'?s[3]:s[2]));
  lines.push('  '+s[1]);
 });
 return lines.join('\n');
}
var L={run:function(i,l){var lang=(l==='en'?'en':'zh');var r=String(run(i==null?'':String(i),lang));if(lang==='en')r=r.replace(/[\u3400-\u9fff\uf900-\ufaff]/g,'');return r;}};Object.keys(EXTRA).forEach(function(k){L[k]=EXTRA[k];});root.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;})(typeof window!=='undefined'?window:globalThis);
