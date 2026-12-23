(function(g){const L={};L.borderSize=(w,h,b)=>({w:w+2*b,h:h+2*b});
L.addBorder=(c,color,b)=>{let o=document.createElement('canvas');let s=L.borderSize(c.width,c.height,b);o.width=s.w;o.height=s.h;let x=o.getContext('2d');x.fillStyle=color;x.fillRect(0,0,s.w,s.h);x.drawImage(c,b,b);return o};
g.L=L;if(typeof module!=='undefined')module.exports=L;})(typeof window!=='undefined'?window:globalThis);