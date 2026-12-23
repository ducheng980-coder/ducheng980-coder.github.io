(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}
function r2(n){return Math.round(n*100)/100;}
function r4(n){return Math.round(n*10000)/10000;}
function err(m){return {ok:false,error:m,lines:[{zh:'输入无效，请检查后重试。',en:'Invalid input, please check and retry.'}]};}
function L(lines,zh,en){lines.push({zh:String(zh),en:String(en)});}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

function compute(input){input=input||{};var age=num(input.age),base=num(input.base);
 if(!(age>=0&&age<120&&base>age&&base<130))return err('invalid');
 var adj=(num(input.smoke)||0)+(num(input.exercise)||0)+(num(input.sleep)||0)+(num(input.diet)||0);
 var estimate=base+adj, remaining=Math.max(0,estimate-age);
 var lines=[];
 L(lines,'习惯调整合计：'+(adj>=0?'+':'')+adj+' 年','Habit adjustment total: '+(adj>=0?'+':'')+adj+' years');
 L(lines,'粗略估算预期寿命约 '+estimate+' 岁，剩余约 '+remaining+' 年（约 '+Math.round(remaining*365)+' 天）',
   'Rough estimated life expectancy about '+estimate+' years, about '+remaining+' years remaining ('+Math.round(remaining*365)+' days)');
 L(lines,'这只是统计粗算，个体差异极大，请勿当作预测。','This is a crude statistical estimate with huge individual variation; not a prediction.');
 return {ok:true,adjustment:adj,estimate:estimate,remaining:remaining,lines:lines};}

var api={compute:compute,esc:esc};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
