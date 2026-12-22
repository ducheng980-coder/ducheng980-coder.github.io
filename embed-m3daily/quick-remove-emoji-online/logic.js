function run(s){s=String(s??'');if(!s.trim())return '请输入内容';return (s.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu,''));}
if(typeof module!=='undefined')module.exports={run};
