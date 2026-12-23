function run(input,lang){const en=lang==='en';const n=(String(input||'').match(/[\d.]+/g)||[]).map(Number);const h=n[0]||160;
 const bust=h*0.535,waist=h*0.37,hip=h*0.565;
 let extra='';if(n.length>=4){const d=[n[1]-bust,n[2]-waist,n[3]-hip];extra=en?(' Your values differ by bust '+d[0].toFixed(1)+', waist '+d[1].toFixed(1)+', hip '+d[2].toFixed(1)+' cm.') :(' 你的实测与参考差：胸围 '+d[0].toFixed(1)+'、腰围 '+d[1].toFixed(1)+'、臀围 '+d[2].toFixed(1)+' 厘米。')}
 if(en)return 'For height '+h+' cm, classic reference measurements: bust '+bust.toFixed(1)+' cm, waist '+waist.toFixed(1)+' cm, hip '+hip.toFixed(1)+' cm.'+extra+' Aesthetic reference only, health matters more than numbers.';
 return '身高 '+h+' 厘米的经典参考三围：胸围 '+bust.toFixed(1)+' 厘米，腰围 '+waist.toFixed(1)+' 厘米，臀围 '+hip.toFixed(1)+' 厘米。'+extra+'仅为审美参考，健康比数字重要。';}
const L={run};if(typeof module!=='undefined')module.exports=L;
