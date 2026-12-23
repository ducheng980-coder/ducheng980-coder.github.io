(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}function r2(n){return Math.round(n*100)/100;}function err(m){return{ok:false,error:m};}

function compute(i){i=i||{};var v=num(i.value);if(!isFinite(v))return err('invalid');
 var watts,dbm;
 if(i.mode==='dbm2w'){dbm=v;watts=Math.pow(10,(v-30)/10);}
 else if(i.mode==='w2dbm'){if(v<=0)return err('invalid');watts=v;dbm=10*Math.log10(v)+30;}
 else if(i.mode==='mw2dbm'){if(v<=0)return err('invalid');watts=v/1000;dbm=10*Math.log10(v);}
 else return err('invalid_mode');
 var vrms=Math.sqrt(watts*50);
 return{ok:true,dbm:r2(dbm),watts:watts,milliwatts:r2(watts*1000),vrms50:r2(vrms),display:[
 ['功率 dBm','Power (dBm)',r2(dbm)+' dBm',r2(dbm)+' dBm'],
 ['功率 W','Power (W)',watts+' W',watts+' W'],
 ['功率 mW','Power (mW)',r2(watts*1000)+' mW',r2(watts*1000)+' mW'],
 ['50欧姆有效值电压','RMS voltage into 50 ohm',r2(vrms)+' V',r2(vrms)+' V']]};}

var api={compute:compute};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
