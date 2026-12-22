(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.ToolLogic=factory();})(typeof self!=='undefined'?self:this,function(){'use strict';
function num(x){return Number(x);}
function err(m){return{error:m||'invalid'};}
function fmt(x,d){if(d==null)d=2;var s=Number(x).toFixed(d);if(s.indexOf('.')>=0)s=s.replace(/0+$/,'').replace(/\.$/,'');var p=s.split('.');p[0]=p[0].replace(/\B(?=(\d{3})+(?!\d))/g,',');return p.join('.');}
function lines(a){return{lines:a};}
function pad(n){return (n<10?'0':'')+n;}
function parseDate(s){var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s));if(!m)return null;var d=new Date(Date.UTC(+m[1],+m[2]-1,+m[3]));return isNaN(d)?null:d;}
function iso(d){return d.getUTCFullYear()+'-'+pad(d.getUTCMonth()+1)+'-'+pad(d.getUTCDate());}
function hex2(n){return ('0'+n.toString(16).toUpperCase()).slice(-2);}
function utf8(s){var out=[];for(var i=0;i<s.length;i++){var c=s.codePointAt(i);if(c>0xFFFF)i++;if(c<128)out.push(c);else if(c<2048)out.push(192|(c>>6),128|(c&63));else if(c<65536)out.push(224|(c>>12),128|((c>>6)&63),128|(c&63));else out.push(240|(c>>18),128|((c>>12)&63),128|((c>>6)&63),128|(c&63));}return out;}
function toBytes(input,mode){if(mode==='text')return utf8(String(input));var s=String(input).replace(/0x/gi,'').replace(/[\s,]+/g,'');if(!s||s.length%2||/[^0-9a-fA-F]/.test(s))return null;var out=[];for(var i=0;i<s.length;i+=2)out.push(parseInt(s.substr(i,2),16));return out;}
function sha256(bytes){var K=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
var H=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
function rr(x,n){return (x>>>n)|(x<<(32-n));}
var msg=bytes.slice(),bitLen=bytes.length*8;msg.push(0x80);while(msg.length%64!==56)msg.push(0);
msg.push(0,0,0,0,Math.floor(bitLen/16777216)&255,(bitLen>>16)&255,(bitLen>>8)&255,bitLen&255);
for(var off=0;off<msg.length;off+=64){var w=[];for(var i=0;i<16;i++)w[i]=(msg[off+i*4]<<24)|(msg[off+i*4+1]<<16)|(msg[off+i*4+2]<<8)|msg[off+i*4+3];
for(var i=16;i<64;i++){var s0=rr(w[i-15],7)^rr(w[i-15],18)^(w[i-15]>>>3),s1=rr(w[i-2],17)^rr(w[i-2],19)^(w[i-2]>>>10);w[i]=(w[i-16]+s0+w[i-7]+s1)|0;}
var a=H[0],b=H[1],c=H[2],d=H[3],e=H[4],f=H[5],g=H[6],h=H[7];
for(var i=0;i<64;i++){var S1=rr(e,6)^rr(e,11)^rr(e,25),ch=(e&f)^(~e&g),t1=(h+S1+ch+K[i]+w[i])|0,S0=rr(a,2)^rr(a,13)^rr(a,22),mj=(a&b)^(a&c)^(b&c),t2=(S0+mj)|0;h=g;g=f;f=e;e=(d+t1)|0;d=c;c=b;b=a;a=(t1+t2)|0;}
H=[(H[0]+a)|0,(H[1]+b)|0,(H[2]+c)|0,(H[3]+d)|0,(H[4]+e)|0,(H[5]+f)|0,(H[6]+g)|0,(H[7]+h)|0];}
return H.map(function(x){return ('0000000'+(x>>>0).toString(16)).slice(-8);}).join('');}

function calc(v){var price=num(v.price),area=num(v.area),fund=num(v.fund),kind=String(v.kind);if(price<=0||area<=0||fund<0)return err();var rate=area<=140?0.01:(kind==='1'?0.015:0.02);var deed=price*rate,mf=area*fund,reg=80;return lines([['契税率',fmt(rate*100)+' %（面积≤140㎡按1%，>140㎡首套1.5%/二套2%估算）','Deed tax rate',fmt(rate*100)+' %'],['契税',fmt(deed)+' 元','Deed tax',fmt(deed)+' CNY'],['维修基金',fmt(mf)+' 元','Maintenance fund',fmt(mf)+' CNY'],['登记费（估）',fmt(reg)+' 元','Registration (est.)',fmt(reg)+' CNY'],['合计',fmt(deed+mf+reg)+' 元','Total',fmt(deed+mf+reg)+' CNY']]);}
return{calc:calc,sha256:sha256};});
