(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.DaysLogic=factory();})(typeof self!=='undefined'?self:this,function(){'use strict';
function parseDate(s){if(!/^\d{4}-\d{2}-\d{2}$/.test(String(s)))return null;
 var p=String(s).split('-').map(Number);var d=new Date(Date.UTC(p[0],p[1]-1,p[2]));
 if(d.getUTCFullYear()!==p[0]||d.getUTCMonth()!==p[1]-1||d.getUTCDate()!==p[2])return null;return d;}
function diffDays(dateStr,today){var d=parseDate(dateStr);if(!d)return null;
 var t=new Date(Date.UTC(today.getFullYear(),today.getMonth(),today.getDate()));
 return Math.round((d-t)/86400000);}
function sortItems(items,today){return items.map(function(x){return{name:x.name,date:x.date,diff:diffDays(x.date,today)};})
 .filter(function(x){return x.diff!==null;})
 .sort(function(a,b){var ka=a.diff>=0?a.diff:1e9-a.diff,kb=b.diff>=0?b.diff:1e9-b.diff;return ka-kb;});}
return{parseDate:parseDate,diffDays:diffDays,sortItems:sortItems};
});
