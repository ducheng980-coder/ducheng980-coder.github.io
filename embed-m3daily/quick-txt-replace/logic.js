function run(s){s=String(s??'');if(!s.trim())return '请输入内容';return ((()=>{let[a,b]=s.split('|');return a.split('猫').join('狗')})());}
if(typeof module!=='undefined')module.exports={run};
