(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}function r2(n){return Math.round(n*100)/100;}function err(m){return{ok:false,error:m};}

function compute(i){i=i||{};var f=num(i.freq),d=num(i.distance);
 if(!(f>0&&d>0))return err('invalid');
 var loss=32.44+20*Math.log10(d)+20*Math.log10(f),lambda=299.792458/f;
 return{ok:true,lossDb:r2(loss),wavelengthM:r2(lambda),display:[
 ['自由空间路径损耗','Free space path loss',r2(loss)+' dB',r2(loss)+' dB'],
 ['波长','Wavelength',r2(lambda)+' m',r2(lambda)+' m']]};}

var api={compute:compute};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
