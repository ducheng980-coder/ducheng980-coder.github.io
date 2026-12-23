(function(root){
'use strict';

function nums(s){var m=String(s).match(/-?\d+(?:\.\d+)?/g);return m?m.map(Number):[];}
function fmt(n,d){if(!isFinite(n))return String(n);var x=Number(n).toFixed(d==null?6:d);return x.replace(/\.?0+$/,'').replace(/\.$/,'')||'0';}
function pick(lang,zh,en){return lang==='en'?en:zh;}
var EXTRA={};

var WORDS=['最好','第一','唯一','顶级','极品','完美','绝对','百分百','100%','包治','根治','治愈','疗效','药到病除','祖传秘方','加微信','加QQ','私聊','返利','刷单','代刷','赌博','博彩','彩票预测','稳赚','暴富','一夜暴富','免费领取','点击领取','官方认证','国家级','世界级','驰名商标','特供','专供','免检','无副作用','纯天然无添加','快速减肥','一吃就瘦','丰胸','壮阳','延时','代孕','办证','刻章','发票代开','VPN','翻墙','best ever','number one','guaranteed cure','miracle','get rich quick'];
function run(input,lang){
 var text=input,hits=[];
 WORDS.forEach(function(w){
  var idx=[],from=0;
  while(true){var i=text.toLowerCase().indexOf(w.toLowerCase(),from);if(i<0)break;idx.push(i);from=i+w.length;}
  if(idx.length)hits.push({w:w,count:idx.length,pos:idx});
 });
 if(!hits.length)return pick(lang,'未命中内置词表。注意：词表只是常用示例，发布前仍请按平台规则复核。',
   'No hits in the built-in list. The list is a common sample; still check platform rules before publishing.');
 var total=hits.reduce(function(s,h){return s+h.count;},0);
 var masked=text;
 hits.slice().sort(function(a,b){return b.w.length-a.w.length;}).forEach(function(h){
  masked=masked.split(h.w).join('*'.repeat(h.w.length));
 });
 var lines=[pick(lang,'命中 ','Hits: ')+hits.length+pick(lang,' 个词，共 ',' words, ')+total+pick(lang,' 处：',' occurrences:')];
 hits.forEach(function(h){lines.push('  '+h.w+' x'+h.count+' @ '+h.pos.join(','));});
 lines.push(pick(lang,'打码版：','Masked: ')+masked);
 return lines.join('\n');
}
var L={run:function(i,l){var lang=(l==='en'?'en':'zh');var r=String(run(i==null?'':String(i),lang));if(lang==='en')r=r.replace(/[\u3400-\u9fff\uf900-\ufaff]/g,'');return r;}};Object.keys(EXTRA).forEach(function(k){L[k]=EXTRA[k];});root.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;})(typeof window!=='undefined'?window:globalThis);
