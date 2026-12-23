(function(root){
"use strict";
var L={};

L.encode=function(url){
 return "thunder://"+btoa("AA"+(url||"").trim()+"ZZ");
};
L.decode=function(link){
 var s=(link||"").trim().replace(/^thunder:\/\//i,"");
 var raw=atob(s);
 return raw.replace(/^AA/,"").replace(/ZZ$/,"");
};
L.run=function(v){
 try{
  return v.mode==="enc"?"迅雷链接："+L.encode(v.url):"普通链接："+L.decode(v.url);
 }catch(e){return "链接格式不对，请检查后重试。"}
};

var _origRun=L.run;
L.run=function(v,H,lang){if(lang!=='en')return _origRun(v,H,lang);
return (async function(){

try{
 return v.mode==="enc"?"Thunder link: "+L.encode(v.url):"Normal link: "+L.decode(v.url);
}catch(e){return "Invalid link format; please check and try again."}

})();
};

if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
