(function(root){
"use strict";
var L={};

L.parse=function(text){
 var items=[],totalLine=null;
 (text||"").split(/\n+/).forEach(function(line){
  var m=line.match(/(.+?)[\s:：]*(-?\d+(?:\.\d+)?)\s*元/);
  if(!m)return;
  var name=m[1].trim(),amount=parseFloat(m[2]);
  if(/合计|总计|应缴|总费用/.test(name))totalLine=amount;
  else items.push({name:name,amount:amount});
 });
 var sum=items.reduce(function(a,x){return a+x.amount},0);
 return {items:items,sum:Math.round(sum*100)/100,totalLine:totalLine};
};
L.run=function(v){
 var r=L.parse(v.text);
 if(!r.items.length)return "没解析到金额行。请粘贴带「XX费 12.50元」格式的账单文本。";
 var out="费用明细：\n"+r.items.map(function(x){return "  "+x.name+"："+x.amount.toFixed(2)+"元"}).join("\n")+
  "\n明细合计："+r.sum.toFixed(2)+"元";
 if(r.totalLine!==null){
  out+="\n账单标注合计："+r.totalLine.toFixed(2)+"元"+
   (Math.abs(r.totalLine-r.sum)<0.01?"（与明细一致 ✓）":"（与明细相差"+(r.totalLine-r.sum).toFixed(2)+"元，请核对）");
 }
 return out+"\n\n注：本地文本解析，不连接运营商；查实时话费请用运营商官方App。";
};

var _origRun=L.run;
L.run=function(v,H,lang){if(lang!=='en')return _origRun(v,H,lang);
return (async function(){

var items=[],totalLine=null;
(v.text||"").split(/\n+/).forEach(function(line){
 var m=line.match(/(.+?)[\s:]*(-?\d+(?:\.\d+)?)\s*(?:CNY|yuan|¥|\$)?\s*$/i);
 if(!m)return;
 var name=m[1].trim(),amount=parseFloat(m[2]);
 if(/total/i.test(name))totalLine=amount; else items.push({name:name,amount:amount});
});
if(!items.length)return "No amount lines parsed. Paste bill text like \"Monthly fee 39.00 CNY\", one item per line.";
var sum=Math.round(items.reduce(function(a,x){return a+x.amount},0)*100)/100;
var out="Itemized charges:\n"+items.map(function(x){return "  "+x.name+": "+x.amount.toFixed(2)+" CNY"}).join("\n")+
 "\nItems total: "+sum.toFixed(2)+" CNY";
if(totalLine!==null){
 out+="\nStated total: "+totalLine.toFixed(2)+" CNY"+
  (Math.abs(totalLine-sum)<0.01?" (matches the items)":" (differs from items by "+(totalLine-sum).toFixed(2)+" CNY, please check)");
}
return out+"\n\nNote: local text parsing only, no carrier connection; check live charges in your carrier's official app.";

})();
};

if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
