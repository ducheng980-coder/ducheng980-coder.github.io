(function(root){
'use strict';

function nums(s){var m=String(s).match(/-?\d+(?:\.\d+)?/g);return m?m.map(Number):[];}
function fmt(n,d){if(!isFinite(n))return String(n);var x=Number(n).toFixed(d==null?6:d);return x.replace(/\.?0+$/,'').replace(/\.$/,'')||'0';}
function pick(lang,zh,en){return lang==='en'?en:zh;}
var EXTRA={};

var MEN=[[68,'S'],[76,'M'],[84,'L'],[92,'XL'],[100,'2XL'],[108,'3XL']];
var WOMEN=[[60,'S'],[66,'M'],[72,'L'],[78,'XL'],[84,'2XL'],[90,'3XL']];
function nearest(table,cm){return table.reduce(function(b,r){return Math.abs(r[0]-cm)<Math.abs(b[0]-cm)?r:b;},table[0]);}
function run(input,lang){
 var n=nums(input);
 if(!n.length||n[0]<45||n[0]>140)return pick(lang,'请输入腰围厘米数，如 76。','Enter waist in cm, e.g. 76.');
 var cm=n[0];
 var lines=[pick(lang,'腰围：','Waist: ')+cm+' cm',
  pick(lang,'男士参考：','Men: ')+nearest(MEN,cm)[1]+pick(lang,'（标准腰围 ',' (standard waist ')+nearest(MEN,cm)[0]+' cm)',
  pick(lang,'女士参考：','Women: ')+nearest(WOMEN,cm)[1]+pick(lang,'（标准腰围 ',' (standard waist ')+nearest(WOMEN,cm)[0]+' cm)',
  pick(lang,'男士对照（腰围cm / 码）：','Men table (cm / size):')+' '+MEN.map(function(r){return r[0]+'/'+r[1];}).join('  '),
  pick(lang,'女士对照（腰围cm / 码）：','Women table (cm / size):')+' '+WOMEN.map(function(r){return r[0]+'/'+r[1];}).join('  ')];
 return lines.join('\n');
}
var L={run:function(i,l){var lang=(l==='en'?'en':'zh');var r=String(run(i==null?'':String(i),lang));if(lang==='en')r=r.replace(/[\u3400-\u9fff\uf900-\ufaff]/g,'');return r;}};Object.keys(EXTRA).forEach(function(k){L[k]=EXTRA[k];});root.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;})(typeof window!=='undefined'?window:globalThis);
