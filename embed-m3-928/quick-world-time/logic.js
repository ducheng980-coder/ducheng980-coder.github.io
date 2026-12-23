(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}
function r2(n){return Math.round(n*100)/100;}
function r4(n){return Math.round(n*10000)/10000;}
function err(m){return {ok:false,error:m,lines:[{zh:'输入无效，请检查后重试。',en:'Invalid input, please check and retry.'}]};}
function L(lines,zh,en){lines.push({zh:String(zh),en:String(en)});}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

var CITIES=[['北京','Beijing','Asia/Shanghai'],['东京','Tokyo','Asia/Tokyo'],['新加坡','Singapore','Asia/Singapore'],
['迪拜','Dubai','Asia/Dubai'],['伦敦','London','Europe/London'],['巴黎','Paris','Europe/Paris'],
['纽约','New York','America/New_York'],['芝加哥','Chicago','America/Chicago'],['洛杉矶','Los Angeles','America/Los_Angeles'],
['悉尼','Sydney','Australia/Sydney'],['奥克兰','Auckland','Pacific/Auckland']];
function compute(input){input=input||{};
 var m=/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})$/.exec(String(input.utc||'').trim());
 if(!m)return err('invalid_time');
 var date=new Date(Date.UTC(+m[1],+m[2]-1,+m[3],+m[4],+m[5]));
 if(isNaN(date))return err('invalid_time');
 var lines=[],times={};
 CITIES.forEach(function(c){
   var fmt=new Intl.DateTimeFormat('en-GB',{timeZone:c[2],year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false});
   var t=fmt.format(date);times[c[2]]=t;
   L(lines,c[0]+'：'+t,c[1]+': '+t);});
 return {ok:true,times:times,lines:lines};}

var api={compute:compute,esc:esc};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
