(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;} function r2(n){return Math.round(n*100)/100;} function err(m){return {ok:false,error:m};}

function compute(input){input=input||{};var w=num(input.weight),h=num(input.height),age=num(input.age);
 if(!(w>0&&h>0&&age>0))return err('empty_or_invalid');
 var sex=input.sex==='female'?'female':'male';
 var act=input.activity!=null?num(input.activity):1.55; if(!(act>=1&&act<=2.5))return err('invalid_activity');
 var goal=['cut','maintain','bulk'].indexOf(input.goal)>=0?input.goal:'cut';
 var bmr=10*w+6.25*h-5*age+(sex==='male'?5:-161);
 var tdee=bmr*act, adj=goal==='cut'?-500:goal==='bulk'?300:0;
 var kcal=Math.max(1200,Math.round(tdee+adj));
 var ppk=input.proteinPerKg!=null?num(input.proteinPerKg):(goal==='cut'?2.0:goal==='bulk'?1.8:1.6);
 if(!(ppk>0&&ppk<=4))return err('invalid_protein');
 var protein=Math.round(w*ppk), fatKcal=kcal*0.25, fat=Math.round(fatKcal/9);
 var carbKcal=kcal-protein*4-fat*9; if(carbKcal<0)return err('protein_fat_exceed_calories');
 var carbs=Math.round(carbKcal/4);
 return {ok:true,bmr:Math.round(bmr),tdee:Math.round(tdee),targetKcal:kcal,goal:goal,proteinG:protein,fatG:fat,carbsG:carbs,
  proteinPct:r2(protein*4/kcal*100),fatPct:r2(fat*9/kcal*100),carbsPct:r2(carbs*4/kcal*100)};}

var api={compute:compute}; if(typeof module!=='undefined'&&module.exports)module.exports=api; g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
