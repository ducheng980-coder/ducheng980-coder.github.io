(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}
function r2(n){return Math.round(n*100)/100;}
function r4(n){return Math.round(n*10000)/10000;}
function err(m){return {ok:false,error:m,lines:[{zh:'输入无效，请检查后重试。',en:'Invalid input, please check and retry.'}]};}
function L(lines,zh,en){lines.push({zh:String(zh),en:String(en)});}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

var TO_DEG={deg:1,rad:180/Math.PI,grad:0.9,arcmin:1/60,arcsec:1/3600,turn:360};
function compute(input){input=input||{};var v=num(input.value);
 if(!isFinite(v)||!TO_DEG[input.from])return err('invalid');
 var deg=v*TO_DEG[input.from];
 var out={deg:deg,rad:deg*Math.PI/180,grad:deg/0.9,arcmin:deg*60,arcsec:deg*3600,turn:deg/360};
 var lines=[];
 L(lines,'度：'+r4(out.deg)+' °','Degrees: '+r4(out.deg)+' °');
 L(lines,'弧度：'+r4(out.rad)+' rad','Radians: '+r4(out.rad)+' rad');
 L(lines,'百分度：'+r4(out.grad)+' gon，角分：'+r4(out.arcmin)+' ′，角秒：'+r4(out.arcsec)+' ″，圈：'+r4(out.turn),
   'Gradians: '+r4(out.grad)+' gon, arcminutes: '+r4(out.arcmin)+', arcseconds: '+r4(out.arcsec)+', turns: '+r4(out.turn));
 return {ok:true,deg:r4(out.deg),rad:r4(out.rad),grad:r4(out.grad),turn:r4(out.turn),lines:lines};}

var api={compute:compute,esc:esc};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
