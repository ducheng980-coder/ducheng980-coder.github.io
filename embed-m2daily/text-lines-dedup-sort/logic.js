(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.DedupLogic=factory();})(typeof self!=='undefined'?self:this,function(){'use strict';

function naturalCompare(a,b){var ax=String(a).match(/\d+|\D+/g)||[],bx=String(b).match(/\d+|\D+/g)||[];
 for(var i=0;i<Math.min(ax.length,bx.length);i++){var x=ax[i],y=bx[i];
  if(/^\d+$/.test(x)&&/^\d+$/.test(y)){var d=Number(x)-Number(y);if(d)return d;if(x.length!==y.length)return x.length-y.length;}
  else if(x!==y)return x<y?-1:1;}
 return ax.length-bx.length;}
function process(text,opts){opts=opts||{};var lines=String(text||'').split(/\r?\n/);var before=lines.length;
 if(opts.trim)lines=lines.map(function(x){return x.trim();});
 if(opts.removeEmpty)lines=lines.filter(function(x){return x.trim()!=='';});
 var removed=0;
 if(opts.dedup){var seen={},out=[];lines.forEach(function(x){var k=opts.caseInsensitive?x.toLowerCase():x;if(seen[k]){removed++;}else{seen[k]=1;out.push(x);}});lines=out;}
 if(opts.sort==='asc'||opts.sort==='desc'){var cmp=opts.natural?naturalCompare:function(a,b){return a<b?-1:(a>b?1:0);};lines=lines.slice().sort(cmp);if(opts.sort==='desc')lines.reverse();}
 return{text:lines.join('\n'),lines:lines,before:before,after:lines.length,removedDuplicates:removed};}
return{process:process,run:process,naturalCompare:naturalCompare};

});
