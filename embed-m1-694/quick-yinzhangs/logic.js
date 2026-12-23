(function(root){
'use strict';

function nums(s){var m=String(s).match(/-?\d+(?:\.\d+)?/g);return m?m.map(Number):[];}
function fmt(n,d){if(!isFinite(n))return String(n);var x=Number(n).toFixed(d==null?6:d);return x.replace(/\.?0+$/,'').replace(/\.$/,'')||'0';}
function pick(lang,zh,en){return lang==='en'?en:zh;}
var EXTRA={};

function sealParams(input){
 var parts=input.split(/[,，]/),text=(parts[0]||'').trim().slice(0,6)||'印章';
 var shape=/方|square/i.test(parts[1]||'')?'square':'round';
 return {text:text,shape:shape,color:'#c0392b'};
}
EXTRA.sealParams=sealParams;
function run(input,lang){
 var p=sealParams(input);
 return pick(lang,'印章文字：','Seal text: ')+p.text+'\n'+pick(lang,'形状：','Shape: ')+
  (p.shape==='round'?pick(lang,'圆形','round'):pick(lang,'方形','square'))+'\n'+
  pick(lang,'点「生成印章」预览，满意后下载 PNG。仅供娱乐与设计参考，不得用于伪造证件。',
       'Press Draw to preview, then download the PNG. For fun and design reference only; never forge documents.');
}
var L={run:function(i,l){var lang=(l==='en'?'en':'zh');var r=String(run(i==null?'':String(i),lang));if(lang==='en')r=r.replace(/[\u3400-\u9fff\uf900-\ufaff]/g,'');return r;}};Object.keys(EXTRA).forEach(function(k){L[k]=EXTRA[k];});root.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;})(typeof window!=='undefined'?window:globalThis);
