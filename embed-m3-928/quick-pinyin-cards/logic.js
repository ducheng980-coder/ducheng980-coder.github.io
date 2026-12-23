(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}
function r2(n){return Math.round(n*100)/100;}
function r4(n){return Math.round(n*10000)/10000;}
function err(m){return {ok:false,error:m,lines:[{zh:'输入无效，请检查后重试。',en:'Invalid input, please check and retry.'}]};}
function L(lines,zh,en){lines.push({zh:String(zh),en:String(en)});}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

var CARDS={
 shengmu:['b 玻','p 坡','m 摸','f 佛','d 得','t 特','n 讷','l 勒','g 哥','k 科','h 喝','j 鸡','q 欺','x 希','zh 知','ch 吃','sh 诗','r 日','z 资','c 雌','s 思','y 衣','w 乌'],
 yunmu:['a 啊','o 喔','e 鹅','i 衣','u 乌','ü 鱼','ai 哀','ei 诶','ui 威','ao 熬','ou 欧','iu 优','ie 椰','üe 约','er 耳','an 安','en 恩','in 因','un 温','ün 晕','ang 昂','eng 亨','ing 英','ong 轰'],
 zhengti:['zhi 知','chi 吃','shi 诗','ri 日','zi 资','ci 雌','si 思','yi 衣','wu 乌','yu 鱼','ye 椰','yue 约','yuan 冤','yin 因','yun 晕','ying 英']};
function compute(input){input=input||{};var cat=CARDS[input.cat]?input.cat:'shengmu';
 var q=String(input.q||'').trim().toLowerCase();
 var list=CARDS[cat].filter(function(c){return !q||c.toLowerCase().indexOf(q)===0||c.indexOf(q)>=0;});
 var lines=[];
 L(lines,'共 '+list.length+' 张卡片',''+list.length+' card(s)');
 list.forEach(function(c){L(lines,c,c);});
 if(!list.length)L(lines,'没有匹配的卡片，换个搜索词试试。','No matching card; try another search.');
 return {ok:true,count:list.length,cards:list,lines:lines};}

var api={compute:compute,esc:esc};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
