(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}
function r2(n){return Math.round(n*100)/100;}
function r4(n){return Math.round(n*10000)/10000;}
function err(m){return {ok:false,error:m,lines:[{zh:'输入无效，请检查后重试。',en:'Invalid input, please check and retry.'}]};}
function L(lines,zh,en){lines.push({zh:String(zh),en:String(en)});}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

function compute(input){input=input||{};var t=num(input.t),r=num(input.radius),ang=num(input.angle),k=num(input.k);
 var l1=num(input.leg1),l2=num(input.leg2);
 if(!(t>0&&r>=0&&ang>0&&ang<=180&&k>=0&&k<=1&&l1>0&&l2>0))return err('invalid');
 var ba=Math.PI*(r+k*t)*ang/180;
 var setback=(r+t)*Math.tan(ang/2*Math.PI/180);
 var deduction=2*setback-ba;
 var flat=l1+l2-deduction;
 var lines=[];
 L(lines,'折弯余量 BA = '+r2(ba)+' mm','Bend allowance BA = '+r2(ba)+' mm');
 L(lines,'折弯扣除 BD = '+r2(deduction)+' mm','Bend deduction BD = '+r2(deduction)+' mm');
 L(lines,'展开总长约 '+r2(flat)+' mm（边长按外径量取）','Flat length about '+r2(flat)+' mm (legs measured to outside)');
 return {ok:true,bendAllowance:r2(ba),bendDeduction:r2(deduction),flatLength:r2(flat),lines:lines};}

var api={compute:compute,esc:esc};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
