(function(root){
"use strict";
var L={};

L._map=null;
L.buildMap=function(){
 if(L._map)return L._map;
 var dec=new TextDecoder("gbk"),map={};
 for(var hi=0x81;hi<=0xFE;hi++)for(var lo=0x40;lo<=0xFE;lo++){
  if(lo===0x7F)continue;
  var ch=dec.decode(new Uint8Array([hi,lo]));
  if(ch.length===1&&ch!=="\uFFFD"&&!(ch in map))map[ch]=[hi,lo];
 }
 L._map=map;return map;
};
L.encode=function(text){
 var map=L.buildMap(),out=[],missing=[];
 Array.from(text||"").forEach(function(ch){
  var code=ch.codePointAt(0);
  if(code<128){out.push(code.toString(16).padStart(2,"0").toUpperCase())}
  else if(map[ch]){out.push(map[ch].map(function(b){return b.toString(16).padStart(2,"0").toUpperCase()}).join(""))}
  else missing.push(ch);
 });
 return {hex:out.join(" "),missing:missing};
};
L.decode=function(s){
 var hex=(s||"").replace(/0x/gi,"").replace(/[\s,]+/g,"");
 if(!/^[0-9a-f]*$/i.test(hex)||hex.length%2)throw new Error("十六进制格式不对");
 var bytes=[];
 for(var i=0;i<hex.length;i+=2)bytes.push(parseInt(hex.substr(i,2),16));
 return new TextDecoder("gbk").decode(new Uint8Array(bytes));
};
L.run=function(v){
 try{
  if(v.mode==="enc"){var r=L.encode(v.text);
   return "GB2312/GBK编码："+r.hex+(r.missing.length?"\n无对应编码的字符："+r.missing.join(" "):"")}
  return "解码文本："+L.decode(v.text);
 }catch(e){return "出错："+e.message}
};

var _origRun=L.run;
L.run=function(v,H,lang){if(lang!=='en')return _origRun(v,H,lang);
return (async function(){

try{
 if(v.mode==="enc"){var r=L.encode(v.text);return "GB2312/GBK codes: "+r.hex+(r.missing.length?"\nCharacters with no code: "+r.missing.join(" "):"")}
 return "Decoded text: "+L.decode(v.text);
}catch(e){return "Error: "+e.message}

})();
};

if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
