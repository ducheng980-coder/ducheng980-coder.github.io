(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}
function r2(n){return Math.round(n*100)/100;}
function r4(n){return Math.round(n*10000)/10000;}
function err(m){return {ok:false,error:m,lines:[{zh:'输入无效，请检查后重试。',en:'Invalid input, please check and retry.'}]};}
function L(lines,zh,en){lines.push({zh:String(zh),en:String(en)});}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

var SERVERS=[
['114DNS','114.114.114.114','114.114.115.115'],['阿里DNS','223.5.5.5','223.6.6.6'],
['腾讯DNSPod','119.29.29.29','119.28.28.28'],['百度DNS','180.76.76.76',''],
['Cloudflare','1.1.1.1','1.0.0.1'],['Google','8.8.8.8','8.8.4.4'],['Quad9','9.9.9.9','149.112.112.112']];
function compute(input){input=input||{};var q=String(input.q||'').trim().toLowerCase();
 var found=SERVERS.filter(function(s){return !q||s.join(' ').toLowerCase().indexOf(q)>=0;});
 var lines=[];
 found.forEach(function(s){
   L(lines,s[0]+'：主 '+s[1]+(s[2]?'，备 '+s[2]:'')+'；测速：ping '+s[1],
     s[0]+': primary '+s[1]+(s[2]?', secondary '+s[2]:'')+'; test: ping '+s[1]);});
 if(!found.length)L(lines,'未找到，换个关键词。','Not found; try another keyword.');
 return {ok:true,count:found.length,lines:lines};}

var api={compute:compute,esc:esc};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
