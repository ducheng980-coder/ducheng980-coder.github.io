(function(root){
"use strict";
var L={};

L.magnet=function(hash,name){
 hash=(hash||"").trim().toLowerCase();
 if(!/^[0-9a-f]{40}$/.test(hash))throw new Error("info_hash应为40位十六进制");
 var m="magnet:?xt=urn:btih:"+hash;
 if(name)m+="&dn="+encodeURIComponent(name);
 return m;
};
L.extractInfo=function(bytes){
 // bencode: 找顶层字典中 4:info 的值区间
 var s=function(i,n){var r="";for(var j=0;j<n;j++)r+=String.fromCharCode(bytes[i+j]);return r};
 var skip=function(i){
  var c=String.fromCharCode(bytes[i]);
  if(c==="i"){var e=i;while(e<bytes.length&&String.fromCharCode(bytes[e])!=="e")e++;if(e>=bytes.length)throw new Error("torrent文件损坏");return e+1}
  if(c==="l"||c==="d"){i++;while(i<bytes.length&&String.fromCharCode(bytes[i])!=="e")i=skip(i);if(i>=bytes.length)throw new Error("torrent文件损坏");return i+1}
  var colon=i;while(colon<bytes.length&&String.fromCharCode(bytes[colon])!==":")colon++;if(colon>=bytes.length)throw new Error("torrent文件损坏");
  var len=parseInt(s(i,colon-i),10);
  return colon+1+len;
 };
 if(String.fromCharCode(bytes[0])!=="d")throw new Error("不是有效的torrent文件");
 var i=1;
 while(i<bytes.length&&String.fromCharCode(bytes[i])!=="e"){
  var colon=i;while(colon<bytes.length&&String.fromCharCode(bytes[colon])!==":")colon++;if(colon>=bytes.length)throw new Error("torrent文件损坏");
  var klen=parseInt(s(i,colon-i),10);
  var key=s(colon+1,klen);
  var valStart=colon+1+klen;
  var valEnd=skip(valStart);
  if(key==="info")return bytes.slice(valStart,valEnd);
  i=valEnd;
 }
 throw new Error("torrent中没有info字段");
};
L.run=async function(v,H){
 try{
  if(v.file){
   var bytes=await H.bytes(v.file);
   var info=L.extractInfo(bytes);
   var digest=await crypto.subtle.digest("SHA-1",info);
   var hash=Array.from(new Uint8Array(digest)).map(function(b){
    return b.toString(16).padStart(2,"0")}).join("");
   return "info_hash："+hash+"\n磁力链接："+L.magnet(hash,v.name||v.file.name.replace(/\.torrent$/i,""));
  }
  if(!(v.hash||"").trim())return "请填40位十六进制info_hash，或选择.torrent文件。";
  return "磁力链接："+L.magnet(v.hash,v.name);
 }catch(e){return "出错："+e.message}
};

var _origRun=L.run;
L.run=function(v,H,lang){if(lang!=='en')return _origRun(v,H,lang);
return (async function(){

try{
 if(v.file){
  var bytes=await H.bytes(v.file);
  var info=L.extractInfo(bytes);
  var digest=await crypto.subtle.digest("SHA-1",info);
  var hash=Array.from(new Uint8Array(digest)).map(function(b){return b.toString(16).padStart(2,"0")}).join("");
  return "info_hash: "+hash+"\nMagnet link: "+L.magnet(hash,v.name||v.file.name.replace(/\.torrent$/i,""));
 }
 if(!(v.hash||"").trim())return "Enter a 40-character hex info_hash, or choose a .torrent file.";
 return "Magnet link: "+L.magnet(v.hash,v.name);
}catch(e){return "Error: "+e.message}

})();
};

if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
