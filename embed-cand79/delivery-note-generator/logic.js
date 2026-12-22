(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.DeliveryLogic=factory();})(typeof self!=='undefined'?self:this,function(){'use strict';
function build(text){var items=[];
 var lines=String(text).split(/\n/).map(function(s){return s.trim();}).filter(Boolean);
 if(!lines.length)return{error:'empty'};
 for(var i=0;i<lines.length;i++){
  var m=/^(.+?)\s+(\d+(?:\.\d+)?)\s+(\d+(?:\.\d+)?)$/.exec(lines[i]);
  if(!m)return{error:'bad-line',line:lines[i]};
  var qty=+m[2],price=+m[3];
  items.push({name:m[1].trim(),qty:qty,price:price,amount:Math.round(qty*price*100)/100});}
 var total=Math.round(items.reduce(function(s,it){return s+it.amount;},0)*100)/100;
 return{items:items,total:total};}
return{build:build};
});
