function run(s){s=String(s??'');if(!s.trim())return '请输入内容';return ((()=>{let[g,b,sell]=s.split(',').map(Number);return '利润='+(g*(sell-b)).toFixed(2)+'元'})());}
if(typeof module!=='undefined')module.exports={run};
