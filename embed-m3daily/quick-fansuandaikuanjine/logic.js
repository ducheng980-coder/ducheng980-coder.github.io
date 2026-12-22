function run(s){s=String(s??'');if(!s.trim())return '请输入内容';return ((()=>{let[m,n,r]=s.split(',').map(Number);r/=1200;return '贷款额='+(m*(1-Math.pow(1+r,-n))/r).toFixed(2)})());}
if(typeof module!=='undefined')module.exports={run};
