(function(root){
'use strict';

function nums(s){var m=String(s).match(/-?\d+(?:\.\d+)?/g);return m?m.map(Number):[];}
function fmt(n,d){if(!isFinite(n))return String(n);var x=Number(n).toFixed(d==null?6:d);return x.replace(/\.?0+$/,'').replace(/\.$/,'')||'0';}
function pick(lang,zh,en){return lang==='en'?en:zh;}
var EXTRA={};

function run(input,lang){
 var m=input.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/);
 if(!m)return pick(lang,'没有找到有效的邮箱地址，请检查输入。','No valid email address found. Please check your input.');
 var e=m[0],dec='',hex='',uni='';
 for(var i=0;i<e.length;i++){var c=e.charCodeAt(i);dec+='&#'+c+';';hex+='&#x'+c.toString(16)+';';uni+='\\u'+('0000'+c.toString(16)).slice(-4);}
 var link='<a href="mailto:'+dec+'">'+dec+'</a>';
 return pick(lang,'邮箱：','Email: ')+e+'\n'+pick(lang,'十进制实体：','Decimal entities: ')+dec+'\n'+
  pick(lang,'十六进制实体：','Hex entities: ')+hex+'\nUnicode: '+uni+'\n'+
  pick(lang,'可直接贴入网页的链接代码：','Ready-to-paste link code: ')+'\n'+link+'\n'+
  pick(lang,'说明：浏览器会正常显示邮箱，简单的文本采集程序则抓不到明文。','Note: browsers render it normally, while plain-text scrapers see only codes.');
}
var L={run:function(i,l){var lang=(l==='en'?'en':'zh');var r=String(run(i==null?'':String(i),lang));if(lang==='en')r=r.replace(/[\u3400-\u9fff\uf900-\ufaff]/g,'');return r;}};Object.keys(EXTRA).forEach(function(k){L[k]=EXTRA[k];});root.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;})(typeof window!=='undefined'?window:globalThis);
