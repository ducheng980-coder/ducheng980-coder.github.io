(function(root){
'use strict';

function nums(s){var m=String(s).match(/-?\d+(?:\.\d+)?/g);return m?m.map(Number):[];}
function fmt(n,d){if(!isFinite(n))return String(n);var x=Number(n).toFixed(d==null?6:d);return x.replace(/\.?0+$/,'').replace(/\.$/,'')||'0';}
function pick(lang,zh,en){return lang==='en'?en:zh;}
var EXTRA={};

function run(input,lang){
 var n=nums(input);
 if(!n.length)return pick(lang,'请输入一个正数，如 10。','Enter a positive number, e.g. 10.');
 var x=n[0];
 if(x<=0)return pick(lang,'对数只对正数有定义，请输入大于 0 的数。','Logarithms need a positive input.');
 return 'ln('+x+') = '+fmt(Math.log(x),10)+'\n'+
  'log10('+x+') = '+fmt(Math.log10(x),10)+'\n'+
  'log2('+x+') = '+fmt(Math.log2(x),10)+'\n'+
  pick(lang,'校验 e^ln(x) = ','Check e^ln(x) = ')+fmt(Math.exp(Math.log(x)),10);
}
var L={run:function(i,l){var lang=(l==='en'?'en':'zh');var r=String(run(i==null?'':String(i),lang));if(lang==='en')r=r.replace(/[\u3400-\u9fff\uf900-\ufaff]/g,'');return r;}};Object.keys(EXTRA).forEach(function(k){L[k]=EXTRA[k];});root.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;})(typeof window!=='undefined'?window:globalThis);
