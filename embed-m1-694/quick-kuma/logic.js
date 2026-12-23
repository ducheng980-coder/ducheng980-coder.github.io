(function(root){
'use strict';

function nums(s){var m=String(s).match(/-?\d+(?:\.\d+)?/g);return m?m.map(Number):[];}
function fmt(n,d){if(!isFinite(n))return String(n);var x=Number(n).toFixed(d==null?6:d);return x.replace(/\.?0+$/,'').replace(/\.$/,'')||'0';}
function pick(lang,zh,en){return lang==='en'?en:zh;}
var EXTRA={};

var TABLE=[[64,'S'],[68,'S'],[72,'M'],[76,'M'],[80,'L'],[84,'L'],[88,'XL'],[92,'XL'],[96,'2XL'],[100,'3XL']];
function run(input,lang){
 var n=nums(input);
 if(!n.length||n[0]<50||n[0]>140)return pick(lang,'请输入腰围厘米数，如 78（50-140 之间）。','Enter waist in cm, e.g. 78 (50-140).');
 var cm=n[0],inch=cm/2.54;
 var letter=TABLE.reduce(function(best,row){return Math.abs(row[0]-cm)<Math.abs(best[0]-cm)?row:best;},TABLE[0])[1];
 var lines=[pick(lang,'腰围：','Waist: ')+cm+' cm = '+fmt(inch,1)+pick(lang,' 英寸',' inches'),
  pick(lang,'牛仔裤 W 码：','Jeans W size: ')+'W'+Math.round(inch),
  pick(lang,'中国号型（腰围档）：','CN size band: ')+Math.round(cm/4)*4,
  pick(lang,'字母码参考：','Letter size: ')+letter,
  pick(lang,'对照表（腰围cm / 英寸 / W码 / 字母码）：','Table (cm / inch / W / letter):')];
 TABLE.forEach(function(r){lines.push('  '+r[0]+' / '+fmt(r[0]/2.54,1)+' / W'+Math.round(r[0]/2.54)+' / '+r[1]);});
 return lines.join('\n');
}
var L={run:function(i,l){var lang=(l==='en'?'en':'zh');var r=String(run(i==null?'':String(i),lang));if(lang==='en')r=r.replace(/[\u3400-\u9fff\uf900-\ufaff]/g,'');return r;}};Object.keys(EXTRA).forEach(function(k){L[k]=EXTRA[k];});root.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;})(typeof window!=='undefined'?window:globalThis);
