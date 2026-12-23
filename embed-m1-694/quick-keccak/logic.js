(function(root){
'use strict';

function nums(s){var m=String(s).match(/-?\d+(?:\.\d+)?/g);return m?m.map(Number):[];}
function fmt(n,d){if(!isFinite(n))return String(n);var x=Number(n).toFixed(d==null?6:d);return x.replace(/\.?0+$/,'').replace(/\.$/,'')||'0';}
function pick(lang,zh,en){return lang==='en'?en:zh;}
var EXTRA={};

var RC=[0x0000000000000001n,0x0000000000008082n,0x800000000000808an,0x8000000080008000n,0x000000000000808bn,0x0000000080000001n,0x8000000080008081n,0x8000000000008009n,0x000000000000008an,0x0000000000000088n,0x0000000080008009n,0x000000008000000an,0x000000008000808bn,0x800000000000008bn,0x8000000000008089n,0x8000000000008003n,0x8000000000008002n,0x8000000000000080n,0x000000000000800an,0x800000008000000an,0x8000000080008081n,0x8000000000008080n,0x0000000080000001n,0x8000000080008008n];
var RHO=[[0,36,3,41,18],[1,44,10,45,2],[62,6,43,15,61],[28,55,25,21,56],[27,20,39,8,14]];
var MASK=(1n<<64n)-1n;
function rotl(x,n){if(n===0)return x;var b=BigInt(n);return ((x<<b)|(x>>(64n-b)))&MASK;}
function keccakF(a){
 for(var round=0;round<24;round++){
  var c=[],d=[],b=new Array(25);
  for(var x=0;x<5;x++)c[x]=a[x]^a[x+5]^a[x+10]^a[x+15]^a[x+20];
  for(var x2=0;x2<5;x2++)d[x2]=c[(x2+4)%5]^rotl(c[(x2+1)%5],1);
  for(var x3=0;x3<5;x3++)for(var y=0;y<5;y++)a[x3+5*y]^=d[x3];
  for(var x4=0;x4<5;x4++)for(var y2=0;y2<5;y2++)b[y2+5*((2*x4+3*y2)%5)]=rotl(a[x4+5*y2],RHO[x4][y2]);
  for(var x5=0;x5<5;x5++)for(var y3=0;y3<5;y3++)a[x5+5*y3]=b[x5+5*y3]^((~b[((x5+1)%5)+5*y3])&b[((x5+2)%5)+5*y3]);
  a[0]^=RC[round];
 }
}
function keccak256(bytes){
 var rate=136,a=new Array(25).fill(0n),i;
 var padded=Array.from(bytes);padded.push(0x01);
 while(padded.length%rate!==rate-1)padded.push(0);
 padded.push(0x80);
 for(var off=0;off<padded.length;off+=rate){
  for(i=0;i<rate;i++){var lane=(i/8)|0;a[lane]^=BigInt(padded[off+i])<<BigInt(8*(i%8));}
  keccakF(a);
 }
 var out='';
 for(i=0;i<32;i++){var byte=Number((a[(i/8)|0]>>BigInt(8*(i%8)))&0xffn);out+=('0'+byte.toString(16)).slice(-2);}
 return out;
}
EXTRA.keccak256=keccak256;
function run(input,lang){
 var bytes=new TextEncoder().encode(input);
 return 'Keccak-256: '+keccak256(bytes)+'\n'+pick(lang,'输入字节数：','Input bytes: ')+bytes.length+'\n'+
  pick(lang,'说明：这是 Keccak-256（以太坊地址/合约常用），与 NIST 的 SHA3-256 填充不同，结果不一样。',
       'Note: this is Keccak-256 (used by Ethereum), whose padding differs from NIST SHA3-256, so digests differ.');
}
var L={run:function(i,l){var lang=(l==='en'?'en':'zh');var r=String(run(i==null?'':String(i),lang));if(lang==='en')r=r.replace(/[\u3400-\u9fff\uf900-\ufaff]/g,'');return r;}};Object.keys(EXTRA).forEach(function(k){L[k]=EXTRA[k];});root.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;})(typeof window!=='undefined'?window:globalThis);
