function run(input,lang){const en=lang==='en';const s=String(input||'').toLowerCase();
 const get=(k)=>s.includes(k);
 let a='brown',b='brown';const cols=[['brown','棕'],['blue','蓝'],['green','绿'],['hazel','榛']];
 const found=[];for(const c of cols){let idx=0;while(true){const i1=s.indexOf(c[0],idx),i2=s.indexOf(c[1],idx);const i=i1<0?i2:(i2<0?i1:Math.min(i1,i2));if(i<0)break;found.push([i,c[0]]);idx=i+1}}
 found.sort((x,y)=>x[0]-y[0]);if(found[0])a=found[0][1];if(found[1])b=found[1][1];
 const key=[a,b].sort().join('-');
 const table={'brown-brown':[75,19,6],'brown-blue':[50,37,13],'brown-green':[50,37,13],'brown-hazel':[50,37,13],'blue-blue':[1,99,0],'blue-green':[1,50,49],'green-green':[1,25,74],'blue-hazel':[10,40,50],'green-hazel':[10,30,60],'hazel-hazel':[20,30,50]};
 const p=table[key]||[50,30,20];
 if(en)return 'Parents '+a+' + '+b+': child brown about '+p[0]+'%, blue about '+p[1]+'%, green/hazel about '+p[2]+'%. Simplified genetics estimate for fun only; real inheritance is polygenic.';
 return '父母眼色 '+a+' + '+b+'：孩子棕色约 '+p[0]+'%，蓝色约 '+p[1]+'%，绿色/榛色约 '+p[2]+'%。简化遗传估算仅供娱乐，真实遗传由多基因决定。';}
const L={run};if(typeof module!=='undefined')module.exports=L;
