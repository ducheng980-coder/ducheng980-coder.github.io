const N=(v,d=0)=>{let x=parseFloat(v);return isNaN(x)?d:x};
const F=(x,d=2)=>Number(x).toFixed(d);
const R=(zh,en,x={})=>Object.assign({ok:true,zh:zh,en:en},x);
const E=(zh,en)=>({ok:false,zh:[zh],en:[en]});
function compute(i){i=i||{};let a=[i.lat1,i.lon1,i.lat2,i.lon2].map(x=>parseFloat(x));if(a.some(isNaN))return E('请输入两组经纬度','Enter both coordinates');
 let rad=d=>d*Math.PI/180;let dLat=rad(a[2]-a[0]),dLon=rad(a[3]-a[1]);
 let h=Math.sin(dLat/2)**2+Math.cos(rad(a[0]))*Math.cos(rad(a[2]))*Math.sin(dLon/2)**2;
 let km=6371*2*Math.asin(Math.sqrt(h));
 return R(['直线距离：'+F(km,2)+' 公里','约 '+F(km*0.621371,2)+' 英里'],['Great-circle distance: '+F(km,2)+' km','About '+F(km*0.621371,2)+' miles'],{km})}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
