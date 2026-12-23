(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}
function r2(n){return Math.round(n*100)/100;}
function r4(n){return Math.round(n*10000)/10000;}
function err(m){return {ok:false,error:m,lines:[{zh:'输入无效，请检查后重试。',en:'Invalid input, please check and retry.'}]};}
function L(lines,zh,en){lines.push({zh:String(zh),en:String(en)});}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

function compute(input){input=input||{};var bmi=num(input.bmi),week=num(input.week),gained=num(input.gained)||0;
 if(!(bmi>10&&bmi<60&&week>=1&&week<=42))return err('invalid');
 var cat=bmi<18.5?0:bmi<25?1:bmi<30?2:3;
 var catZh=['偏瘦','正常','超重','肥胖'][cat],catEn=['underweight','normal','overweight','obese'][cat];
 var single=[[12.5,18],[11.5,16],[7,11.5],[5,9]], twin=[null,[16.8,24.5],[14.1,22.7],[11.4,19.1]];
 var total=(String(input.twins)==='2'&&twin[cat])?twin[cat]:single[cat];
 var rate=[0.51,0.42,0.28,0.22][cat]*(String(input.twins)==='2'?1.6:1);
 var curLow,curHigh;
 if(week<=13){curLow=0.5*week/13;curHigh=2*week/13;}
 else{curLow=0.5+rate*0.8*(week-13);curHigh=2+rate*1.2*(week-13);}
 curLow=Math.min(curLow,total[0]);curHigh=Math.min(curHigh,total[1]);
 var lines=[];
 L(lines,'孕前BMI分类：'+catZh+'（BMI '+r2(bmi)+'）','Pre-pregnancy BMI category: '+catEn+' (BMI '+r2(bmi)+')');
 L(lines,'全孕期建议总增重：'+total[0]+'–'+total[1]+' kg','Recommended total gain: '+total[0]+'–'+total[1]+' kg');
 L(lines,'孕'+week+'周参考已增重：约 '+r2(curLow)+'–'+r2(curHigh)+' kg','Reference gain by week '+week+': about '+r2(curLow)+'–'+r2(curHigh)+' kg');
 if(String(input.twins)==='2'&&cat===0)L(lines,'注：双胎且孕前偏瘦暂无统一推荐范围，上为单胎参考，请遵医嘱。','Note: no standard twin range for underweight; singleton range shown, follow medical advice.');
 if(gained>0)L(lines,'你已增重 '+r2(gained)+' kg，'+(gained<curLow?'低于当前参考下限':gained>curHigh?'高于当前参考上限':'在当前参考范围内')+'（仅供参考）。','You have gained '+r2(gained)+' kg, '+(gained<curLow?'below':gained>curHigh?'above':'within')+' the current reference range (reference only).');
 return {ok:true,category:cat,totalLow:total[0],totalHigh:total[1],curLow:r2(curLow),curHigh:r2(curHigh),lines:lines};}

var api={compute:compute,esc:esc};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
