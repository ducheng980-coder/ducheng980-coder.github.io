(function(g){const L={};L.centerRect=(w,h)=>({x:(w/4)|0,y:(h/4)|0,w:(w/2)|0,h:(h/2)|0});
L.mosaic=(d,w,h,bs,rect)=>{let x0=rect?rect.x:0,y0=rect?rect.y:0,x1=rect?rect.x+rect.w:w,y1=rect?rect.y+rect.h:h;
for(let by=y0;by<y1;by+=bs)for(let bx=x0;bx<x1;bx+=bs){let i=(by*w+bx)*4;let r=d[i],g=d[i+1],b=d[i+2];for(let y=by;y<Math.min(y1,by+bs);y++)for(let x=bx;x<Math.min(x1,bx+bs);x++){let j=(y*w+x)*4;d[j]=r;d[j+1]=g;d[j+2]=b}}return d};
g.L=L;if(typeof module!=='undefined')module.exports=L;})(typeof window!=='undefined'?window:globalThis);