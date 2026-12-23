(function(root){
'use strict';

function nums(s){var m=String(s).match(/-?\d+(?:\.\d+)?/g);return m?m.map(Number):[];}
function fmt(n,d){if(!isFinite(n))return String(n);var x=Number(n).toFixed(d==null?6:d);return x.replace(/\.?0+$/,'').replace(/\.$/,'')||'0';}
function pick(lang,zh,en){return lang==='en'?en:zh;}
var EXTRA={};

var LPR=[['2019-08-20',4.25,4.85],['2019-09-20',4.20,4.85],['2019-11-20',4.15,4.80],
['2020-02-20',4.05,4.75],['2020-04-20',3.85,4.65],['2021-12-20',3.80,4.65],
['2022-01-20',3.70,4.60],['2022-05-20',3.70,4.45],['2022-08-22',3.65,4.30],
['2023-06-20',3.55,4.20],['2023-08-21',3.45,4.20],['2024-02-20',3.45,3.95],
['2024-07-22',3.35,3.85],['2024-10-21',3.10,3.60],['2025-05-20',3.00,3.50]];
function run(input,lang){
 var n=nums(input),year=n.length?String(n[0]|0):'';
 var rows=LPR.filter(function(r){return !year||r[0].startsWith(year);});
 if(!rows.length)return pick(lang,'没有该年份的调整记录，试试 2019-2025。','No adjustments that year; try 2019-2025.');
 var lines=[pick(lang,'日期        1年期LPR  5年期以上LPR','Date        1Y LPR   5Y+ LPR')];
 rows.forEach(function(r,i){
  var idx=LPR.indexOf(r),note='';
  if(idx>0){var d1=(r[1]-LPR[idx-1][1])*100,d5=(r[2]-LPR[idx-1][2])*100;
   note='  ('+(d1?('1Y '+(d1>0?'+':'')+Math.round(d1)+'bp'):'')+(d1&&d5?', ':'')+(d5?('5Y '+(d5>0?'+':'')+Math.round(d5)+'bp'):'')+')';}
  lines.push(r[0]+'  '+r[1].toFixed(2)+'%    '+r[2].toFixed(2)+'%'+note);
 });
 lines.push(pick(lang,'说明：LPR 每月 20 日公布，未调整月份不列。房贷利率多挂钩 5 年期以上 LPR。',
   'Note: LPR is published monthly on the 20th; unchanged months are omitted. Mortgages usually track the 5Y+ rate.'));
 return lines.join('\n');
}
var L={run:function(i,l){var lang=(l==='en'?'en':'zh');var r=String(run(i==null?'':String(i),lang));if(lang==='en')r=r.replace(/[\u3400-\u9fff\uf900-\ufaff]/g,'');return r;}};Object.keys(EXTRA).forEach(function(k){L[k]=EXTRA[k];});root.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;})(typeof window!=='undefined'?window:globalThis);
