(function(root){
'use strict';

function nums(s){var m=String(s).match(/-?\d+(?:\.\d+)?/g);return m?m.map(Number):[];}
function fmt(n,d){if(!isFinite(n))return String(n);var x=Number(n).toFixed(d==null?6:d);return x.replace(/\.?0+$/,'').replace(/\.$/,'')||'0';}
function pick(lang,zh,en){return lang==='en'?en:zh;}
var EXTRA={};

var FONTS=['"KaiTi","STKaiti",serif','"Xingkai SC","STXingkai","KaiTi",cursive','"Segoe Script","Brush Script MT",cursive'];
function sigParams(input){
 var parts=input.split(/[,，]/),name=(parts[0]||'').trim()||'Signature';
 var style=Math.max(1,Math.min(3,parseInt(parts[1])||1));
 return {name:name,style:style,font:FONTS[style-1],size:name.length<=3?150:(name.length<=6?110:76),color:'#1a2a6b'};
}
EXTRA.sigParams=sigParams;
function run(input,lang){
 var p=sigParams(input);
 return pick(lang,'签名文字：','Signature text: ')+p.name+'\n'+pick(lang,'样式：','Style: ')+p.style+'\n'+
  pick(lang,'点「生成签名」在画布预览，满意后下载透明底 PNG。','Press Draw to preview on canvas, then download the transparent PNG.');
}
var L={run:function(i,l){var lang=(l==='en'?'en':'zh');var r=String(run(i==null?'':String(i),lang));if(lang==='en')r=r.replace(/[\u3400-\u9fff\uf900-\ufaff]/g,'');return r;}};Object.keys(EXTRA).forEach(function(k){L[k]=EXTRA[k];});root.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;})(typeof window!=='undefined'?window:globalThis);
