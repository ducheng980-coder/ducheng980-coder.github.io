function run(s){s=String(s??'');if(!s.trim())return '请输入内容';return ((()=>{const m={'中':'中','国':'田戈口','人':'人','大':'大','天':'一大','好':'女弓木'};return [...s].map(c=>c+':'+(m[c]||'未收录')).join('\n')})());}
if(typeof module!=='undefined')module.exports={run};
