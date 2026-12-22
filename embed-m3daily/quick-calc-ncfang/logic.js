function run(s){s=String(s??'');if(!s.trim())return '请输入内容';return ((()=>{let[a,b]=s.split(',').map(Number);return String(Math.pow(a,b))})());}
if(typeof module!=='undefined')module.exports={run};
