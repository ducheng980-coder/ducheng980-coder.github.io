(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}
function r2(n){return Math.round(n*100)/100;}
function r4(n){return Math.round(n*10000)/10000;}
function err(m){return {ok:false,error:m,lines:[{zh:'输入无效，请检查后重试。',en:'Invalid input, please check and retry.'}]};}
function L(lines,zh,en){lines.push({zh:String(zh),en:String(en)});}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

function compute(input){input=input||{};var bore=num(input.bore),rod=num(input.rod),p=num(input.pressure),flow=num(input.flow)||0;
 if(!(bore>0&&rod>=0&&rod<bore&&p>0))return err('invalid');
 var areaPush=Math.PI*bore*bore/4, areaPull=Math.PI*(bore*bore-rod*rod)/4;
 var push=areaPush*p/1000, pull=areaPull*p/1000;
 var lines=[];
 L(lines,'无杆腔面积 '+r2(areaPush)+' mm²，推力约 '+r2(push)+' kN（'+r2(push/9.80665)+' 吨力）',
   'Cap-end area '+r2(areaPush)+' mm², push force about '+r2(push)+' kN ('+r2(push/9.80665)+' tonne-force)');
 L(lines,'有杆腔面积 '+r2(areaPull)+' mm²，拉力约 '+r2(pull)+' kN（'+r2(pull/9.80665)+' 吨力）',
   'Rod-end area '+r2(areaPull)+' mm², pull force about '+r2(pull)+' kN ('+r2(pull/9.80665)+' tonne-force)');
 var speedPush=null,speedPull=null;
 if(flow>0){speedPush=flow*1000000/areaPush/1000;speedPull=flow*1000000/areaPull/1000;
  L(lines,'伸出速度约 '+r2(speedPush)+' m/min，回缩速度约 '+r2(speedPull)+' m/min（流量 '+flow+' L/min）',
    'Extend speed about '+r2(speedPush)+' m/min, retract about '+r2(speedPull)+' m/min (flow '+flow+' L/min)');}
 return {ok:true,pushKn:r2(push),pullKn:r2(pull),speedPush:speedPush==null?null:r2(speedPush),lines:lines};}

var api={compute:compute,esc:esc};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
