(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}
function r2(n){return Math.round(n*100)/100;}
function r4(n){return Math.round(n*10000)/10000;}
function err(m){return {ok:false,error:m,lines:[{zh:'输入无效，请检查后重试。',en:'Invalid input, please check and retry.'}]};}
function L(lines,zh,en){lines.push({zh:String(zh),en:String(en)});}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

function compute(input){input=input||{};var count=Math.min(20,Math.max(1,Math.round(num(input.count)||5)));
 var seed=num(input.seed),rnd;
 if(isFinite(seed)){var t=seed>>>0||1;rnd=function(){t+=0x6D2B79F5;var x=t;x=Math.imul(x^(x>>>15),x|1);x^=x+Math.imul(x^(x>>>7),x|61);return ((x^(x>>>14))>>>0)/4294967296;};}
 else rnd=Math.random;
 var osList=['Windows NT 10.0; Win64; x64','Macintosh; Intel Mac OS X 10_15_7','X11; Linux x86_64'];
 function pick(arr){return arr[Math.floor(rnd()*arr.length)];}
 function ver(min,max){return Math.floor(min+rnd()*(max-min+1));}
 var uas=[],lines=[];
 for(var i=0;i<count;i++){var os=pick(osList),ua;
  if(input.browser==='firefox'){var fv=ver(115,133);
   ua='Mozilla/5.0 ('+os+'; rv:'+fv+'.0) Gecko/20100101 Firefox/'+fv+'.0';}
  else if(input.browser==='safari'){var sv=ver(16,18);
   ua='Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/'+sv+'.'+ver(0,6)+' Safari/605.1.15';}
  else{var cv=ver(120,131);
   ua='Mozilla/5.0 ('+os+') AppleWebKit/537.36 (KHTML, like Gecko) Chrome/'+cv+'.0.'+ver(6000,6900)+'.'+ver(50,200)+' Safari/537.36';
   if(input.browser==='edge')ua+=' Edg/'+cv+'.0.'+ver(2000,2900)+'.'+ver(50,150);}
  uas.push(ua);L(lines,ua,ua);}
 return {ok:true,uas:uas,lines:lines};}

var api={compute:compute,esc:esc};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
