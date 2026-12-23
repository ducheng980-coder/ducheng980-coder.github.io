function run(input,lang){const en=lang==='en';const s=String(input||'').toUpperCase();const types=(s.match(/AB|A|B|O/g)||[]);const p1=types[0]||'A',p2=types[1]||'B';
 const genes={A:['A','O'],B:['B','O'],AB:['A','B'],O:['O','O']};const counts={};
 for(const g1 of genes[p1])for(const g2 of genes[p2]){const pair=[g1,g2].sort().join('');const t=pair==='AB'?'AB':pair.includes('A')?'A':pair.includes('B')?'B':'O';counts[t]=(counts[t]||0)+25}
 const parts=Object.keys(counts).sort().map(k=>k+(en?' type ':'型 ')+counts[k]+'%');
 if(en)return 'Parents '+p1+' + '+p2+': child blood type chances '+parts.join(', ')+'. Assumes heterozygous A/B parents; simplified ABO inheritance, for reference only.';
 return '父母血型 '+p1+'型 + '+p2+'型：孩子血型概率 '+parts.join('，')+'。按A/B型为杂合子简化推算，仅供参考。';}
const L={run};if(typeof module!=='undefined')module.exports=L;
