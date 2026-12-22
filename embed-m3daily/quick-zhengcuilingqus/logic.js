function run(s){s=String(s??'');if(!s.trim())return '请输入内容';return ((()=>{let[p,n,r]=s.split(',').map(Number);let i=p*r/100*(n+1)/24;return '月取='+(p/n).toFixed(2)+' 总利息≈'+i.toFixed(2)})());}
if(typeof module!=='undefined')module.exports={run};
