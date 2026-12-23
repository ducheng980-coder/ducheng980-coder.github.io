(function(root){
"use strict";
var L={};

L.convert=function(text,mode){
 text=text||"";
 switch(mode){
  case "b64enc":{var b=new TextEncoder().encode(text);var s="";b.forEach(function(x){s+=String.fromCharCode(x)});return btoa(s)}
  case "b64dec":{var raw=atob(text.trim());var bytes=Uint8Array.from(raw,function(c){return c.charCodeAt(0)});
   return new TextDecoder().decode(bytes)}
  case "hexenc":return Array.from(new TextEncoder().encode(text)).map(function(x){
   return x.toString(16).padStart(2,"0")}).join("");
  case "hexdec":{var h=text.replace(/\s+/g,"");var arr=[];
   for(var i=0;i<h.length;i+=2)arr.push(parseInt(h.substr(i,2),16));
   return new TextDecoder().decode(new Uint8Array(arr))}
  case "urlenc":return encodeURIComponent(text);
  case "urldec":return decodeURIComponent(text.trim());
  case "uniesc":return Array.from(text).map(function(ch){
   var c=ch.codePointAt(0);return c<128?ch:"\\u"+c.toString(16).padStart(4,"0")}).join("");
  case "unidec":return text.replace(/\\u([0-9a-fA-F]{4})/g,function(_,x){
   return String.fromCharCode(parseInt(x,16))});
 }
 throw new Error("未知模式");
};
L.run=function(v){
 try{return "结果："+L.convert(v.text,v.mode)}
 catch(e){return "转换失败：输入格式与所选模式不匹配。"}
};

var _origRun=L.run;
L.run=function(v,H,lang){if(lang!=='en')return _origRun(v,H,lang);
return (async function(){

try{return "Result: "+L.convert(v.text,v.mode)}
catch(e){return "Conversion failed: the input format does not match the selected mode."}

})();
};

if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
