(function(g){
g.wav=(samples,rate)=>{let n=samples.length,b=new ArrayBuffer(44+n*2),v=new DataView(b);const ws=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i))};ws(0,'RIFF');v.setUint32(4,36+n*2,true);ws(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);ws(36,'data');v.setUint32(40,n*2,true);samples.forEach((s,i)=>v.setInt16(44+i*2,Math.max(-1,Math.min(1,s))*32767,true));return new Uint8Array(b)};
g.split=(samples,n)=>{let a=[],per=Math.ceil(samples.length/n);for(let i=0;i<n;i++)a.push(samples.slice(i*per,(i+1)*per));return a.filter(x=>x.length)};
g.merge=parts=>{let n=parts.reduce((a,p)=>a+p.length,0),o=new Float32Array(n),at=0;parts.forEach(p=>{o.set(p,at);at+=p.length});return o};
g.tone=(freq,sec,rate=44100)=>{let a=new Float32Array(Math.round(sec*rate));for(let i=0;i<a.length;i++)a[i]=Math.sin(2*Math.PI*freq*i/rate)*0.7;return a};
g.freq=v=>Math.max(20,Math.min(20000,v||440));g.dur=v=>Math.max(.1,Math.min(60,v||3)); if(typeof module!=='undefined')module.exports=g; else window.L=g;})({});
