(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}function r2(n){return Math.round(n*100)/100;}function err(m){return{ok:false,error:m};}

function arctanInv(x,scale){var xB=BigInt(x),x2=xB*xB,term=scale/xB,sum=term,sign=1n,n=1n;
 while(term>0n){term=term/x2;var add=term/(2n*n+1n);if(add===0n&&term<2n*n+1n){/*continue until term 0*/}
  if(sign===1n)sum-=add;else sum+=add;sign=-sign;n++;if(term===0n)break;}
 return sum;}
function piDigits(n){var guard=20;var scale=10n**BigInt(n+guard);
 var pi=16n*arctanInv(5,scale)-4n*arctanInv(239,scale);
 var s=pi.toString().padStart(n+guard+1,'0');
 return s[0]+'.'+s.slice(1,1+n);}
function compute(input){input=input||{};var n=num(input.digits);
 if(!(n>=1&&n<=2000&&Math.floor(n)===n))return err('invalid_digits');
 var pi=piDigits(n);var q=String(input.search||'').replace(/\D/g,'');
 var pos=q?pi.replace('.','').indexOf(q):-1;
 return{ok:true,pi:pi,digits:n,search:q,position:pos,
  display:[['圆周率','Pi',pi],['位数','Digits',n],['查找位置(整数位为第0位,-1未找到)','Search position (integer digit=0, -1=not found)',q?pos:'-']]};}

var api={compute:compute};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
