(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}
function r2(n){return Math.round(n*100)/100;}
function r4(n){return Math.round(n*10000)/10000;}
function err(m){return {ok:false,error:m,lines:[{zh:'输入无效，请检查后重试。',en:'Invalid input, please check and retry.'}]};}
function L(lines,zh,en){lines.push({zh:String(zh),en:String(en)});}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

function compute(input){input=input||{};var c=num(input.count),min=num(input.minutes);
 var sess=String(input.sessions||'').split(/[,，\s]+/).filter(Boolean).map(Number).filter(function(x){return isFinite(x)&&x>=0;});
 if(sess.length){c=sess.reduce(function(s,x){return s+x;},0);}
 if(!(c>=0&&min>0&&min<=1440))return err('invalid');
 var per2h=c/min*120, lines=[];
 L(lines,'记录：'+c+' 次 / '+min+' 分钟'+(sess.length?'（'+sess.length+' 次记录合计）':''),'Recorded: '+c+' movements in '+min+' minutes'+(sess.length?' ('+sess.length+' sessions)':''));
 L(lines,'换算约 '+r2(per2h)+' 次/2小时','Scaled rate: about '+r2(per2h)+' per 2 hours');
 L(lines,per2h>=10?'达到常用参考（2小时10次），仍请按产检要求记录。':'未达到常用参考（2小时10次），建议延长计数并咨询医生；明显减少请及时就医。',
   per2h>=10?'Meets the common reference (10 in 2 hours); keep recording as advised.':'Below the common reference (10 in 2 hours); count longer and consult your doctor; seek care if movements clearly decrease.');
 return {ok:true,count:c,per2h:r2(per2h),meets:per2h>=10,lines:lines};}

var api={compute:compute,esc:esc};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
