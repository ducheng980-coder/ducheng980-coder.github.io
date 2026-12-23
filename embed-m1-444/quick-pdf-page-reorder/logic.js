(function(g){const L={};L.makePdf=labels=>{let objs=[];objs[1]='<< /Type /Catalog /Pages 2 0 R >>';let kids=labels.map((_,i)=>(3+i*2)+' 0 R');
objs[2]='<< /Type /Pages /Kids ['+kids.join(' ')+'] /Count '+labels.length+' >>';
labels.forEach((label,i)=>{let content='BT /F1 36 Tf 72 720 Td ('+label+') Tj ET';
objs[3+i*2]='<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents '+(4+i*2)+' 0 R /Resources << /Font << /F1 << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> >> >> >>';
objs[4+i*2]='<< /Length '+content.length+' >>\nstream\n'+content+'\nendstream'});
let out='%PDF-1.4\n',off=[0];for(let i=1;i<objs.length;i++){off[i]=out.length;out+=i+' 0 obj\n'+objs[i]+'\nendobj\n'}
let xref=out.length;out+='xref\n0 '+objs.length+'\n0000000000 65535 f \n';
for(let i=1;i<objs.length;i++)out+=String(off[i]).padStart(10,'0')+' 00000 n \n';
out+='trailer\n<< /Size '+objs.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF';return new TextEncoder().encode(out)};
L.pageTexts=bytes=>{let s=new TextDecoder('latin1').decode(bytes);let texts=[];let re=/\(([^)]*)\)\s*Tj/g;let m;while(m=re.exec(s))texts.push(m[1]);return texts};
L.rebuild=labels=>L.makePdf(labels);
L.reorder=(labels,orderStr)=>{let idx=orderStr.split(/[,，\s]+/).filter(Boolean).map(Number);
if(idx.length!==labels.length||new Set(idx).size!==labels.length||idx.some(i=>i<1||i>labels.length))throw new Error('顺序须包含全部页码各一次，如 3,1,2');
return idx.map(i=>labels[i-1])};
g.L=L;if(typeof module!=='undefined')module.exports=L;})(typeof window!=='undefined'?window:globalThis);