(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.LedgerLogic=factory();})(typeof self!=='undefined'?self:this,function(){'use strict';

function validateEntry(e){e=e||{};if(!/^\d{4}-\d{2}-\d{2}$/.test(String(e.date||'')))throw new Error('date required');if(e.type!=='income'&&e.type!=='expense')throw new Error('type invalid');var amount=Number(e.amount);if(!isFinite(amount)||amount<=0)throw new Error('amount must be positive');var category=String(e.category||'').trim()||'其他';return{date:String(e.date),type:e.type,category:category,amount:Math.round(amount*100)/100,note:String(e.note||'')};}
function summarize(entries,month){var income=0,expense=0,count=0,byCategory={};
 (entries||[]).forEach(function(raw){var e;try{e=validateEntry(raw);}catch(err){return;}if(month&&e.date.slice(0,7)!==month)return;count++;
  if(e.type==='income')income+=e.amount;else expense+=e.amount;
  if(!byCategory[e.category])byCategory[e.category]={income:0,expense:0};
  byCategory[e.category][e.type]+=e.amount;});
 return{income:income,expense:expense,balance:income-expense,count:count,byCategory:byCategory};}
function csvCell(v){v=String(v===null||v===undefined?'':v);return /[",\r\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v;}
function toCSV(entries){var lines=['date,type,category,amount,note'];(entries||[]).forEach(function(e){lines.push([e.date,e.type,e.category,e.amount,e.note||''].map(csvCell).join(','));});return lines.join('\r\n');}
return{summarize:summarize,validateEntry:validateEntry,toCSV:toCSV,run:summarize};

});
