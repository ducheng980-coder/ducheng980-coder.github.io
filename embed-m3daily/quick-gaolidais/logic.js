function run(s){s=String(s??'');if(!s.trim())return '请输入内容';return ((()=>{let y=Number(s);return '年'+y+'% 月'+(y/12).toFixed(4)+'% 日'+(y/360).toFixed(4)+'%'})());}
if(typeof module!=='undefined')module.exports={run};
