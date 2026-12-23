(function(g){const L={};L.hexToRgb=hex=>{let n=parseInt(hex.slice(1),16);return{r:(n>>16)&255,g:(n>>8)&255,b:n&255}};
L.describe=hex=>{let{r,g,b}=L.hexToRgb(hex);return hex.toUpperCase()+'  rgb('+r+', '+g+', '+b+')（已复制）'};
g.L=L;if(typeof module!=='undefined')module.exports=L;})(typeof window!=='undefined'?window:globalThis);