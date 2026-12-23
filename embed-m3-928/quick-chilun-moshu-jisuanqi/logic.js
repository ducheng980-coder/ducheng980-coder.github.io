(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}
function r2(n){return Math.round(n*100)/100;}
function r4(n){return Math.round(n*10000)/10000;}
function err(m){return {ok:false,error:m,lines:[{zh:'输入无效，请检查后重试。',en:'Invalid input, please check and retry.'}]};}
function L(lines,zh,en){lines.push({zh:String(zh),en:String(en)});}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

function compute(input){input=input||{};var m=num(input.module),z1=num(input.z1),z2=num(input.z2);
 if(!(m>0&&z1>=3&&z2>=3))return err('invalid');
 function gear(z){return {pitch:m*z,tip:m*(z+2),root:m*(z-2.5)};}
 var g1=gear(z1),g2=gear(z2),center=m*(z1+z2)/2,ratio=z2/z1;
 var lines=[];
 L(lines,'小齿轮：分度圆 '+r2(g1.pitch)+' mm，齿顶圆 '+r2(g1.tip)+' mm，齿根圆 '+r2(g1.root)+' mm',
   'Pinion: pitch '+r2(g1.pitch)+' mm, tip '+r2(g1.tip)+' mm, root '+r2(g1.root)+' mm');
 L(lines,'大齿轮：分度圆 '+r2(g2.pitch)+' mm，齿顶圆 '+r2(g2.tip)+' mm，齿根圆 '+r2(g2.root)+' mm',
   'Gear: pitch '+r2(g2.pitch)+' mm, tip '+r2(g2.tip)+' mm, root '+r2(g2.root)+' mm');
 L(lines,'中心距 '+r2(center)+' mm，传动比 '+r2(ratio)+'，齿距 '+r2(Math.PI*m)+' mm',
   'Centre distance '+r2(center)+' mm, ratio '+r2(ratio)+', circular pitch '+r2(Math.PI*m)+' mm');
 return {ok:true,pitch1:r2(g1.pitch),pitch2:r2(g2.pitch),center:r2(center),ratio:r2(ratio),lines:lines};}

var api={compute:compute,esc:esc};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
