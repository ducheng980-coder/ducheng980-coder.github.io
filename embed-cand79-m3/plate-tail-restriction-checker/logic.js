
(function(root){'use strict';
function addMonths(d,m){var x=new Date(d.getFullYear(),d.getMonth()+m,d.getDate());return x;}
function fmt(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function vaccineSchedule(birth){var d=new Date(birth+'T00:00:00');if(isNaN(d))throw new Error('invalid date');
 var items=[['卡介苗 BCG',0],['乙肝第1针 HepB-1',0],['乙肝第2针 HepB-2',1],['脊灰第1剂 IPV-1',2],['百白破第1剂 DTaP-1',2],['脊灰第2剂 IPV-2',3],['百白破第2剂 DTaP-2',3],['脊灰第3剂 IPV-3',4],['百白破第3剂 DTaP-3',4],['乙肝第3针 HepB-3',6],['A群流脑第1剂 MPSV-A-1',6],['麻腮风第1剂 MMR-1',8],['乙脑第1剂 JE-1',8],['A群流脑第2剂 MPSV-A-2',9],['百白破第4剂 DTaP-4',18],['麻腮风第2剂 MMR-2',18],['甲肝第1剂 HepA-1',18],['乙脑第2剂 JE-2',24],['A+C群流脑第1剂 MPSV-AC-1',36],['脊灰第4剂 IPV-4',48],['A+C群流脑第2剂 MPSV-AC-2',72],['百白破第5剂 DTaP-5',72]];
 return items.map(function(i){return{name:i[0],ageMonths:i[1],date:fmt(addMonths(d,i[1]))};});}
function soleTax(income,costs,deduct,halving){var taxable=Math.max(0,income-costs-deduct);
 var br=[[30000,.05,0],[90000,.10,1500],[300000,.20,10500],[500000,.30,40500],[Infinity,.35,65500]];
 var b=br.find(function(x){return taxable<=x[0];});var tax=Math.max(0,taxable*b[1]-b[2]);
 var halved=halving? (taxable<=2000000? tax/2 : tax - (2000000*b[1]-b[2])/2 ) : tax;
 return{taxable:taxable,rate:b[1],quickDeduction:b[2],tax:Math.round(tax*100)/100,taxAfterHalving:Math.round(Math.max(0,halved)*100)/100};}
function plateCheck(plate,date,rules){var m=String(plate).trim().match(/(\d)[A-Za-z]*$/);if(!m)throw new Error('plate tail digit not found');
 var tail=m[1],d=new Date(date+'T00:00:00');if(isNaN(d))throw new Error('invalid date');var dow=d.getDay();
 var rule=(dow>=1&&dow<=5)?String(rules[dow-1]||''):'';var restricted=rule.split('/').indexOf(tail)>=0;
 return{tail:tail,weekday:dow,rule:rule,restricted:restricted};}
function mdTable(text){var lines=String(text).trim().split(/\r?\n/).filter(function(l){return l.trim();});
 if(lines.length<1)throw new Error('empty input');
 var delim=lines[0].indexOf('\t')>=0?'\t':',';
 var rows=lines.map(function(l){return l.split(delim).map(function(c){return c.trim().replace(/\|/g,'\\|');});});
 var w=Math.max.apply(null,rows.map(function(r){return r.length;}));
 rows.forEach(function(r){while(r.length<w)r.push('');});
 var out=['| '+rows[0].join(' | ')+' |','| '+Array(w).fill('---').join(' | ')+' |'];
 rows.slice(1).forEach(function(r){out.push('| '+r.join(' | ')+' |');});return out.join('\n');}
function timetable(text){var grid={};String(text).split(/\r?\n/).forEach(function(l){var p=l.trim().split(/\s+/);if(p.length>=3){grid[p[0]+'|'+p[1]]=p.slice(2).join(' ');}});
 if(!Object.keys(grid).length)throw new Error('no valid lines: weekday period subject');return grid;}
function gantt(text){var tasks=String(text).split(/\r?\n/).filter(function(l){return l.trim();}).map(function(l){var p=l.split(',');if(p.length<3)throw new Error('line needs task,start,end');
 var s=new Date(p[1].trim()+'T00:00:00'),e=new Date(p[2].trim()+'T00:00:00');if(isNaN(s)||isNaN(e)||e<s)throw new Error('invalid dates');
 return{name:p[0].trim(),start:fmt(s),end:fmt(e),days:Math.round((e-s)/86400000)+1};});
 if(!tasks.length)throw new Error('empty input');return tasks;}
var api={vaccineSchedule:vaccineSchedule,soleTax:soleTax,plateCheck:plateCheck,mdTable:mdTable,timetable:timetable,gantt:gantt};
if(typeof module!=='undefined')module.exports=api;root.Cand79M3=api;})(typeof window!=='undefined'?window:globalThis);
