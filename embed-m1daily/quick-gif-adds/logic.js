(function(g){
g.encodeGif=(frames,w,h,delay=20)=>{ // frames: Uint8ClampedArray RGBA, 256-colour 3-3-2 palette
 let bytes=[];const push=(...a)=>a.forEach(v=>bytes.push(v&255));const str=s=>{for(let ch of s)push(ch.charCodeAt(0))};
 str('GIF89a');push(w,w>>8,h,h>>8,0xF7,0,0);
 for(let i=0;i<256;i++)push((i>>5)*36,((i>>2)&7)*36,(i&3)*85);
 push(0x21,0xFF,11);str('NETSCAPE2.0');push(3,1,0,0,0);
 for(let fr of frames){push(0x21,0xF9,4,0,delay,delay>>8,0,0);push(0x2C,0,0,0,0,w,w>>8,h,h>>8,0);
  let idx=new Uint8Array(w*h);for(let i=0;i<w*h;i++)idx[i]=((fr[i*4]>>5)<<5)|((fr[i*4+1]>>5)<<2)|(fr[i*4+2]>>6);
  // LZW min code 8
  let out=[],cur=0,bits=0;const emit=(code,size)=>{cur|=code<<bits;bits+=size;while(bits>=8){out.push(cur&255);cur>>=8;bits-=8}};
  let dict=new Map(),next=258,size=9;const reset=()=>{dict=new Map();for(let i=0;i<256;i++)dict.set(''+i,i);next=258;size=9};reset();emit(256,size);
  let prefix=''+idx[0];for(let i=1;i<idx.length;i++){let k=idx[i],key=prefix+','+k;if(dict.has(key))prefix=key;else{emit(dict.get(prefix),size);if(next<4096){dict.set(key,next++);if(next>(1<<size)&&size<12)size++}else{emit(256,size);reset()}prefix=''+k}}
  emit(dict.get(prefix),size);emit(257,size);if(bits>0)out.push(cur&255);
  push(8);for(let i=0;i<out.length;i+=255){let chunk=out.slice(i,i+255);push(chunk.length,...chunk)}push(0);}
 push(0x3B);return new Uint8Array(bytes)};
 if(typeof module!=='undefined')module.exports=g; else window.L=g;})({});
