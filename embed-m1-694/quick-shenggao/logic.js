function run(input,lang){const en=lang==='en';const n=(String(input||'').match(/[\d.]+/g)||[]).map(Number);const dad=n[0]||175,mom=n[1]||162;
 const boy=(dad+mom+13)/2,girl=(dad+mom-13)/2;
 if(en)return 'Mid-parental height: son about '+boy.toFixed(1)+' cm (range '+(boy-8.5).toFixed(1)+'-'+(boy+8.5).toFixed(1)+'), daughter about '+girl.toFixed(1)+' cm (range '+(girl-8.5).toFixed(1)+'-'+(girl+8.5).toFixed(1)+'). Reference only; nutrition and health matter.';
 return '父母身高法预测：儿子约 '+boy.toFixed(1)+' 厘米（范围 '+(boy-8.5).toFixed(1)+'-'+(boy+8.5).toFixed(1)+'），女儿约 '+girl.toFixed(1)+' 厘米（范围 '+(girl-8.5).toFixed(1)+'-'+(girl+8.5).toFixed(1)+'）。仅供参考，营养与健康同样重要。';}
const L={run};if(typeof module!=='undefined')module.exports=L;
