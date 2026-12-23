(function(g){const L={};L.quantize=img=>{let idx=new Uint8Array(img.width*img.height);for(let i=0;i<idx.length;i++){let r=img.data[i*4]>>5,g=img.data[i*4+1]>>5,b=img.data[i*4+2]>>6;idx[i]=(r<<5)|(g<<2)|b}return{w:img.width,h:img.height,idx}};
L.palette=()=>{let p=[];for(let i=0;i<256;i++)p.push((i>>5)*36,((i>>2)&7)*36,(i&3)*85);return p};
function lzw(idx){let out=[],cur=0,bits=0;let emit=(code,size)=>{cur|=code<<bits;bits+=size;while(bits>=8){out.push(cur&255);cur>>=8;bits-=8}};
let dict=new Map(),next=258,size=9;let reset=()=>{dict=new Map();for(let i=0;i<256;i++)dict.set(String(i),i);next=258;size=9};
emit(256,9);reset();let prefix=String(idx[0]);
for(let i=1;i<idx.length;i++){let k=idx[i],combo=prefix+','+k;if(dict.has(combo)){prefix=combo}else{emit(dict.get(prefix),size);if(next<4096){dict.set(combo,next++);if(next>(1<<size)&&size<12)size++}else{emit(256,size);reset()}prefix=String(k)}}
emit(dict.get(prefix),size);emit(257,size);if(bits>0)out.push(cur&255);return out}
L.encodeGif=(frames,delayMs)=>{let w=frames[0].w,h=frames[0].h,bytes=[];let pushS=s=>{for(let c of s)bytes.push(c.charCodeAt(0))};let push16=v=>bytes.push(v&255,(v>>8)&255);
pushS('GIF89a');push16(w);push16(h);bytes.push(0xF7,0,0);L.palette().forEach(v=>bytes.push(v));
pushS('!\xFF\x0BNETSCAPE2.0\x03\x01\x00\x00\x00');
frames.forEach(fr=>{let d=Math.max(2,Math.round(delayMs/10));bytes.push(0x21,0xF9,4,0,d&255,(d>>8)&255,0,0);bytes.push(0x2C);push16(0);push16(0);push16(fr.w);push16(fr.h);bytes.push(0,8);let data=lzw(fr.idx);for(let i=0;i<data.length;i+=255){let chunk=data.slice(i,i+255);bytes.push(chunk.length,...chunk)}bytes.push(0)});
bytes.push(0x3B);return new Uint8Array(bytes)};
g.L=L;if(typeof module!=='undefined')module.exports=L;})(typeof window!=='undefined'?window:globalThis);