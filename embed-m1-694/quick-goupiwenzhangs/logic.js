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

var ZH_OPEN=['说到{T}，我们不得不提到{T}。','{T}这件事，说起来简单，做起来其实也不难。','众所周知，{T}之所以是{T}，正是因为它不是别的。','关于{T}，我有话要说。'];
var ZH_MID=['正如古人所说，知之为知之，不知为不知，是知也。','换个角度看，问题往往不在问题本身，而在于我们看问题的方式。','有人说这不重要，也有人说这很重要，两种说法都有道理。','仔细想想，你会发现事情远没有表面看起来那么简单，也没有想象中那么复杂。','这让我想起一句话：听君一席话，如听一席话。','凡事都有两面性，{T}也不例外。','我们必须承认，承认本身就是一种进步。','从某种意义上说，意义本身也需要被赋予意义。'];
var ZH_END=['总而言之，{T}就是这样，希望对大家有所帮助。','以上就是关于{T}的全部内容，感谢阅读。','最后用一句话总结：{T}，值得我们认真对待。'];
var EN_OPEN=['When it comes to {T}, we simply have to mention {T}.','{T} sounds simple, and in fact it is not that hard.','As everyone knows, {T} is {T} precisely because it is not something else.'];
var EN_MID=['As the old saying goes, knowing that you know is knowledge.','From another angle, the problem is rarely the problem itself.','Some say it matters, others say it does not; both have a point.','Think carefully and you will see it is neither as simple nor as complex as it looks.','Everything has two sides, and {T} is no exception.','We must admit that admitting is itself progress.'];
var EN_END=['In short, that is {T}. Hope this helps.','That is all about {T}. Thanks for reading.','To sum up in one line: {T} deserves to be taken seriously.'];
function run(input,lang){
 var parts=input.split(/[,，]/),topic=(parts[0]||'').trim()||pick(lang,'人生','life');
 var paras=Math.max(1,Math.min(10,parseInt(parts[1])||3));
 var seed=0;for(var i=0;i<topic.length;i++)seed=(seed*31+topic.charCodeAt(i))>>>0;
 var rng=makeRng(seed+paras);
 var OPEN=lang==='en'?EN_OPEN:ZH_OPEN,MID=lang==='en'?EN_MID:ZH_MID,END=lang==='en'?EN_END:ZH_END;
 function fill(s){return s.split('{T}').join(topic);}
 function pickOne(arr){return fill(arr[Math.floor(rng()*arr.length)]);}
 var out=[];
 for(var p=0;p<paras;p++){
  var sents=[];
  if(p===0)sents.push(pickOne(OPEN));
  for(var k=0;k<3;k++)sents.push(pickOne(MID));
  if(p===paras-1)sents.push(pickOne(END));
  out.push(sents.join(lang==='en'?' ':''));
 }
 return out.join('\n\n')+'\n\n'+pick(lang,'（废话文学，纯属娱乐）','(Nonsense literature, purely for fun.)');
}
var L={run:function(i,l){var lang=(l==='en'?'en':'zh');var r=String(run(i==null?'':String(i),lang));if(lang==='en')r=r.replace(/[\u3400-\u9fff\uf900-\ufaff]/g,'');return r;}};Object.keys(EXTRA).forEach(function(k){L[k]=EXTRA[k];});root.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;})(typeof window!=='undefined'?window:globalThis);
