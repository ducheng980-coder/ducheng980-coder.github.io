(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.SubnetLogic=factory();})(typeof self!=='undefined'?self:this,function(){'use strict';
function parseIp(s){var p=String(s).trim().split('.');if(p.length!==4)return null;
 var n=0;for(var i=0;i<4;i++){if(!/^\d{1,3}$/.test(p[i]))return null;var v=+p[i];if(v>255)return null;n=n*256+v;}return n;}
function fmt(n){return[Math.floor(n/16777216)%256,Math.floor(n/65536)%256,Math.floor(n/256)%256,n%256].join('.');}
function calc(ip,prefix){var n=parseIp(ip);
 if(n===null||!Number.isInteger(prefix)||prefix<0||prefix>32)return{error:'invalid'};
 var size=Math.pow(2,32-prefix);
 var network=Math.floor(n/size)*size;var broadcast=network+size-1;
 var mask=prefix===0?0:4294967296-Math.pow(2,32-prefix);
 var first,last,count;
 if(prefix===32){first=last=network;count=1;}
 else if(prefix===31){first=network;last=broadcast;count=2;}
 else{first=network+1;last=broadcast-1;count=size-2;}
 return{mask:fmt(mask),network:fmt(network),broadcast:fmt(broadcast),firstHost:fmt(first),lastHost:fmt(last),hostCount:count,prefix:prefix};}
return{calc:calc,parseIp:parseIp};
});
