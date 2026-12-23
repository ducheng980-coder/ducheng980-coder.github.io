(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}
function r2(n){return Math.round(n*100)/100;}
function r4(n){return Math.round(n*10000)/10000;}
function err(m){return {ok:false,error:m,lines:[{zh:'输入无效，请检查后重试。',en:'Invalid input, please check and retry.'}]};}
function L(lines,zh,en){lines.push({zh:String(zh),en:String(en)});}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

var PHONES=[
['报警','Emergency police','110','紧急'],['火警','Fire','119','紧急'],['急救','Ambulance','120','紧急'],
['交通事故报警','Traffic accident','122','紧急'],['政务服务热线','Government services','12345','公共服务'],
['消费者投诉','Consumer complaints','12315','公共服务'],['人社服务','Human resources & social security','12333','公共服务'],
['铁路客服','Railway service','12306','公共服务'],['电力客服','Power service','95598','公共服务'],
['工商银行','ICBC','95588','银行'],['建设银行','CCB','95533','银行'],['农业银行','ABC','95599','银行'],
['中国银行','Bank of China','95566','银行'],['交通银行','Bank of Communications','95559','银行'],
['招商银行','CMB','95555','银行'],['邮储银行','PSBC','95580','银行'],
['中国移动','China Mobile','10086','运营商'],['中国联通','China Unicom','10010','运营商'],['中国电信','China Telecom','10000','运营商'],
['顺丰速运','SF Express','95338','快递'],['中国邮政EMS','EMS','11183','快递']];
function compute(input){input=input||{};var q=String(input.q||'').trim().toLowerCase();
 var found=PHONES.filter(function(p){return !q||p.join(' ').toLowerCase().indexOf(q)>=0;});
 var lines=[];
 var catEn={'紧急':'Emergency','公共服务':'Public service','银行':'Bank','运营商':'Carrier','快递':'Courier'};
 found.forEach(function(p){L(lines,'【'+p[3]+'】'+p[0]+'：'+p[2],'['+(catEn[p[3]]||p[3])+'] '+p[1]+': '+p[2]);});
 if(!found.length)L(lines,'未找到，换个关键词；紧急情况请拨110/119/120。','Not found; for emergencies call 110/119/120.');
 return {ok:true,count:found.length,lines:lines};}

var api={compute:compute,esc:esc};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
