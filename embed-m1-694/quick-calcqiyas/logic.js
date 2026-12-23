(function(root){
'use strict';

function nums(s){var m=String(s).match(/-?\d+(?:\.\d+)?/g);return m?m.map(Number):[];}
function fmt(n,d){if(!isFinite(n))return String(n);var x=Number(n).toFixed(d==null?6:d);return x.replace(/\.?0+$/,'').replace(/\.$/,'')||'0';}
function pick(lang,zh,en){return lang==='en'?en:zh;}
var EXTRA={};

var UNITS=[['帕','Pa',1],['千帕','kPa',1000],['兆帕','MPa',1e6],['巴','bar',1e5],
['标准大气压','atm',101325],['毫米汞柱','mmHg',133.322387415],['磅每平方英寸','psi',6894.757293168],
['公斤力每平方厘米','kgf/cm2',98066.5],['托','Torr',133.322368421]];
function findUnit(s){
 var low=s.toLowerCase();
 var alias=[['mpa',2],['kpa',1],['psi',6],['mmhg',5],['atm',4],['bar',3],['torr',8],['kgf',7],['pa',0],['帕',0],['巴',3],['大气压',4],['毫米汞柱',5]];
 for(var i=0;i<alias.length;i++)if(low.includes(alias[i][0]))return alias[i][1];
 return 1;
}
function run(input,lang){
 var n=nums(input);
 if(!n.length)return pick(lang,'请输入数值加单位，如 101.325 kPa。','Enter value plus unit, e.g. 101.325 kPa.');
 var ui=findUnit(input),pa=n[0]*UNITS[ui][2];
 var lines=[pick(lang,'输入：','Input: ')+n[0]+' '+(lang==='en'?UNITS[ui][1]:UNITS[ui][0])+' = '+fmt(pa,4)+' Pa'];
 UNITS.forEach(function(u){lines.push('  '+(lang==='en'?u[1]:u[0])+' = '+fmt(pa/u[2],6));});
 return lines.join('\n');
}
var L={run:function(i,l){var lang=(l==='en'?'en':'zh');var r=String(run(i==null?'':String(i),lang));if(lang==='en')r=r.replace(/[\u3400-\u9fff\uf900-\ufaff]/g,'');return r;}};Object.keys(EXTRA).forEach(function(k){L[k]=EXTRA[k];});root.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;})(typeof window!=='undefined'?window:globalThis);
