(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}
function r2(n){return Math.round(n*100)/100;}
function r4(n){return Math.round(n*10000)/10000;}
function err(m){return {ok:false,error:m,lines:[{zh:'输入无效，请检查后重试。',en:'Invalid input, please check and retry.'}]};}
function L(lines,zh,en){lines.push({zh:String(zh),en:String(en)});}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

var TO_KGM3={kgm3:1,gcm3:1000,kgl:1000,gl:1,lbft3:16.0184634};
function compute(input){input=input||{};var v=num(input.value);
 if(!(v>=0)||!TO_KGM3[input.from])return err('invalid');
 var kgm3=v*TO_KGM3[input.from];
 var out={kgm3:kgm3,gcm3:kgm3/1000,kgl:kgm3/1000,gl:kgm3,lbft3:kgm3/16.0184634};
 var lines=[];
 L(lines,'kg/m³：'+r4(out.kgm3),'kg/m³: '+r4(out.kgm3));
 L(lines,'g/cm³：'+r4(out.gcm3)+'，kg/L：'+r4(out.kgl)+'，g/L：'+r4(out.gl),
   'g/cm³: '+r4(out.gcm3)+', kg/L: '+r4(out.kgl)+', g/L: '+r4(out.gl));
 L(lines,'lb/ft³：'+r4(out.lbft3),'lb/ft³: '+r4(out.lbft3));
 return {ok:true,kgm3:r4(out.kgm3),gcm3:r4(out.gcm3),lbft3:r4(out.lbft3),lines:lines};}

var api={compute:compute,esc:esc};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
