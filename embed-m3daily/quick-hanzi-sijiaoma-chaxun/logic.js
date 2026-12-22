function run(s){s=String(s??'');if(!s.trim())return '请输入内容';return ((()=>{const m={'中':'5000','国':'6010','人':'8000','大':'4003','天':'1043'};return [...s].map(c=>c+':'+(m[c]||'未收录')).join('\n')})());}
if(typeof module!=='undefined')module.exports={run};
