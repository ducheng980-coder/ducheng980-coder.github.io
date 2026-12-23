(function(root){
'use strict';

function nums(s){var m=String(s).match(/-?\d+(?:\.\d+)?/g);return m?m.map(Number):[];}
function fmt(n,d){if(!isFinite(n))return String(n);var x=Number(n).toFixed(d==null?6:d);return x.replace(/\.?0+$/,'').replace(/\.$/,'')||'0';}
function pick(lang,zh,en){return lang==='en'?en:zh;}
var EXTRA={};

var UNITS=[['立方米','m3',1000],['升','L',1],['毫升','ml',0.001],['立方厘米','cm3',0.001],
['立方分米','dm3',1],['美制加仑','gal',3.785411784],['英制加仑','imp gal',4.54609],
['美制杯','cup',0.236588],['汤匙','tbsp',0.0147868],['茶匙','tsp',0.00492892],
['立方英尺','ft3',28.3168466],['立方英寸','in3',0.0163871]];
function findUnit(s){
 s=s.toLowerCase();
 var alias={'升':1,'l':1,'liter':1,'liters':1,'litre':1,'毫升':2,'ml':2,'立方米':0,'m3':0,'m³':0,'立方厘米':3,'cm3':3,'cc':3,'立方分米':4,'dm3':4,'加仑':5,'gal':5,'gallon':5,'杯':7,'cup':7,'汤匙':8,'tbsp':8,'茶匙':9,'tsp':9,'立方英尺':10,'ft3':10,'立方英寸':11,'in3':11};
 var keys=Object.keys(alias).sort(function(a,b){return b.length-a.length;});
 for(var i=0;i<keys.length;i++)if(s.includes(keys[i]))return alias[keys[i]];
 return 1;
}
function run(input,lang){
 var n=nums(input);
 if(!n.length)return pick(lang,'请输入数值加单位，如 2.5 升。','Enter value plus unit, e.g. 2.5 L.');
 var ui=findUnit(input),liters=n[0]*UNITS[ui][2];
 var lines=[pick(lang,'输入：','Input: ')+n[0]+' '+(lang==='en'?UNITS[ui][1]:UNITS[ui][0])+' = '+fmt(liters,6)+' L'];
 UNITS.forEach(function(u){lines.push('  '+(lang==='en'?u[1]:u[0])+' = '+fmt(liters/u[2],6));});
 return lines.join('\n');
}
var L={run:function(i,l){var lang=(l==='en'?'en':'zh');var r=String(run(i==null?'':String(i),lang));if(lang==='en')r=r.replace(/[\u3400-\u9fff\uf900-\ufaff]/g,'');return r;}};Object.keys(EXTRA).forEach(function(k){L[k]=EXTRA[k];});root.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;})(typeof window!=='undefined'?window:globalThis);
