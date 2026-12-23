function run(input,lang){const en=lang==='en';const n=(String(input||'').match(/\d+/g)||[]).map(Number);let seed=n[0]||42;const count=Math.min(50,Math.max(1,n[1]||10));
 const dirs=en?['up','right','down','left']:['上','右','下','左'];const out=[];
 for(let i=0;i<count;i++){seed=(seed*1103515245+12345)%2147483648;out.push(dirs[seed%4])}
 if(en)return 'Vision E-chart sequence ('+count+'): '+out.join(', ')+'. Cover one eye, look at the big E below and tap its opening direction.';
 return '视力E字表方向序列（'+count+' 个）：'+out.join('、')+'。遮住一只眼，看下方大E的开口方向并点击对应按钮自测。';}
const L={run};if(typeof module!=='undefined')module.exports=L;
