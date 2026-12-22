(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.SkuLogic=factory();})(typeof self!=='undefined'?self:this,function(){'use strict';
function parse(text){var groups=[];
 String(text).split(/\n/).forEach(function(line){line=line.trim();if(!line)return;
  var i=line.search(/[:：]/);var vals=(i<0?line:line.slice(i+1)).split(/[,，]/).map(function(s){return s.trim();}).filter(Boolean);
  if(vals.length)groups.push(vals);});
 return groups;}
function generate(text){var groups=parse(text);
 if(!groups.length)return{error:'empty'};
 var total=groups.reduce(function(s,g){return s*g.length;},1);
 if(total>5000)return{error:'too-many',total:total};
 var combos=[[]];
 groups.forEach(function(g){var next=[];combos.forEach(function(c){g.forEach(function(v){next.push(c.concat([v]));});});combos=next;});
 return{combos:combos,groups:groups};}
return{generate:generate,parse:parse};
});
