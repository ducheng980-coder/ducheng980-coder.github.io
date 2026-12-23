(function(root){
'use strict';

function nums(s){var m=String(s).match(/-?\d+(?:\.\d+)?/g);return m?m.map(Number):[];}
function fmt(n,d){if(!isFinite(n))return String(n);var x=Number(n).toFixed(d==null?6:d);return x.replace(/\.?0+$/,'').replace(/\.$/,'')||'0';}
function pick(lang,zh,en){return lang==='en'?en:zh;}
var EXTRA={};

function pad(n){return String(n).padStart(2,'0');}
function fmtInZone(ms,offsetMin){
 var d=new Date(ms+offsetMin*60000);
 return d.getUTCFullYear()+'-'+pad(d.getUTCMonth()+1)+'-'+pad(d.getUTCDate())+' '+pad(d.getUTCHours())+':'+pad(d.getUTCMinutes())+':'+pad(d.getUTCSeconds());
}
function run(input,lang){
 var n=nums(input),ms=n.length?(n[0]>1e12?n[0]:n[0]*1000):Date.now();
 var weekZh=['日','一','二','三','四','五','六'],weekEn=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
 var bj=new Date(ms+8*3600000);
 var cities=lang==='en'?[['Beijing',480],['Tokyo',540],['London',0],['New York',-300],['Los Angeles',-480],['Sydney',600]]
   :[['北京',480],['东京',540],['伦敦',0],['纽约',-300],['洛杉矶',-480],['悉尼',600]];
 var lines=[pick(lang,'北京时间：','Beijing time: ')+fmtInZone(ms,480)+' '+pick(lang,'星期'+weekZh[bj.getUTCDay()],weekEn[bj.getUTCDay()]),
   'UTC: '+fmtInZone(ms,0),
   pick(lang,'Unix 时间戳（秒）：','Unix timestamp (s): ')+Math.floor(ms/1000),
   pick(lang,'同一时刻各地时间（标准时，不计夏令时）：','Same instant elsewhere (standard time, no DST):')];
 cities.forEach(function(c){lines.push('  '+c[0]+': '+fmtInZone(ms,c[1]));});
 return lines.join('\n');
}
var L={run:function(i,l){var lang=(l==='en'?'en':'zh');var r=String(run(i==null?'':String(i),lang));if(lang==='en')r=r.replace(/[\u3400-\u9fff\uf900-\ufaff]/g,'');return r;}};Object.keys(EXTRA).forEach(function(k){L[k]=EXTRA[k];});root.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;})(typeof window!=='undefined'?window:globalThis);
