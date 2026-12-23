(function(root){'use strict';

// 示例参考中位数（非WHO/卫健委权威数据，仅演示算法，请遵医嘱）
var REF={boy:[[0,49.9,3.3],[3,61.4,6.4],[6,67.6,7.9],[9,72,8.9],[12,75.7,9.6],[18,82.3,10.9],[24,87.8,12.2],[36,96.1,14.3]],girl:[[0,49.1,3.2],[3,59.8,5.8],[6,65.7,7.3],[9,70.1,8.2],[12,74,8.9],[18,80.7,10.2],[24,86.4,11.5],[36,95.1,13.9]]};
function interp(rows,m,idx){if(m<=rows[0][0])return rows[0][idx];for(var i=1;i<rows.length;i++){if(m<=rows[i][0]){var a=rows[i-1],b=rows[i];return a[idx]+(b[idx]-a[idx])*(m-a[0])/(b[0]-a[0]);}}return rows[rows.length-1][idx];}
function band(dev){if(dev<-10)return 'below-example';if(dev>10)return 'above-example';return 'near-example';}
function compute(input){input=input||{};var m=Number(input.ageMonths),h=Number(input.heightCm),w=Number(input.weightKg),sex=input.sex==='girl'?'girl':'boy';
 if(!isFinite(m)||!isFinite(h)||!isFinite(w)||h<=0||w<=0)return{error:'请输入月龄、身高(cm)、体重(kg) / Enter age, height and weight'};
 if(m<0||m>36)return{error:'本示例仅支持0-36月 / Example supports 0-36 months only'};
 var mh=interp(REF[sex],m,1),mw=interp(REF[sex],m,2);
 var hd=(h-mh)/mh*100,wd=(w-mw)/mw*100,bmi=w/Math.pow(h/100,2);
 return{sex:sex,ageMonths:m,heightCm:h,weightKg:w,exampleMedianHeight:+mh.toFixed(1),exampleMedianWeight:+mw.toFixed(2),heightDeviationPct:+hd.toFixed(1),weightDeviationPct:+wd.toFixed(1),heightBand:band(hd),weightBand:band(wd),bmi:+bmi.toFixed(1),note:'示例参考，非权威标准，非诊断，请遵医嘱 / Example only, not authoritative or diagnostic; follow your doctor'};}

var api={compute:compute};if(typeof module!=='undefined'&&module.exports)module.exports=api;root.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
