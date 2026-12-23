(function(root){
"use strict";
var L={};

L.encode=function(text){
 var bytes=new TextEncoder().encode(text||"");
 return {hex:Array.from(bytes).map(function(b){return b.toString(16).padStart(2,"0").toUpperCase()}).join(" "),
  dec:Array.from(bytes).join(" "),count:bytes.length};
};
L.decode=function(s){
 var parts=(s||"").trim().split(/[\s,]+/).filter(Boolean);
 var bytes=parts.map(function(p){
  var n=/^0x/i.test(p)||/[a-f]/i.test(p)?parseInt(p,16):(/^\d+$/.test(p)&&+p>255?NaN:(p.length===2&&/^[0-9a-f]{2}$/i.test(p)?parseInt(p,16):+p));
  if(isNaN(n)||n<0||n>255)throw new Error("字节值不对："+p);
  return n;
 });
 return new TextDecoder("utf-8",{fatal:true}).decode(new Uint8Array(bytes));
};
L.run=function(v){
 try{
  if(v.mode==="enc"){var r=L.encode(v.text);
   return "字节数："+r.count+"\n十六进制："+r.hex+"\n十进制："+r.dec}
  return "解码文本："+L.decode(v.text);
 }catch(e){return "出错："+e.message+"。解码时请填空格分隔的十六进制字节，如 E4 B8 89。"}
};

var _origRun=L.run;
L.run=function(v,H,lang){if(lang!=='en')return _origRun(v,H,lang);
return (async function(){

try{
 if(v.mode==="enc"){var r=L.encode(v.text);return "Bytes: "+r.count+"\nHex: "+r.hex+"\nDecimal: "+r.dec}
 return "Decoded text: "+L.decode(v.text);
}catch(e){return "Error: "+e.message+". For decoding, enter space-separated hex bytes, e.g. E4 B8 89."}

})();
};

if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
