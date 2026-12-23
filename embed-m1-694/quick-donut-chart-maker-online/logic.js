function parse(input){return String(input||'').split(/[,，;；\n]+/).map(s=>s.trim()).filter(Boolean).map((s,i)=>{const m=s.split(/[:：=]/);const v=parseFloat(m.length>1?m[1]:m[0]);return{label:(m.length>1?m[0].trim():'Item '+(i+1)),value:isFinite(v)?v:0}}).filter(x=>x.value>=0)}
function run(input,lang){const en=lang==='en';let d=parse(input);if(!d.length)return en?'Enter data like Apples:30, Bananas:20':'请输入如 苹果:30, 香蕉:20 的数据';
 const total=d.reduce((a,b)=>a+b.value,0)||1;const max=Math.max(...d.map(x=>x.value));
 const lines=d.map((x,i)=>{const lab=en?(/^[\x00-\x7F]*$/.test(x.label)?x.label:'Item '+(i+1)):x.label;return lab+': '+x.value+' ('+(x.value/total*100).toFixed(1)+'%)'});
 return (en?('Donut chart data, total '+total+', max '+max+':\n'):('环状图数据，总计 '+total+'，最大值 '+max+'：\n'))+lines.join('\n')+(en?'\nThe chart is drawn below; click Download PNG to save it.':'\n下方已绘制图表，可点“下载PNG”保存。');}
const L={run,parse};if(typeof module!=='undefined')module.exports=L;
