(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}
function r2(n){return Math.round(n*100)/100;}
function r4(n){return Math.round(n*10000)/10000;}
function err(m){return {ok:false,error:m,lines:[{zh:'输入无效，请检查后重试。',en:'Invalid input, please check and retry.'}]};}
function L(lines,zh,en){lines.push({zh:String(zh),en:String(en)});}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

function compute(input){input=input||{};var gmv=num(input.gmv),rate=num(input.rate),plat=num(input.platform)||0,ref=num(input.refund)||0,orders=num(input.orders)||0;
 if(!(gmv>=0&&rate>=0&&rate<=100&&plat>=0&&plat<=100&&ref>=0&&ref<100))return err('invalid');
 var effective=gmv*(1-ref/100), gross=effective*rate/100, fee=gross*plat/100, net=gross-fee;
 var lines=[];
 L(lines,'有效成交额（扣退款）：'+r2(effective)+' 元','Effective GMV after refunds: '+r2(effective));
 L(lines,'毛佣金：'+r2(gross)+' 元，平台/服务费：'+r2(fee)+' 元','Gross commission: '+r2(gross)+', platform fee: '+r2(fee));
 L(lines,'到手佣金约：'+r2(net)+' 元'+(orders>0?'，单均 '+r2(net/orders)+' 元':''),'Net commission: '+r2(net)+(orders>0?', per order '+r2(net/orders):''));
 return {ok:true,effective:r2(effective),gross:r2(gross),net:r2(net),lines:lines};}

var api={compute:compute,esc:esc};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
