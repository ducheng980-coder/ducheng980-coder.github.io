function run(input,lang){const en=lang==='en';const n=(String(input||'').match(/[\d.]+/g)||[]).map(Number);const inh=n[0]||4,hold=n[1]===undefined?4:n[1],exh=n[2]||4,rounds=Math.min(30,Math.max(1,n[3]||5));
 const cycle=inh+hold+exh,total=cycle*rounds;
 if(en)return 'Breathing plan: inhale '+inh+'s, hold '+hold+'s, exhale '+exh+'s, '+rounds+' rounds, total '+total+'s. Press Start below and follow the circle.';
 return '呼吸计划：吸气 '+inh+' 秒，屏息 '+hold+' 秒，呼气 '+exh+' 秒，共 '+rounds+' 轮，总时长 '+total+' 秒。点下方“开始”跟随圆圈缩放呼吸。';}
const L={run};if(typeof module!=='undefined')module.exports=L;
