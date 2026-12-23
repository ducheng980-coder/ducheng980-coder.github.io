(function(root){
'use strict';

function nums(s){var m=String(s).match(/-?\d+(?:\.\d+)?/g);return m?m.map(Number):[];}
function fmt(n,d){if(!isFinite(n))return String(n);var x=Number(n).toFixed(d==null?6:d);return x.replace(/\.?0+$/,'').replace(/\.$/,'')||'0';}
function pick(lang,zh,en){return lang==='en'?en:zh;}
var EXTRA={};

var CUPS=[[7.5,'AA'],[10,'A'],[12.5,'B'],[15,'C'],[17.5,'D'],[20,'E'],[22.5,'F'],[25,'G'],[27.5,'H']];
function cupOf(diff){
 var best='AA',bd=1e9;
 CUPS.forEach(function(c){var d=Math.abs(c[0]-diff);if(d<bd){bd=d;best=c[1];}});
 return best;
}
function run(input,lang){
 var n=nums(input);
 if(n.length<2)return pick(lang,'请依次输入下胸围、上胸围（厘米），如 75,90。','Enter underbust then bust in cm, e.g. 75,90.');
 var under=n[0],bust=n[1],diff=bust-under;
 if(under<55||under>120||diff<0||diff>35)return pick(lang,'数值不合理：下胸围一般 65-95，上胸围应大于下胸围。','Unrealistic values: underbust is usually 65-95 and bust should exceed it.');
 var band=Math.round(under/5)*5,cup=cupOf(diff);
 var usBand=Math.round(band/2.54/2)*2;
 var lines=[pick(lang,'下胸围：','Underbust: ')+under+' cm  '+pick(lang,'上胸围：','Bust: ')+bust+' cm  '+pick(lang,'围差：','Difference: ')+fmt(diff,1)+' cm',
  pick(lang,'中国/欧洲尺码：','CN/EU size: ')+band+cup,
  pick(lang,'美国尺码：','US size: ')+usBand+cup,
  pick(lang,'罩杯对照（围差cm / 罩杯）：','Cup table (diff cm / cup):')];
 CUPS.forEach(function(c){lines.push('  '+c[0]+' / '+c[1]);});
 lines.push(pick(lang,'提示：不同品牌版型差异大，试穿以不勒不空杯为准。','Tip: brands vary; fit should be snug without gaping.'));
 return lines.join('\n');
}
var L={run:function(i,l){var lang=(l==='en'?'en':'zh');var r=String(run(i==null?'':String(i),lang));if(lang==='en')r=r.replace(/[\u3400-\u9fff\uf900-\ufaff]/g,'');return r;}};Object.keys(EXTRA).forEach(function(k){L[k]=EXTRA[k];});root.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;})(typeof window!=='undefined'?window:globalThis);
