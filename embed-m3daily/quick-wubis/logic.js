function run(s){s=String(s??'');if(!s.trim())return '请输入内容';return ((()=>{const m={'中':'khk','国':'lgy','人':'w','大':'ddd','天':'gdi','好':'vbg','我':'trn','你':'wqiy'};return [...s].map(c=>m[c]||'?').join(' ')})());}
if(typeof module!=='undefined')module.exports={run};
