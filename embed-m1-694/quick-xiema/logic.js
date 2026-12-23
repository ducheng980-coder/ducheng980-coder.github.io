(function(root){
'use strict';

function nums(s){var m=String(s).match(/-?\d+(?:\.\d+)?/g);return m?m.map(Number):[];}
function fmt(n,d){if(!isFinite(n))return String(n);var x=Number(n).toFixed(d==null?6:d);return x.replace(/\.?0+$/,'').replace(/\.$/,'')||'0';}
function pick(lang,zh,en){return lang==='en'?en:zh;}
var EXTRA={};

function sizes(cm){
 var eu=Math.round((cm+1.5)*1.5*2)/2;
 return {cn:Math.round(cm*2),eu:eu,usM:Math.round((cm*1.5-20)*2)/2,usW:Math.round((cm*1.5-18.5)*2)/2,uk:Math.round((cm*1.5-20.5)*2)/2,jp:cm};
}
function run(input,lang){
 var n=nums(input);
 if(!n.length||n[0]<15||n[0]>35)return pick(lang,'请输入脚长厘米数，如 26.5（15-35 之间）。','Enter foot length in cm, e.g. 26.5 (15-35).');
 var s=sizes(n[0]);
 var lines=[pick(lang,'脚长：','Foot length: ')+n[0]+' cm',
  pick(lang,'中国码：','CN size: ')+s.cn,
  pick(lang,'欧码：','EU size: ')+fmt(s.eu,1),
  pick(lang,'美码男：','US men: ')+fmt(s.usM,1)+'   '+pick(lang,'美码女：','US women: ')+fmt(s.usW,1),
  pick(lang,'英码：','UK size: ')+fmt(s.uk,1)+'   '+pick(lang,'日本码：','JP size: ')+fmt(s.jp,1),
  pick(lang,'对照表（脚长cm / 中国码 / 欧码 / 美码男 / 美码女）：','Table (cm / CN / EU / US-M / US-W):')];
 for(var cm=22;cm<=29;cm+=1){var t=sizes(cm);lines.push('  '+cm+' / '+t.cn+' / '+fmt(t.eu,1)+' / '+fmt(t.usM,1)+' / '+fmt(t.usW,1));}
 lines.push(pick(lang,'提示：各品牌版型有差异，运动鞋建议大半码。','Tip: brands vary; go half a size up for running shoes.'));
 return lines.join('\n');
}
var L={run:function(i,l){var lang=(l==='en'?'en':'zh');var r=String(run(i==null?'':String(i),lang));if(lang==='en')r=r.replace(/[\u3400-\u9fff\uf900-\ufaff]/g,'');return r;}};Object.keys(EXTRA).forEach(function(k){L[k]=EXTRA[k];});root.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;})(typeof window!=='undefined'?window:globalThis);
