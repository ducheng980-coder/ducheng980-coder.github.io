(function(root){
'use strict';

function nums(s){var m=String(s).match(/-?\d+(?:\.\d+)?/g);return m?m.map(Number):[];}
function fmt(n,d){if(!isFinite(n))return String(n);var x=Number(n).toFixed(d==null?6:d);return x.replace(/\.?0+$/,'').replace(/\.$/,'')||'0';}
function pick(lang,zh,en){return lang==='en'?en:zh;}
var EXTRA={};

function toDMS(v,isLat,lang){
 var hemi=isLat?(v>=0?'N':'S'):(v>=0?'E':'W');
 var a=Math.abs(v),d=Math.floor(a),mFull=(a-d)*60,m=Math.floor(mFull),s=(mFull-m)*60;
 if(s>=59.995){s=0;m++;}if(m>=60){m=0;d++;}
 return d+'°'+String(m).padStart(2,'0')+'′'+s.toFixed(2).padStart(5,'0')+'″'+hemi;
}
function parseDMS(s){
 var m=s.match(/(\d+(?:\.\d+)?)\s*°\s*(\d+(?:\.\d+)?)?\s*[′']?\s*(\d+(?:\.\d+)?)?\s*[″"]?\s*([NSEW])?/i);
 if(!m)return null;
 var v=parseFloat(m[1])+(parseFloat(m[2])||0)/60+(parseFloat(m[3])||0)/3600;
 if(m[4]&&/[SW]/i.test(m[4]))v=-v;
 return v;
}
function run(input,lang){
 if(input.includes('°')){
  var parts=input.split(/[,，;]/).map(function(s){return s.trim();}).filter(Boolean);
  var vals=parts.map(parseDMS);
  if(vals.some(function(v){return v===null;}))return pick(lang,'度分秒格式没认出来，如 39°54′15″N,116°24′27″E。','DMS format not recognised, e.g. 39°54′15″N,116°24′27″E.');
  return pick(lang,'十进制：','Decimal: ')+vals.map(function(v){return v.toFixed(6);}).join(', ');
 }
 var n=nums(input);
 if(n.length<2)return pick(lang,'请输入纬度,经度十进制，如 39.9042,116.4074；或度分秒格式。','Enter lat,lon decimal, e.g. 39.9042,116.4074; or DMS.');
 return pick(lang,'纬度：','Latitude: ')+toDMS(n[0],true,lang)+'\n'+
  pick(lang,'经度：','Longitude: ')+toDMS(n[1],false,lang)+'\n'+
  pick(lang,'十进制：','Decimal: ')+n[0]+', '+n[1];
}
var L={run:function(i,l){var lang=(l==='en'?'en':'zh');var r=String(run(i==null?'':String(i),lang));if(lang==='en')r=r.replace(/[\u3400-\u9fff\uf900-\ufaff]/g,'');return r;}};Object.keys(EXTRA).forEach(function(k){L[k]=EXTRA[k];});root.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;})(typeof window!=='undefined'?window:globalThis);
