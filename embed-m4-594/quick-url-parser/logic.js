(function(root){
"use strict";
var L={};

L.parse=function(s){
 var u=new URL((s||"").trim());
 var params={};
 u.searchParams.forEach(function(val,k){params[k]=val});
 return {href:u.href,protocol:u.protocol,host:u.hostname,port:u.port||"(默认)",
  path:u.pathname,params:params,hash:u.hash,origin:u.origin};
};
L.run=function(v){
 try{var r=L.parse(v.url)}catch(e){return "URL格式不对，请带上 https:// 等协议头再试。"}
 var lines=["完整地址："+r.href,"协议："+r.protocol,"主机："+r.host,"端口："+r.port,"路径："+r.path,
  "锚点："+(r.hash||"(无)"),"来源 Origin："+r.origin,"","查询参数："];
 var ks=Object.keys(r.params);
 lines.push(ks.length?ks.map(function(k){return "  "+k+" = "+r.params[k]}).join("\n"):"  (无)");
 lines.push("","JSON："+JSON.stringify(r,null,2));
 return lines.join("\n");
};

var _origRun=L.run;
L.run=function(v,H,lang){if(lang!=='en')return _origRun(v,H,lang);
return (async function(){

var r; try{r=L.parse(v.url)}catch(e){return "Invalid URL. Include a scheme such as https:// and try again."}
var lines=["Full URL: "+r.href,"Protocol: "+r.protocol,"Host: "+r.host,"Port: "+(r.port==="(默认)"?"(default)":r.port),
"Path: "+r.path,"Fragment: "+(r.hash||"(none)"),"Origin: "+r.origin,"","Query parameters:"];
var ks=Object.keys(r.params);
lines.push(ks.length?ks.map(function(k){return "  "+k+" = "+r.params[k]}).join("\n"):"  (none)");
var jr=Object.assign({},r); if(jr.port==="(默认)")jr.port="(default)";
lines.push("","JSON: "+JSON.stringify(jr,null,2));
return lines.join("\n");

})();
};

if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
