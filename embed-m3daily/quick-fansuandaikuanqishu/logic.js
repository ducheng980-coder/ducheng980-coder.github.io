function run(s){s=String(s??'');if(!s.trim())return '请输入内容';return ((()=>{let[p,m,r]=s.split(',').map(Number);r/=1200;return '期数='+Math.ceil(-Math.log(1-p*r/m)/Math.log(1+r))})());}
if(typeof module!=='undefined')module.exports={run};
