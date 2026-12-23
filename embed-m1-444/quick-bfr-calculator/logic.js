(function(g){const L={};L.bfr=(sex,age,hCm,wKg)=>{let bmi=wKg/Math.pow(hCm/100,2);let bfr=1.2*bmi+0.23*age-(sex==='m'?16.2:5.4);bfr=Math.max(3,Math.min(60,bfr));let fat=wKg*bfr/100;
let note=sex==='m'?(bfr<14?'偏低':bfr<=20?'健康范围':bfr<=25?'偏高':'过高'):(bfr<21?'偏低':bfr<=28?'健康范围':bfr<=33?'偏高':'过高');
return{bmi:Math.round(bmi*10)/10,bfr:Math.round(bfr*10)/10,fatKg:Math.round(fat*10)/10,leanKg:Math.round((wKg-fat)*10)/10,note:'参考：'+note+'（Deurenberg 公式估算，非医疗诊断）'}};
g.L=L;if(typeof module!=='undefined')module.exports=L;})(typeof window!=='undefined'?window:globalThis);