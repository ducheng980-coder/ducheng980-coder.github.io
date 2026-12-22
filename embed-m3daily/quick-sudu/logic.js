function run(s){s=String(s??'');if(!s.trim())return '请输入内容';return ((()=>{let v=Number(s);return v+'km/h='+(v/3.6).toFixed(2)+'m/s='+(v*0.621371).toFixed(2)+'mph'})());}
if(typeof module!=='undefined')module.exports={run};
