(function(g){const L={};L.parseZip=bytes=>{let dv=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);let files=[];let i=0;
while(i+30<=bytes.length&&dv.getUint32(i,true)===0x04034b50){let method=dv.getUint16(i+8,true);let compSize=dv.getUint32(i+18,true);let nameLen=dv.getUint16(i+26,true);let extraLen=dv.getUint16(i+28,true);
let name=new TextDecoder().decode(bytes.slice(i+30,i+30+nameLen));let dataStart=i+30+nameLen+extraLen;
files.push({name,method,compSize,data:bytes.slice(dataStart,dataStart+compSize)});i=dataStart+compSize}
return files};
L.makeZip=entries=>{let enc=new TextEncoder();let chunks=[],central=[],offset=0;
let crcTable=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;crcTable[n]=c}
let crc32=data=>{let c=0xFFFFFFFF;data.forEach(b=>c=crcTable[(c^b)&255]^(c>>>8));return (c^0xFFFFFFFF)>>>0};
entries.forEach(e=>{let name=enc.encode(e.name),data=typeof e.data==='string'?enc.encode(e.data):e.data;let crc=crc32(data);
let head=new DataView(new ArrayBuffer(30));head.setUint32(0,0x04034b50,true);head.setUint16(4,20,true);head.setUint32(14,crc,true);head.setUint32(18,data.length,true);head.setUint32(22,data.length,true);head.setUint16(26,name.length,true);
chunks.push(new Uint8Array(head.buffer),name,data);
let cen=new DataView(new ArrayBuffer(46));cen.setUint32(0,0x02014b50,true);cen.setUint16(4,20,true);cen.setUint16(6,20,true);cen.setUint32(16,crc,true);cen.setUint32(20,data.length,true);cen.setUint32(24,data.length,true);cen.setUint16(28,name.length,true);cen.setUint32(42,offset,true);
central.push(new Uint8Array(cen.buffer),name);offset+=30+name.length+data.length});
let cenSize=central.reduce((a,c)=>a+c.length,0);
let end=new DataView(new ArrayBuffer(22));end.setUint32(0,0x06054b50,true);end.setUint16(8,entries.length,true);end.setUint16(10,entries.length,true);end.setUint32(12,cenSize,true);end.setUint32(16,offset,true);
let all=[...chunks,...central,new Uint8Array(end.buffer)];let total=all.reduce((a,c)=>a+c.length,0);let out=new Uint8Array(total);let p=0;all.forEach(c=>{out.set(c,p);p+=c.length});return out};
L.extract=async f=>{if(f.method===0)return f.data;if(f.method===8){let ds=new DecompressionStream('deflate-raw');let buf=await new Response(new Blob([f.data]).stream().pipeThrough(ds)).arrayBuffer();return new Uint8Array(buf)}throw new Error('不支持的压缩方法 '+f.method)};
L.detect=(name,bytes)=>{if(bytes[0]===0x50&&bytes[1]===0x4B)return 'zip';if(bytes[0]===0x1F&&bytes[1]===0x8B)return 'gzip';if(name.endsWith('.rar'))return 'rar';if(name.endsWith('.7z'))return '7z';return 'unknown'};
g.L=L;if(typeof module!=='undefined')module.exports=L;})(typeof window!=='undefined'?window:globalThis);