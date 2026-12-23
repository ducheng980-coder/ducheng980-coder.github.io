function run(input,lang){const en=lang==='en';const p=String(input||'').split(/[,，\s]+/).filter(Boolean);
 const pages=Math.max(1,parseInt(p[0])||1),start=Math.max(0,parseInt(p[2])||1);
 const pos=(p[1]||'bottom-center').toLowerCase();
 const nums=[];for(let i=0;i<Math.min(pages,200);i++)nums.push(start+i);
 if(en)return 'Page number plan: '+pages+' page(s), position '+pos+', numbers '+nums.join(', ')+'. Choose a PDF file below and click Add and Download; a new PDF is rebuilt in your browser.';
 return '页码计划：共 '+pages+' 页，位置 '+pos+'，页码依次为 '+nums.join('、')+'。在下方选择 PDF 文件后点“添加并下载”，浏览器内重建新 PDF 下载。';}
const L={run};if(typeof module!=='undefined')module.exports=L;
