(function(root){'use strict';

var DIMS=[['sleep','睡眠','Sleep',0.25],['feeding','喂养','Feeding',0.2],['crying','哭闹安抚','Crying/soothing',0.25],['activity','精力活动','Activity',0.15],['adaptability','适应变化','Adaptability',0.15]];
var TIPS={sleep:'固定睡前流程、记录睡眠窗口',feeding:'记录喂养量与间隔，异常咨询儿保医生',crying:'排查饥饿/尿布/温度，持续哭闹请就医评估',activity:'安排安全活动区与户外时间',adaptability:'变化提前预告、保持熟悉安抚物'};
function compute(input){input=input||{};var total=0,detail=[],missing=[];
 DIMS.forEach(function(d){var v=Number(input[d[0]]);if(!isFinite(v)||v<1||v>5){missing.push(d[0]);return;}var score=(v-1)/4*100;total+=score*d[3];detail.push({key:d[0],labelZh:d[1],labelEn:d[2],value:v,score:Math.round(score),tip:TIPS[d[0]]});});
 if(missing.length)return{error:'请完成5个维度（每项1=很好带，5=很难带）/ Complete all 5 dimensions (1=easy,5=hard)',missing:missing};
 total=Math.round(total);var level=total<25?'easy':total<50?'moderate':total<75?'hard':'very-hard';
 detail.sort(function(a,b){return b.score-a.score});
 return{total:total,level:level,hardest:detail[0].key,detail:detail,note:'家庭感受自评，非医学评估 / Family self-rating, not medical assessment'};}

var api={compute:compute};if(typeof module!=='undefined'&&module.exports)module.exports=api;root.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
