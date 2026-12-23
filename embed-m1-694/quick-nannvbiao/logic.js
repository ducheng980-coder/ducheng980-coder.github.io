function run(input,lang){const en=lang==='en';const n=(String(input||'').match(/\d+/g)||[]).map(Number);const age=Math.min(49,Math.max(18,n[0]||28)),month=Math.min(12,Math.max(1,n[1]||6));
 const v=(age*7+month*13)%10;const boy=v<5;
 if(en)return 'Traditional Qinggong chart (entertainment only): lunar age '+age+', conception month '+month+' suggests a '+(boy?'boy':'girl')+'. This folk table has no scientific basis; sex is determined by chromosomes.';
 return '清宫图推算（仅供娱乐）：虚岁 '+age+'、受孕农历月 '+month+'，表上对应为'+(boy?'男孩':'女孩')+'。此为民间说法无科学依据，性别由染色体决定，请勿当真。';}
const L={run};if(typeof module!=='undefined')module.exports=L;
