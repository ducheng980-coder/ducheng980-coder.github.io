(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}function r2(n){return Math.round(n*100)/100;}function err(m){return{ok:false,error:m};}

function compute(i){i=i||{};var len=num(i.length),at=num(i.atten),cn=num(i.connectors),cl=num(i.connLoss),sn=num(i.splices),sl=num(i.spliceLoss),tx=num(i.tx),sen=num(i.sensitivity);
 if(!(len>=0&&at>=0&&cn>=0&&cl>=0&&sn>=0&&sl>=0&&isFinite(tx)&&isFinite(sen)))return err('invalid');
 var loss=len*at+cn*cl+sn*sl,rx=tx-loss,margin=rx-sen;
 return{ok:true,totalLoss:r2(loss),receivedDbm:r2(rx),marginDb:r2(margin),display:[
 ['总损耗','Total loss',r2(loss)+' dB',r2(loss)+' dB'],
 ['接收功率','Received power',r2(rx)+' dBm',r2(rx)+' dBm'],
 ['功率余量','Power margin',r2(margin)+' dB'+(margin>=3?'（较充足）':margin>=0?'（偏紧）':'（不足）'),r2(margin)+' dB'+(margin>=3?' (comfortable)':margin>=0?' (tight)':' (insufficient)')]]};}

var api={compute:compute};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
