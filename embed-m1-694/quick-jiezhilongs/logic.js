(function(root){
'use strict';

function nums(s){var m=String(s).match(/-?\d+(?:\.\d+)?/g);return m?m.map(Number):[];}
function fmt(n,d){if(!isFinite(n))return String(n);var x=Number(n).toFixed(d==null?6:d);return x.replace(/\.?0+$/,'').replace(/\.$/,'')||'0';}
function pick(lang,zh,en){return lang==='en'?en:zh;}
var EXTRA={};

// CN size -> circumference mm approx: size 8 = 48mm, +1mm per size
function run(input,lang){
 var m=input.match(/(?:号|size)\s*(\d+(?:\.\d+)?)/i),cn,circ;
 if(m){cn=parseFloat(m[1]);circ=cn+40;}
 else{var n=nums(input);if(!n.length)return pick(lang,'请输入手指周长毫米数，如 54；或输入 号13。','Enter circumference in mm, e.g. 54; or size13.');
  circ=n[0];cn=circ-40;}
 var dia=circ/Math.PI,us=(circ-36.5)/2.55,eu=circ;
 var lines=[pick(lang,'手指周长：','Circumference: ')+fmt(circ,1)+' mm',
  pick(lang,'内径：','Inner diameter: ')+fmt(dia,2)+' mm',
  pick(lang,'中国号：','CN size: ')+fmt(cn,1),
  pick(lang,'美号：','US size: ')+fmt(us,1),
  pick(lang,'欧号：','EU size: ')+fmt(eu,0)];
 lines.push(pick(lang,'对照表（中国号 / 周长mm / 内径mm / 美号）：','Table (CN / circ mm / dia mm / US):'));
 for(var s=8;s<=24;s+=2)lines.push('  '+s+' / '+(s+40)+' / '+fmt((s+40)/Math.PI,1)+' / '+fmt((s+40-36.5)/2.55,1));
 lines.push(pick(lang,'提示：晚上手指略胀，量周长建议留 0.5-1mm 余量。','Tip: fingers swell by evening; leave 0.5-1 mm slack.'));
 return lines.join('\n');
}
var L={run:function(i,l){var lang=(l==='en'?'en':'zh');var r=String(run(i==null?'':String(i),lang));if(lang==='en')r=r.replace(/[\u3400-\u9fff\uf900-\ufaff]/g,'');return r;}};Object.keys(EXTRA).forEach(function(k){L[k]=EXTRA[k];});root.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;})(typeof window!=='undefined'?window:globalThis);
