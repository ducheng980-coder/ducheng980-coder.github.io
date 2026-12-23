(function(root){'use strict';

// 示例费用区间（各地差异大，非报价）
var OPTS=[{id:'yuesao',zh:'住家月嫂',en:'Live-in yuesao',cost:[8000,20000],scores:{cost:3,care:5,rest:4,privacy:2}},{id:'center',zh:'月子中心',en:'Postpartum center',cost:[20000,60000],scores:{cost:1,care:5,rest:5,privacy:4}},{id:'family',zh:'家人帮忙',en:'Family help',cost:[0,3000],scores:{cost:5,care:3,rest:3,privacy:3}},{id:'self',zh:'自己+伴侣',en:'Self + partner',cost:[0,2000],scores:{cost:5,care:2,rest:1,privacy:5}}];
function compute(input){input=input||{};var budget=Number(input.budget),days=Number(input.days)||26;
 var w={cost:Number(input.wCost)||3,care:Number(input.wCare)||3,rest:Number(input.wRest)||3,privacy:Number(input.wPrivacy)||3};
 var wsum=w.cost+w.care+w.rest+w.privacy;if(wsum<=0)return{error:'权重不能全为0 / Weights cannot all be zero'};
 var rows=OPTS.map(function(o){var s=0;['cost','care','rest','privacy'].forEach(function(k){s+=o.scores[k]*w[k]});s=s/wsum;
  var mid=(o.cost[0]+o.cost[1])/2*days/26;
  return{id:o.id,nameZh:o.zh,nameEn:o.en,exampleCostRange:[Math.round(o.cost[0]*days/26),Math.round(o.cost[1]*days/26)],exampleMidCost:Math.round(mid),withinBudget:isFinite(budget)&&budget>0?mid<=budget:null,score:+s.toFixed(2),scores:o.scores};});
 rows.sort(function(a,b){return b.score-a.score});
 return{days:days,budget:isFinite(budget)?budget:null,ranking:rows,note:'费用为示例估算、各地差异大，请以本地实际报价为准；健康护理需求请遵医嘱'};}

var api={compute:compute};if(typeof module!=='undefined'&&module.exports)module.exports=api;root.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
