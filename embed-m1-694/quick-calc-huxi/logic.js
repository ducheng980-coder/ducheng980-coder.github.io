function run(input,lang){const en=lang==='en';const s=String(input||'');const ageM=s.match(/([\d.]+)\s*(岁|years?|y)/i);let years=ageM?parseFloat(ageM[1]):30;
 const rate=parseFloat((s.match(/每分钟\s*([\d.]+)|([\d.]+)\s*\/\s*min/)||[])[1]||(s.match(/([\d.]+)\s*\/\s*min/)||[])[1])||16;
 const mins=years*365.25*24*60,total=Math.round(mins*rate);
 if(en)return 'At '+rate+' breaths/min for '+years+' years: about '+total.toLocaleString('en-US')+' breaths ('+(total/100000000).toFixed(2)+' hundred million), roughly '+Math.round(rate*60*24).toLocaleString('en-US')+' per day. Estimate only.';
 return '按每分钟 '+rate+' 次、'+years+' 年估算：累计呼吸约 '+total.toLocaleString('zh-CN')+' 次（约 '+(total/100000000).toFixed(2)+' 亿次），每天约 '+Math.round(rate*60*24).toLocaleString('zh-CN')+' 次。仅为估算。';}
const L={run};if(typeof module!=='undefined')module.exports=L;
