(function(root){
"use strict";
var L={};

L.shingles=function(text,n){
 var clean=(text||"").replace(/\s+/g,"");
 var set=new Set();
 for(var i=0;i+n<=clean.length;i++)set.add(clean.substr(i,n));
 return set;
};
L.compare=function(a,b){
 var sa=L.shingles(a,4),sb=L.shingles(b,4);
 var inter=0,samples=[];
 sa.forEach(function(s){if(sb.has(s)){inter++;if(samples.length<8)samples.push(s)}});
 var union=new Set([...sa,...sb]).size;
 return {jaccard:union?inter/union:0,overlapA:sa.size?inter/sa.size:0,
  overlapB:sb.size?inter/sb.size:0,samples:samples};
};
L.run=function(v){
 var r=L.compare(v.a,v.b);
 return "相似度（Jaccard）："+(r.jaccard*100).toFixed(1)+"%"+
  "\n文本A被B覆盖："+(r.overlapA*100).toFixed(1)+"%"+
  "\n文本B被A覆盖："+(r.overlapB*100).toFixed(1)+"%"+
  (r.samples.length?"\n重复片段示例："+r.samples.join("、"):"")+
  "\n\n注：按4字片段重合估算，适合自查改稿重复度，不等同于平台查重判定。";
};

var _origRun=L.run;
L.run=function(v,H,lang){if(lang!=='en')return _origRun(v,H,lang);
return (async function(){

var r=L.compare(v.a,v.b);
return "Similarity (Jaccard): "+(r.jaccard*100).toFixed(1)+"%"+
 "\nText A covered by B: "+(r.overlapA*100).toFixed(1)+"%"+
 "\nText B covered by A: "+(r.overlapB*100).toFixed(1)+"%"+
 (r.samples.length?"\nSample overlapping fragments: "+r.samples.join(", "):"")+
 "\n\nNote: estimated from 4-character fragment overlap, for self-checking rewrites; not equivalent to platform plagiarism checks.";

})();
};

if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
