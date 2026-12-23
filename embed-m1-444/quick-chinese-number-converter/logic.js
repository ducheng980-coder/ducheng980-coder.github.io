(function(g){const L={};const D='零一二三四五六七八九',U=['','十','百','千'],BIG=['','万','亿','兆'];
function section(n){let s='',zero=false;for(let i=3;i>=0;i--){let d=Math.floor(n/Math.pow(10,i))%10;if(d===0){zero=true}else{if(zero&&s)s+='零';zero=false;s+=D[d]+U[i]}}return s}
L.toChinese=input=>{let s=String(input).trim();if(!/^-?\d+(\.\d+)?$/.test(s))throw new Error('请输入数字，如 12345.67');
let neg=s.startsWith('-');s=s.replace('-','');let[int,dec]=s.split('.');let num=parseInt(int,10);let out='';
if(num===0)out='零';else{let parts=[];while(num>0){parts.push(num%10000);num=Math.floor(num/10000)}
for(let i=parts.length-1;i>=0;i--){if(parts[i]===0){if(out&&!out.endsWith('零'))out+='零';continue}let sec=section(parts[i]);if(i<parts.length-1&&parts[i]<1000&&out&&!out.endsWith('零'))out+='零';out+=sec+BIG[i]}out=out.replace(/零+$/,'').replace(/^一十/,'十')}
if(dec)out+='点'+[...dec].map(c=>D[+c]).join('');return (neg?'负':'')+out};
g.L=L;if(typeof module!=='undefined')module.exports=L;})(typeof window!=='undefined'?window:globalThis);