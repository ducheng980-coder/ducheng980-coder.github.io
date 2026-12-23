(function(root){
'use strict';

function nums(s){var m=String(s).match(/-?\d+(?:\.\d+)?/g);return m?m.map(Number):[];}
function fmt(n,d){if(!isFinite(n))return String(n);var x=Number(n).toFixed(d==null?6:d);return x.replace(/\.?0+$/,'').replace(/\.$/,'')||'0';}
function pick(lang,zh,en){return lang==='en'?en:zh;}
var EXTRA={};

function run(input,lang){
 var n=nums(input);
 if(!n.length||n[0]<=0)return pick(lang,'请输入正数半径，如 5。','Enter a positive radius, e.g. 5.');
 var r=n[0],hemi=2/3*Math.PI*r*r*r,sphere=4/3*Math.PI*r*r*r;
 return pick(lang,'半径 r = ','Radius r = ')+r+'\n'+
  pick(lang,'半球体积 (2/3)πr³ = ','Hemisphere volume (2/3)πr³ = ')+fmt(hemi,4)+'\n'+
  pick(lang,'整球体积 (4/3)πr³ = ','Full sphere (4/3)πr³ = ')+fmt(sphere,4);
}
var L={run:function(i,l){var lang=(l==='en'?'en':'zh');var r=String(run(i==null?'':String(i),lang));if(lang==='en')r=r.replace(/[\u3400-\u9fff\uf900-\ufaff]/g,'');return r;}};Object.keys(EXTRA).forEach(function(k){L[k]=EXTRA[k];});root.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;})(typeof window!=='undefined'?window:globalThis);
