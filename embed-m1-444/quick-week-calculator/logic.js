(function(g){const L={};L.weekOf=s=>{let[y,m,dd]=s.split('-').map(Number);let date=new Date(Date.UTC(y,m-1,dd));
let day=(date.getUTCDay()+6)%7;date.setUTCDate(date.getUTCDate()-day+3);let isoYear=date.getUTCFullYear();
let first=new Date(Date.UTC(isoYear,0,4));let fday=(first.getUTCDay()+6)%7;first.setUTCDate(first.getUTCDate()-fday+3);
let week=1+Math.round((date-first)/(7*864e5));
let dec28=new Date(Date.UTC(isoYear,11,28));let dday=(dec28.getUTCDay()+6)%7;dec28.setUTCDate(dec28.getUTCDate()-dday+3);
let total=1+Math.round((dec28-first)/(7*864e5));
return{year:isoYear,week,total,pct:Math.round(week/total*100)}};
g.L=L;if(typeof module!=='undefined')module.exports=L;})(typeof window!=='undefined'?window:globalThis);