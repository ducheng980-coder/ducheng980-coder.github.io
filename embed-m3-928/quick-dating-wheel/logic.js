(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}
function r2(n){return Math.round(n*100)/100;}
function r4(n){return Math.round(n*10000)/10000;}
function err(m){return {ok:false,error:m,lines:[{zh:'输入无效，请检查后重试。',en:'Invalid input, please check and retry.'}]};}
function L(lines,zh,en){lines.push({zh:String(zh),en:String(en)});}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

function compute(input){input=input||{};
 var opts=String(input.options||'').split(/\n/).map(function(s){return s.trim();}).filter(Boolean);
 if(opts.length<2)return err('need_options');
 var seed=num(input.seed);
 var rnd;
 if(isFinite(seed)){var t=seed>>>0||1;rnd=function(){t+=0x6D2B79F5;var x=t;x=Math.imul(x^(x>>>15),x|1);x^=x+Math.imul(x^(x>>>7),x|61);return ((x^(x>>>14))>>>0)/4294967296;};}
 else rnd=Math.random;
 var shuffled=opts.slice();
 for(var i=shuffled.length-1;i>0;i--){var j=Math.floor(rnd()*(i+1));var tmp=shuffled[i];shuffled[i]=shuffled[j];shuffled[j]=tmp;}
 var pick=shuffled[0], lines=[];
 L(lines,'转盘选中：'+pick,'Wheel picked: '+pick);
 L(lines,'打乱顺序：'+shuffled.join(' → '),'Shuffled order: '+shuffled.join(' → '));
 return {ok:true,pick:pick,shuffled:shuffled,lines:lines};}

var api={compute:compute,esc:esc};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
