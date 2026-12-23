(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}
function r2(n){return Math.round(n*100)/100;}
function r4(n){return Math.round(n*10000)/10000;}
function err(m){return {ok:false,error:m,lines:[{zh:'输入无效，请检查后重试。',en:'Invalid input, please check and retry.'}]};}
function L(lines,zh,en){lines.push({zh:String(zh),en:String(en)});}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

function compute(input){input=input||{};var f=num(input.force),arm=num(input.arm),ang=num(input.angle);
 var kw=num(input.kw)||0,rpm=num(input.rpm)||0;
 if(!(f>=0&&arm>0&&isFinite(ang)))return err('invalid');
 var torque=f*arm*Math.sin(ang*Math.PI/180);
 var lines=[];
 L(lines,'扭矩 = '+f+' N × '+arm+' m × sin('+ang+'°) = '+r2(torque)+' N·m',
   'Torque = '+f+' N x '+arm+' m x sin('+ang+'°) = '+r2(torque)+' N·m');
 L(lines,'换算：'+r2(torque/9.80665)+' kgf·m，'+r2(torque*0.737562)+' lb·ft',
   'Conversions: '+r2(torque/9.80665)+' kgf·m, '+r2(torque*0.737562)+' lb·ft');
 var fromPower=null;
 if(kw>0&&rpm>0){fromPower=9550*kw/rpm;
  L(lines,'由功率/转速：9550×'+kw+'/'+rpm+' = '+r2(fromPower)+' N·m','From power/speed: 9550x'+kw+'/'+rpm+' = '+r2(fromPower)+' N·m');}
 return {ok:true,torque:r2(torque),fromPower:fromPower==null?null:r2(fromPower),lines:lines};}

var api={compute:compute,esc:esc};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
