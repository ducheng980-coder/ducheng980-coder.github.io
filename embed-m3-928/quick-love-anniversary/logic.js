(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}
function r2(n){return Math.round(n*100)/100;}
function r4(n){return Math.round(n*10000)/10000;}
function err(m){return {ok:false,error:m,lines:[{zh:'输入无效，请检查后重试。',en:'Invalid input, please check and retry.'}]};}
function L(lines,zh,en){lines.push({zh:String(zh),en:String(en)});}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

function dparse(s){var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s||''));if(!m)return null;
 var d=new Date(Date.UTC(+m[1],+m[2]-1,+m[3]));return isNaN(d)?null:d;}
function fmt(d){return d.toISOString().slice(0,10);}
function compute(input){input=input||{};var s=dparse(input.start),ref=dparse(input.ref)||new Date();
 if(!s)return err('invalid');
 var days=Math.floor((ref-s)/86400000);
 var next100=(Math.floor(days/100)+1)*100;
 var dNext100=new Date(s.getTime()+next100*86400000);
 var years=Math.max(0,ref.getUTCFullYear()-s.getUTCFullYear());
 var anniv=new Date(Date.UTC(s.getUTCFullYear()+years,s.getUTCMonth(),s.getUTCDate()));
 if(anniv<ref){years++;anniv=new Date(Date.UTC(s.getUTCFullYear()+years,s.getUTCMonth(),s.getUTCDate()));}
 var lines=[];
 L(lines,'已在一起：'+days+' 天 = '+(days*24)+' 小时 = '+(days*86400)+' 秒','Together: '+days+' days = '+(days*24)+' hours = '+(days*86400)+' seconds');
 L(lines,'下一个整百天：'+next100+' 天（'+fmt(dNext100)+'），还有 '+Math.round((dNext100-ref)/86400000)+' 天','Next 100-day milestone: day '+next100+' ('+fmt(dNext100)+'), in '+Math.round((dNext100-ref)/86400000)+' days');
 L(lines,'下个周年：'+years+' 周年（'+fmt(anniv)+'），还有 '+Math.round((anniv-ref)/86400000)+' 天','Next anniversary: '+years+' year(s) ('+fmt(anniv)+'), in '+Math.round((anniv-ref)/86400000)+' days');
 return {ok:true,days:days,seconds:days*86400,next100:next100,next100Date:fmt(dNext100),anniversary:fmt(anniv),lines:lines};}

var api={compute:compute,esc:esc};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
