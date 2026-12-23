(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;} function r2(n){return Math.round(n*100)/100;} function err(m){return {ok:false,error:m};}

function compute(input){input=input||{};var criteria=input.criteria,products=input.products;
 if(!Array.isArray(criteria)&&input.criteriaText){criteria=String(input.criteriaText).split(/\n+/).filter(function(l){return l.trim();}).map(function(l){
  var p=l.split(/[:：]/);return {name:(p[0]||'').trim(),weight:num(p[1])};});}
 if(!Array.isArray(products)&&input.productsText){products=String(input.productsText).split(/\n+/).filter(function(l){return l.trim();}).map(function(l){
  var i=l.indexOf(':');if(i<0)i=l.indexOf('：');
  return {name:i>=0?l.slice(0,i).trim():'',scores:(i>=0?l.slice(i+1):l).split(/[,，]/).map(function(s){return num(s.trim());})};});}
 if(!Array.isArray(criteria)||!criteria.length||!Array.isArray(products)||!products.length)return err('empty');
 var totalW=criteria.reduce(function(a,c){return a+(num(c.weight)>0?num(c.weight):0);},0);
 if(!(totalW>0))return err('invalid_weights');
 var crit=criteria.map(function(c){return {name:String(c.name||''),weight:num(c.weight),normalized:r2(num(c.weight)/totalW*100)};});
 var ranked=[];
 for(var i=0;i<products.length;i++){var sc=products[i].scores||[];
  if(sc.length!==criteria.length||sc.some(function(v){return !isFinite(num(v))||num(v)<0||num(v)>10;}))return err('score_mismatch_or_range');
  var total=sc.reduce(function(a,v,j){return a+num(v)*num(criteria[j].weight);},0)/totalW;
  ranked.push({name:String(products[i].name||''),scores:sc.map(num),total:r2(total)});}
 ranked.sort(function(a,b){return b.total-a.total;});
 ranked.forEach(function(x,i){x.rank=i+1;});
 return {ok:true,criteria:crit,ranked:ranked,winner:ranked[0].name};}

var api={compute:compute}; if(typeof module!=='undefined'&&module.exports)module.exports=api; g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
