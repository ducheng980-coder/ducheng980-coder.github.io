(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.RuleTextLogic=factory();})(typeof self!=='undefined'?self:this,function(){'use strict';

function parseList(list){if(Array.isArray(list))return list.map(String).filter(function(x){return x.trim()!=='';});return String(list||'').split(/\r?\n/).map(function(x){return x.trim();}).filter(Boolean);}
function generate(template,list,count,rng){template=String(template||'');if(!template.trim())throw new Error('template required');count=Number(count);if(!Number.isInteger(count)||count<1||count>10000)throw new Error('count must be 1-10000');var names=parseList(list);rng=typeof rng==='function'?rng:Math.random;var out=[];
 for(var i=0;i<count;i++){var n=i+1;var line=template.replace(/\{([^{}]+)\}/g,function(m,key){key=key.trim();
  if(key==='n')return String(n);
  var pm=key.match(/^n:0*(\d+)$/);if(pm)return String(n).padStart(Number(pm[1]),'0');
  if(key==='name'||key==='item'||key==='list'){if(!names.length)throw new Error('name list required for {name}');return names[i%names.length];}
  var rm=key.match(/^rand:(-?\d+(?:\.\d+)?)-(-?\d+(?:\.\d+)?)$/);if(rm){var lo=Number(rm[1]),hi=Number(rm[2]);if(hi<lo)throw new Error('rand range invalid');if(Number.isInteger(lo)&&Number.isInteger(hi))return String(lo+Math.floor(rng()*(hi-lo+1)));return String(Math.round((lo+rng()*(hi-lo))*100)/100);}
  if(key==='rand')return String(Math.floor(rng()*100)+1);
  return m;});out.push(line);}
 return out;}
return{generate:generate,run:generate,parseList:parseList};

});
