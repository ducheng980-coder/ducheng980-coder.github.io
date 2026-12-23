(function(root){
'use strict';

function nums(s){var m=String(s).match(/-?\d+(?:\.\d+)?/g);return m?m.map(Number):[];}
function fmt(n,d){if(!isFinite(n))return String(n);var x=Number(n).toFixed(d==null?6:d);return x.replace(/\.?0+$/,'').replace(/\.$/,'')||'0';}
function pick(lang,zh,en){return lang==='en'?en:zh;}
var EXTRA={};

function run(input,lang){
 var n=nums(input),mins=n.length?n[0]:10;
 if(mins<=0||mins>600)return pick(lang,'请输入 1-600 之间的分钟数。','Enter minutes between 1 and 600.');
 var stages=lang==='en'?['Preparing updates','Downloading components','Installing features','Configuring settings','Almost there']
   :['准备更新','下载组件','安装功能','配置设置','即将完成'];
 var lines=[pick(lang,'计划时长：','Planned duration: ')+mins+pick(lang,' 分钟',' minutes')];
 stages.forEach(function(s,i){lines.push('  '+Math.round(mins*i/stages.length*10)/10+' min  '+s+'  ('+Math.round(i/stages.length*100)+'%)');});
 lines.push(pick(lang,'点「开始升级」进入全屏仿真，按 Esc 随时退出。纯属娱乐，不是真更新。',
   'Press Start for the full-screen simulation; Esc exits anytime. Purely for fun, not a real update.'));
 return lines.join('\n');
}
var L={run:function(i,l){var lang=(l==='en'?'en':'zh');var r=String(run(i==null?'':String(i),lang));if(lang==='en')r=r.replace(/[\u3400-\u9fff\uf900-\ufaff]/g,'');return r;}};Object.keys(EXTRA).forEach(function(k){L[k]=EXTRA[k];});root.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;})(typeof window!=='undefined'?window:globalThis);
