const N=(v,d=0)=>{let x=parseFloat(v);return isNaN(x)?d:x};
const F=(x,d=2)=>Number(x).toFixed(d);
const R=(zh,en,x={})=>Object.assign({ok:true,zh:zh,en:en},x);
const E=(zh,en)=>({ok:false,zh:[zh],en:[en]});
function compute(i){i=i||{};let G={A:['A','O'],B:['B','O'],AB:['A','B'],O:['O']};
 let fa=G[i.father],mo=G[i.mother];if(!fa||!mo)return E('请选择父母血型','Select both blood types');
 let cnt={},tot=0;fa.forEach(a=>mo.forEach(b=>{let t=[a,b].sort().join('');let ph=t==='AA'||t==='AO'?'A':t==='BB'||t==='BO'?'B':t==='AB'?'AB':'O';cnt[ph]=(cnt[ph]||0)+1;tot++}));
 let rh=(i.frh==='-'&&i.mrh==='-')?['-']:['+','-'];
 let parts=Object.keys(cnt).sort().map(k=>k+'型 '+Math.round(cnt[k]/tot*100)+'%');
 let partsEn=Object.keys(cnt).sort().map(k=>'Type '+k+' '+Math.round(cnt[k]/tot*100)+'%');
 return R(['子女可能血型：'+parts.join('，'),'Rh 可能：'+rh.map(x=>'Rh'+x).join(' / '),'说明：简化遗传模型，仅供参考'],
 ['Possible child types: '+partsEn.join(', '),'Possible Rh: '+rh.map(x=>'Rh'+x).join(' / '),'Note: simplified inheritance model, reference only.'],{types:cnt,rh})}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
