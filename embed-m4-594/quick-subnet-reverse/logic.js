(function(root){
"use strict";
var L={};

L.reverse=function(hosts,base){
 hosts=Math.max(1,+hosts||1);base=Math.max(0,Math.min(30,+base||24));
 var bits=0;
 while(Math.pow(2,bits)-2<hosts)bits++;
 var prefix=32-bits;
 if(prefix<base)return {error:"基础网段/"+base+"装不下每子网"+hosts+"台主机（需要/"+prefix+"），请换更大的基础网段。"};
 var maskNum=prefix===0?0:(0xFFFFFFFF<<(32-prefix))>>>0;
 var mask=[24,16,8,0].map(function(s){return (maskNum>>>s)&255}).join(".");
 var subnets=Math.pow(2,prefix-base);
 return {prefix:prefix,mask:mask,usable:Math.pow(2,bits)-2,subnets:subnets,
  binary:[24,16,8,0].map(function(s){return ((maskNum>>>s)&255).toString(2).padStart(8,"0")}).join(".")};
};
L.run=function(v){
 var r=L.reverse(v.hosts,v.base);
 if(r.error)return r.error;
 return "推荐掩码：/"+r.prefix+"（"+r.mask+"）\n二进制："+r.binary+
  "\n每子网可用主机："+r.usable+"台\n在/"+v.base+"基础网段内可划分子网数："+r.subnets+"个";
};

var _origRun=L.run;
L.run=function(v,H,lang){if(lang!=='en')return _origRun(v,H,lang);
return (async function(){

var r=L.reverse(v.hosts,v.base);
if(r.error)return "Invalid input: check host count and base prefix.";
return "Recommended mask: /"+r.prefix+" ("+r.mask+")\nBinary: "+r.binary+
 "\nUsable hosts per subnet: "+r.usable+"\nSubnets within the /"+v.base+" base network: "+r.subnets;

})();
};

if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
