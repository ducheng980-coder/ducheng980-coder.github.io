const N=(v,d=0)=>{let x=parseFloat(v);return isNaN(x)?d:x};
const F=(x,d=2)=>Number(x).toFixed(d);
const R=(zh,en,x={})=>Object.assign({ok:true,zh:zh,en:en},x);
const E=(zh,en)=>({ok:false,zh:[zh],en:[en]});
function compute(i){i=i||{};let size=N(i.size),mbps=N(i.mbps);if(size<=0||mbps<=0)return E('请输入文件大小与带宽','Enter file size and bandwidth');
 let mult={MB:1,GB:1024,TB:1048576}[i.unit||'GB']||1024;let mb=size*mult;let sec=mb*8/mbps;
 let fmt=s=>s<60?F(s,1)+' 秒':s<3600?F(s/60,1)+' 分钟':F(s/3600,2)+' 小时';
 let fmtEn=s=>s<60?F(s,1)+' s':s<3600?F(s/60,1)+' min':F(s/3600,2)+' h';
 return R(['文件：'+F(mb,1)+' MB','理论下载时间：'+fmt(sec),'实际速度约 '+F(mbps/8,1)+' MB/s（未计损耗）'],
 ['File: '+F(mb,1)+' MB','Theoretical time: '+fmtEn(sec),'Speed about '+F(mbps/8,1)+' MB/s (before overhead)'],{seconds:sec})}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
