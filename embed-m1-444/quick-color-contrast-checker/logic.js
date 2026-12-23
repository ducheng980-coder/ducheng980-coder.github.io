(function(g){const L={};L.lum=hex=>{let n=parseInt(hex.slice(1),16);let f=v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)};return 0.2126*f((n>>16)&255)+0.7152*f((n>>8)&255)+0.0722*f(n&255)};
L.ratio=(a,b)=>{let x=L.lum(a),y=L.lum(b);return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05)};
L.grade=r=>r>=7?'AAA 通过':r>=4.5?'AA 通过（正文）':r>=3?'仅大字 AA':'不通过，建议加深文字或提亮背景';
g.L=L;if(typeof module!=='undefined')module.exports=L;})(typeof window!=='undefined'?window:globalThis);