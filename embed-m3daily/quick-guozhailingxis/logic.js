function run(s){s=String(s??'');if(!s.trim())return '请输入内容';return ((()=>{let[f,p,y]=s.split(',').map(Number);return '收益='+(f-p).toFixed(2)+' 年化='+((f/p-1)/y*100).toFixed(2)+'%'})());}
if(typeof module!=='undefined')module.exports={run};
