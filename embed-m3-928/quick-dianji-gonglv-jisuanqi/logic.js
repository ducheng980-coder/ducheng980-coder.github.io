(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}
function r2(n){return Math.round(n*100)/100;}
function r4(n){return Math.round(n*10000)/10000;}
function err(m){return {ok:false,error:m,lines:[{zh:'输入无效，请检查后重试。',en:'Invalid input, please check and retry.'}]};}
function L(lines,zh,en){lines.push({zh:String(zh),en:String(en)});}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

function compute(input){input=input||{};var kw=num(input.kw),v=num(input.volt),pf=num(input.pf),eff=num(input.eff);
 var poles=num(input.poles),freq=num(input.freq),rpm=num(input.rpm);
 if(!(kw>0&&v>0&&pf>0&&pf<=1&&eff>0&&eff<=1&&poles>=2&&freq>0&&rpm>0))return err('invalid');
 var current=kw*1000/(Math.sqrt(3)*v*pf*eff);
 var sync=120*freq/poles, slip=(sync-rpm)/sync*100;
 var torque=9550*kw/rpm;
 var lines=[];
 L(lines,'额定电流约 '+r2(current)+' A','Rated current about '+r2(current)+' A');
 L(lines,'同步转速 '+r2(sync)+' r/min，转差率 '+r2(slip)+'%','Synchronous speed '+r2(sync)+' rpm, slip '+r2(slip)+'%');
 L(lines,'额定扭矩约 '+r2(torque)+' N·m','Rated torque about '+r2(torque)+' N·m');
 return {ok:true,current:r2(current),sync:r2(sync),slip:r2(slip),torque:r2(torque),lines:lines};}

var api={compute:compute,esc:esc};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
