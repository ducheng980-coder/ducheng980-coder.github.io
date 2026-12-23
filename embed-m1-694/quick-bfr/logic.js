function run(input,lang){const en=lang==='en';const s=String(input||'');const n=(s.match(/[\d.]+/g)||[]).map(Number);
 const h=n[0]||170,w=n[1]||65,age=n[2]||30,waist=n[3],neck=n[4];const female=/女|female/i.test(s);
 const bmi=w/Math.pow(h/100,2);let bf=1.2*bmi+0.23*age-(female?5.4:16.2);let method=en?'Deurenberg formula':'Deurenberg公式';
 if(waist&&neck&&waist>neck){const hip=n[5]||waist;let v=female?495/(1.29579-0.35004*Math.log10(waist+hip-neck)+0.22100*Math.log10(h))-450:495/(1.0324-0.19077*Math.log10(waist-neck)+0.15456*Math.log10(h))-450;if(isFinite(v)&&v>2&&v<70){bf=v;method=en?'US Navy circumference formula':'美国海军围度公式'}}
 const cat=bf<(female?21:14)?(en?'lean':'偏瘦'):bf<(female?33:25)?(en?'healthy range':'健康范围'):(en?'high':'偏高');
 if(en)return 'BMI '+bmi.toFixed(1)+', body fat about '+bf.toFixed(1)+'% ('+cat+') by '+method+'. Estimate only, not a medical measurement.';
 return 'BMI '+bmi.toFixed(1)+'，体脂率约 '+bf.toFixed(1)+'%（'+cat+'），采用'+method+'。仅为估算，不能代替专业测量。';}
const L={run};if(typeof module!=='undefined')module.exports=L;
