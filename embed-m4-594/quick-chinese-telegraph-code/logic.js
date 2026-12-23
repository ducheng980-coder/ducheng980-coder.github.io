(function(root){
"use strict";
var L={};

L.info=function(ch){
 var code=ch.codePointAt(0);
 var utf8=Array.from(new TextEncoder().encode(ch)).map(function(b){
  return b.toString(16).toUpperCase().padStart(2,"0")}).join(" ");
 return {char:ch,unicode:"U+"+code.toString(16).toUpperCase().padStart(4,"0"),
  decimal:code,utf8:utf8};
};
L.run=function(v){
 var chars=Array.from((v.text||"").trim()).slice(0,50);
 if(!chars.length)return "请输入汉字。";
 return chars.map(function(ch){
  var i=L.info(ch);
  return i.char+"  Unicode "+i.unicode+"（十进制"+i.decimal+"）  UTF-8："+i.utf8;
 }).join("\n")+"\n\n注：中文电报码（四位数字）需完整码表，本工具无可靠数据源故不编造；"+
 "GB2312编码请用613号工具。";
};

var _origRun=L.run;
L.run=function(v,H,lang){if(lang!=='en')return _origRun(v,H,lang);
return (async function(){

var chars=Array.from((v.text||"").trim()).slice(0,50);
if(!chars.length)return "Please enter some characters.";
return chars.map(function(ch){
 var i=L.info(ch);
 return i.char+"  Unicode "+i.unicode+" (decimal "+i.decimal+")  UTF-8: "+i.utf8;
}).join("\n")+"\n\nNote: Chinese telegraph code (4-digit) needs a complete code table; this tool has no reliable data source and does not fabricate codes. For GB2312 codes use tool 613.";

})();
};

if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
