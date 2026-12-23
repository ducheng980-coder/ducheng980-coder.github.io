(function(root){
'use strict';

function nums(s){var m=String(s).match(/-?\d+(?:\.\d+)?/g);return m?m.map(Number):[];}
function fmt(n,d){if(!isFinite(n))return String(n);var x=Number(n).toFixed(d==null?6:d);return x.replace(/\.?0+$/,'').replace(/\.$/,'')||'0';}
function pick(lang,zh,en){return lang==='en'?en:zh;}
var EXTRA={};

function run(input,lang){
 var rm=input.match(/(\d+)\s*-\s*(\d+)/),n=nums(input),lo,hi;
 if(rm){lo=+rm[1];hi=+rm[2];}else if(n.length===1){lo=2;hi=n[0]|0;}
 else return pick(lang,'请输入范围，如 1-100。','Enter a range, e.g. 1-100.');
 if(lo>hi){var t=lo;lo=hi;hi=t;}
 if(hi>10000000)return pick(lang,'上限请不超过 10000000。','Upper bound must not exceed 10,000,000.');
 lo=Math.max(2,lo);
 var sieve=new Uint8Array(hi+1),primes=[];
 for(var i=2;i<=hi;i++){if(!sieve[i]){if(i>=lo)primes.push(i);if(i*i<=hi)for(var j=i*i;j<=hi;j+=i)sieve[j]=1;}}
 return pick(lang,'范围 ','Range ')+lo+'-'+hi+pick(lang,' 内共 ',' has ')+primes.length+pick(lang,' 个质数：',' primes:')+'\n'+primes.join(', ');
}
var L={run:function(i,l){var lang=(l==='en'?'en':'zh');var r=String(run(i==null?'':String(i),lang));if(lang==='en')r=r.replace(/[\u3400-\u9fff\uf900-\ufaff]/g,'');return r;}};Object.keys(EXTRA).forEach(function(k){L[k]=EXTRA[k];});root.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;})(typeof window!=='undefined'?window:globalThis);
