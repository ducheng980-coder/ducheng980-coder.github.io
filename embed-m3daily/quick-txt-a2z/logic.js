function run(s){s=String(s??'');if(!s.trim())return '请输入内容';return (s.split(/\n/).sort((a,b)=>a.localeCompare(b,'zh')).join('\n'));}
if(typeof module!=='undefined')module.exports={run};
