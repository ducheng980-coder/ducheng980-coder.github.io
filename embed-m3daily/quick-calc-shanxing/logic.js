function run(s){s=String(s??'');if(!s.trim())return '请输入内容';return ((()=>{let[r,a]=s.split(',').map(Number);return '面积='+(Math.PI*r*r*a/360).toFixed(4)})());}
if(typeof module!=='undefined')module.exports={run};
