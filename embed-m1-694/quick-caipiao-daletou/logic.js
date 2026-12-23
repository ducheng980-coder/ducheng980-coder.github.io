(function(root){
'use strict';

function nums(s){var m=String(s).match(/-?\d+(?:\.\d+)?/g);return m?m.map(Number):[];}
function fmt(n,d){if(!isFinite(n))return String(n);var x=Number(n).toFixed(d==null?6:d);return x.replace(/\.?0+$/,'').replace(/\.$/,'')||'0';}
function pick(lang,zh,en){return lang==='en'?en:zh;}
var EXTRA={};

function makeRng(seed){
 if(seed==null)return Math.random;
 var s=(seed>>>0)||1;
 return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296;};
}
function draw(rng,count,max){
 var pool=[];for(var i=1;i<=max;i++)pool.push(i);
 for(var j=pool.length-1;j>0;j--){var k=Math.floor(rng()*(j+1));var t=pool[j];pool[j]=pool[k];pool[k]=t;}
 return pool.slice(0,count).sort(function(a,b){return a-b;});
}
function pad2(n){return String(n).padStart(2,'0');}

function run(input,lang){
 var n=nums(input),count=Math.max(1,Math.min(20,n.length?n[0]|0:1)),seed=n.length>1?n[1]:null;
 var rng=makeRng(seed),lines=[];
 for(var i=0;i<count;i++){
  var front=draw(rng,5,35).map(pad2).join(' '),back=draw(rng,2,12).map(pad2).join(' ');
  lines.push(pick(lang,'第','Ticket ')+(i+1)+pick(lang,' 注：前区 ',' : front ')+front+pick(lang,'  后区 ','  back ')+back);
 }
 lines.push(pick(lang,'仅供娱乐：机选与自选的中奖概率完全相同，请理性购彩。','Entertainment only: quick picks have the same odds as chosen numbers. Play responsibly.'));
 return lines.join('\n');
}
var L={run:function(i,l){var lang=(l==='en'?'en':'zh');var r=String(run(i==null?'':String(i),lang));if(lang==='en')r=r.replace(/[\u3400-\u9fff\uf900-\ufaff]/g,'');return r;}};Object.keys(EXTRA).forEach(function(k){L[k]=EXTRA[k];});root.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;})(typeof window!=='undefined'?window:globalThis);
