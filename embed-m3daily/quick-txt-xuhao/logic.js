function run(s){s=String(s??'');if(!s.trim())return '请输入内容';return (s.split('\n').map((l,i)=>(i+1)+'. '+l).join('\n'));}
if(typeof module!=='undefined')module.exports={run};
