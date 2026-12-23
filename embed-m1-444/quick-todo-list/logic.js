(function(g){const L={};L.sort=items=>{let w={'高':0,'中':1,'低':2};return[...items].sort((a,b)=>(a.done-b.done)||(w[a.pri]-w[b.pri]))};
L.stats=items=>({total:items.length,done:items.filter(x=>x.done).length});
g.L=L;if(typeof module!=='undefined')module.exports=L;})(typeof window!=='undefined'?window:globalThis);