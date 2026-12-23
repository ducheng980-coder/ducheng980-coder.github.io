(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}
function r2(n){return Math.round(n*100)/100;}
function r4(n){return Math.round(n*10000)/10000;}
function err(m){return {ok:false,error:m,lines:[{zh:'输入无效，请检查后重试。',en:'Invalid input, please check and retry.'}]};}
function L(lines,zh,en){lines.push({zh:String(zh),en:String(en)});}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

function tiered(amount,tiers){var fee=0,prev=0;
 for(var i=0;i<tiers.length;i++){var cap=tiers[i][0],rate=tiers[i][1];
  if(amount<=prev)break;var part=Math.min(amount,cap)-prev;fee+=part*rate;prev=cap;}
 return fee;}
function compute(input){input=input||{};var amt=num(input.amount);
 if(!(amt>0))return err('invalid');
 var fee,lines=[];
 if(input.type==='enforce'){
   fee=amt<=10000?50:tiered(amt,[[10000,0.005],[500000,0.015],[5000000,0.01],[10000000,0.005],[Infinity,0.001]]);
 }else if(input.type==='preserve'){
   fee=amt<=1000?30:Math.min(5000,tiered(amt,[[1000,0.03],[100000,0.01],[Infinity,0.005]]));
 }else{
   fee=amt<=10000?50:tiered(amt,[[10000,0.005],[100000,0.025],[200000,0.02],[500000,0.015],[1000000,0.01],[2000000,0.009],[5000000,0.008],[10000000,0.007],[20000000,0.006],[Infinity,0.005]]);
 }
 fee=r2(fee);
 var nameZh={filing:'财产案件受理费',enforce:'申请执行费',preserve:'财产保全费'}[input.type]||'受理费';
 var nameEn={filing:'Filing fee',enforce:'Enforcement fee',preserve:'Preservation fee'}[input.type]||'Filing fee';
 L(lines,nameZh+'（标的 '+amt+' 元）：约 '+fee+' 元',nameEn+' (amount '+amt+'): about '+fee);
 L(lines,'简易程序/调解等情形可能减半，以法院核定为准。','Summary procedure or mediation may halve filing fees; court determination prevails.');
 return {ok:true,fee:fee,lines:lines};}

var api={compute:compute,esc:esc};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
