(function(g){const L={};L.dayOf=s=>{let[y,m,dd]=s.split('-').map(Number);let leap=(y%4===0&&y%100!==0)||y%400===0;let total=leap?366:365;
let day=Math.round((Date.UTC(y,m-1,dd)-Date.UTC(y,0,1))/864e5)+1;return{day,total,left:total-day,pct:Math.round(day/total*1000)/10}};
g.L=L;if(typeof module!=='undefined')module.exports=L;})(typeof window!=='undefined'?window:globalThis);