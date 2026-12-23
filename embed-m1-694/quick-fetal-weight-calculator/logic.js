(function(root){
'use strict';

function nums(s){var m=String(s).match(/-?\d+(?:\.\d+)?/g);return m?m.map(Number):[];}
function fmt(n,d){if(!isFinite(n))return String(n);var x=Number(n).toFixed(d==null?6:d);return x.replace(/\.?0+$/,'').replace(/\.$/,'')||'0';}
function pick(lang,zh,en){return lang==='en'?en:zh;}
var EXTRA={};

function run(input,lang){
 var n=nums(input);
 if(n.length<4)return pick(lang,'请依次输入 BPD、HC、AC、FL 四个数（厘米），用逗号分隔，如 9.0,33,32,7.0。',
   'Enter BPD, HC, AC, FL in centimetres, comma separated, e.g. 9.0,33,32,7.0.');
 var bpd=n[0],hc=n[1],ac=n[2],fl=n[3];
 if([bpd,hc,ac,fl].some(function(v){return v<=0||v>60;}))
  return pick(lang,'数值看起来不合理：四项都应在 0-60 厘米之间，请核对 B 超单单位。','Values look unrealistic: each should be 0-60 cm. Check the units on your scan report.');
 var log10=1.3596-0.00386*ac*fl+0.0064*hc+0.00061*bpd*ac+0.0424*ac+0.174*fl;
 var g=Math.pow(10,log10);
 return pick(lang,'估算胎儿体重：约 ','Estimated fetal weight: about ')+Math.round(g)+pick(lang,' 克（约 ',' g (about ')+(g/500).toFixed(2)+pick(lang,' 斤）',' jin)')+'\n'+
  'BPD='+bpd+'cm HC='+hc+'cm AC='+ac+'cm FL='+fl+'cm\n'+
  pick(lang,'公式：Hadlock 四参数公式。仅供参考，实际体重有 ±10% 左右误差，请以产科医生判断为准。',
       'Formula: Hadlock four-parameter. For reference only; real weight varies by about +/-10%. Follow your obstetrician.');
}
var L={run:function(i,l){var lang=(l==='en'?'en':'zh');var r=String(run(i==null?'':String(i),lang));if(lang==='en')r=r.replace(/[\u3400-\u9fff\uf900-\ufaff]/g,'');return r;}};Object.keys(EXTRA).forEach(function(k){L[k]=EXTRA[k];});root.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;})(typeof window!=='undefined'?window:globalThis);
