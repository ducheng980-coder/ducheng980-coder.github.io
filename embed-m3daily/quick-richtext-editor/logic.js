function run(s){s=String(s??'');if(!s.trim())return '请输入内容';return (s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\n/g,'<br>'));}
if(typeof module!=='undefined')module.exports={run};
