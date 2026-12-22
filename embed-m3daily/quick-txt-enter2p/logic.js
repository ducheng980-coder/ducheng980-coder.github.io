function run(s){s=String(s??'');if(!s.trim())return '请输入内容';return (s.split(/\n+/).map(p=>'<p>'+p+'</p>').join('\n'));}
if(typeof module!=='undefined')module.exports={run};
