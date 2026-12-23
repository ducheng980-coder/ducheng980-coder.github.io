(function(root){
'use strict';

function nums(s){var m=String(s).match(/-?\d+(?:\.\d+)?/g);return m?m.map(Number):[];}
function fmt(n,d){if(!isFinite(n))return String(n);var x=Number(n).toFixed(d==null?6:d);return x.replace(/\.?0+$/,'').replace(/\.$/,'')||'0';}
function pick(lang,zh,en){return lang==='en'?en:zh;}
var EXTRA={};

function run(input,lang){
 var n=nums(input);
 if(!n.length)return pick(lang,'请输入一个非负数，如 2。','Enter a non-negative number, e.g. 2.');
 return n.map(function(x){
  if(x<0)return '√('+x+') = '+pick(lang,'负数在实数内无平方根（虚数 ','no real root (imaginary ')+fmt(Math.sqrt(-x),10)+'i)';
  var r=Math.sqrt(x);
  return '√'+x+' = '+fmt(r,10)+'   '+pick(lang,'校验 ','check ')+fmt(r,6)+'² = '+fmt(r*r,10);
 }).join('\n');
}
var L={run:function(i,l){var lang=(l==='en'?'en':'zh');var r=String(run(i==null?'':String(i),lang));if(lang==='en')r=r.replace(/[\u3400-\u9fff\uf900-\ufaff]/g,'');return r;}};Object.keys(EXTRA).forEach(function(k){L[k]=EXTRA[k];});root.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;})(typeof window!=='undefined'?window:globalThis);
