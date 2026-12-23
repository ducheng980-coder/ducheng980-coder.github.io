(function(root){
'use strict';

function nums(s){var m=String(s).match(/-?\d+(?:\.\d+)?/g);return m?m.map(Number):[];}
function fmt(n,d){if(!isFinite(n))return String(n);var x=Number(n).toFixed(d==null?6:d);return x.replace(/\.?0+$/,'').replace(/\.$/,'')||'0';}
function pick(lang,zh,en){return lang==='en'?en:zh;}
var EXTRA={};

function run(input,lang){
 var n=nums(input);
 if(n.length<3)return pick(lang,'请依次输入外径mm、壁厚mm、长度m，如 57,3,6。','Enter OD mm, wall mm, length m, e.g. 57,3,6.');
 var od=n[0],wall=n[1],len=n[2];
 if(od<=0||wall<=0||wall*2>=od||len<=0)return pick(lang,'数值不合理：壁厚须小于外径的一半。','Unrealistic: wall must be under half the outer diameter.');
 var id=od-2*wall;
 var area=Math.PI/4*(od*od-id*id); // mm2
 var perMeter=area*1000*7.93/1e6; // kg/m
 return pick(lang,'外径 ','OD ')+od+'mm  '+pick(lang,'壁厚 ','wall ')+wall+'mm  '+pick(lang,'内径 ','ID ')+fmt(id,2)+'mm\n'+
  pick(lang,'每米重量：','Weight per metre: ')+fmt(perMeter,3)+' kg/m\n'+
  pick(lang,'总长 ','Total ')+len+'m '+pick(lang,'重量：','weight: ')+fmt(perMeter*len,3)+' kg\n'+
  pick(lang,'按 304 不锈钢密度 7.93 g/cm³ 计算，316 密度 7.98 结果略高。','At 304 density 7.93 g/cm3; 316 at 7.98 is slightly heavier.');
}
var L={run:function(i,l){var lang=(l==='en'?'en':'zh');var r=String(run(i==null?'':String(i),lang));if(lang==='en')r=r.replace(/[\u3400-\u9fff\uf900-\ufaff]/g,'');return r;}};Object.keys(EXTRA).forEach(function(k){L[k]=EXTRA[k];});root.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;})(typeof window!=='undefined'?window:globalThis);
