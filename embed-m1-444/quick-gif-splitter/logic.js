(function(g){const L={};L.makeGif=frames=>{let w=frames[0].w,h=frames[0].h,b=[];let S=s=>{for(let c of s)b.push(c.charCodeAt(0))};let P=v=>b.push(v&255,(v>>8)&255);
S('GIF89a');P(w);P(h);b.push(0xF7,0,0);for(let i=0;i<256;i++)b.push(i,i,i);
frames.forEach(fr=>{b.push(0x21,0xF9,4,0,30,0,0,0,0x2C);P(0);P(0);P(fr.w);P(fr.h);b.push(0,8);
// minimal LZW: clear + literal codes at 9 bits, clear every 200 px
let out=[],cur=0,bits=0;let emit=c=>{cur|=c<<bits;bits+=9;while(bits>=8){out.push(cur&255);cur>>=8;bits-=8}};
emit(256);fr.idx.forEach((px,i)=>{if(i&&i%200===0)emit(256);emit(px)});emit(257);if(bits)out.push(cur&255);
for(let i=0;i<out.length;i+=255){let ch=out.slice(i,i+255);b.push(ch.length,...ch)}b.push(0)});b.push(0x3B);return new Uint8Array(b)};
L.splitGif=bytes=>{let s='';bytes.forEach(v=>s+=String.fromCharCode(v));if(!s.startsWith('GIF'))throw new Error('不是GIF文件');
let packed=bytes[10],gct=packed&0x80?3*(1<<((packed&7)+1)):0;let headerEnd=13+gct;let frames=[];let i=headerEnd;
let skipSub=j=>{while(bytes[j])j+=bytes[j]+1;return j+1};
while(i<bytes.length){let tag=bytes[i];
if(tag===0x3B)break;
if(tag===0x21){let label=bytes[i+1];let start=i;let j=skipSub(i+2);
if(label===0xF9){let imgStart=j;if(bytes[j]===0x2C){let lp=bytes[j+9];let lct=lp&0x80?3*(1<<((lp&7)+1)):0;let k=j+10+lct+1;k=skipSub(k);frames.push(Uint8Array.from([...bytes.slice(0,headerEnd),...bytes.slice(start,k),0x3B]));i=k;continue}}
i=j;continue}
if(tag===0x2C){let lp=bytes[i+9];let lct=lp&0x80?3*(1<<((lp&7)+1)):0;let k=i+10+lct+1;k=skipSub(k);frames.push(Uint8Array.from([...bytes.slice(0,headerEnd),...bytes.slice(i,k),0x3B]));i=k;continue}
break}
return frames};
g.L=L;if(typeof module!=='undefined')module.exports=L;})(typeof window!=='undefined'?window:globalThis);