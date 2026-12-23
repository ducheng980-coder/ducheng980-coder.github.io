(function(g){const L={};L.fontSize=w=>Math.max(20,Math.round(w/10));
L.drawText=(x,text,w,y)=>{x.font='bold '+L.fontSize(w)+'px sans-serif';x.textAlign='center';x.lineWidth=6;x.strokeStyle='#000';x.strokeText(text,w/2,y);x.fillStyle='#fff';x.fillText(text,w/2,y)};
g.L=L;if(typeof module!=='undefined')module.exports=L;})(typeof window!=='undefined'?window:globalThis);