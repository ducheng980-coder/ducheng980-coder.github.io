(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.QuoteLogic=factory();})(typeof self!=='undefined'?self:this,function(){'use strict';

function calcQuote(items,taxRate){if(!Array.isArray(items)||!items.length)throw new Error('items required');taxRate=Number(taxRate);if(!isFinite(taxRate)||taxRate<0||taxRate>100)throw new Error('tax rate must be 0-100');
 var lines=items.map(function(it){var qty=Number(it.qty),price=Number(it.price);if(!isFinite(qty)||qty<=0)throw new Error('qty must be positive');if(!isFinite(price)||price<0)throw new Error('price invalid');
  return{name:String(it.name||''),qty:qty,price:price,amount:Math.round(qty*price*100)/100};});
 var subtotal=Math.round(lines.reduce(function(s,l){return s+l.amount;},0)*100)/100;
 var tax=Math.round(subtotal*taxRate)/100;
 return{lines:lines,subtotal:subtotal,tax:tax,total:Math.round((subtotal+tax)*100)/100};}
return{calcQuote:calcQuote,run:calcQuote};

});
