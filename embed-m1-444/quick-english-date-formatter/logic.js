(function(g){const L={};const MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
const WK=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
L.ordinal=n=>n+((n%10===1&&n!==11)?'st':(n%10===2&&n!==12)?'nd':(n%10===3&&n!==13)?'rd':'th');
L.formats=s=>{let[y,m,dd]=s.split('-').map(Number);let date=new Date(Date.UTC(y,m-1,dd));let wk=WK[date.getUTCDay()];
return[MON[m-1]+' '+dd+', '+y,dd+' '+MON[m-1]+' '+y,wk+', '+MON[m-1]+' '+L.ordinal(dd)+', '+y,MON[m-1].slice(0,3)+' '+dd+', '+y,String(m).padStart(2,'0')+'/'+String(dd).padStart(2,'0')+'/'+y,y+'-'+String(m).padStart(2,'0')+'-'+String(dd).padStart(2,'0')]};
g.L=L;if(typeof module!=='undefined')module.exports=L;})(typeof window!=='undefined'?window:globalThis);