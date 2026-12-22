function run(s){s=String(s??'');if(!s.trim())return '请输入内容';return ((()=>{const m={'你':'伱','好':'恏','我':'莪','爱':'嬡'};return [...s].map(c=>m[c]||c).join('')})());}
if(typeof module!=='undefined')module.exports={run};
