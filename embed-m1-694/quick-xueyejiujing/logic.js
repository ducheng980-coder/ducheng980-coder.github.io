function run(input,lang){const en=lang==='en';const n=String(input||'').match(/[\d.]+/g)||[];const weight=parseFloat(n[0])||70,vol=parseFloat(n[1])||500,abv=parseFloat(n[2])||5,hours=parseFloat(n[3])||0;
 const female=/女|female/i.test(String(input));const r=female?0.55:0.68;const grams=vol*abv/100*0.789;
 let bac=grams/(weight*1000*r)*100-0.015*hours;if(bac<0)bac=0;const mg100=bac*1000;
 const level=bac<0.02?(en?'very low':'很低'):bac<0.05?(en?'mild impairment':'轻度影响'):bac<0.08?(en?'clear impairment':'明显影响'):(en?'severe impairment':'严重影响');
 if(en)return 'Widmark estimate: alcohol '+grams.toFixed(1)+' g, BAC about '+bac.toFixed(3)+'% ('+mg100.toFixed(0)+' mg/100ml), '+level+'. For reference only, never drive after drinking; legal limits vary.';
 return 'Widmark公式估算：摄入酒精约 '+grams.toFixed(1)+' 克，血液酒精浓度约 '+bac.toFixed(3)+'%（'+mg100.toFixed(0)+' 毫克/100毫升），'+level+'。仅供参考，饮酒后切勿驾驶，法定标准以当地法规为准。';}
const L={run};if(typeof module!=='undefined')module.exports=L;
