(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}function r2(n){return Math.round(n*100)/100;}function err(m){return{ok:false,error:m};}

function compute(i){i=i||{};var d=num(i.demand),s=num(i.sigma),l=num(i.lead),z={'90':1.28,'95':1.65,'99':2.33}[String(i.service)],stock=num(i.stock);
 if(!(d>0&&s>=0&&l>0&&z&&stock>=0))return err('invalid');
 var safety=z*s*Math.sqrt(l),reorder=d*l+safety,cover=stock/d;
 return{ok:true,safetyStock:r2(safety),reorderPoint:r2(reorder),daysCover:r2(cover),display:[
 ['安全库存','Safety stock',r2(safety)+' 件',r2(safety)+' units'],
 ['订货点','Reorder point',r2(reorder)+' 件',r2(reorder)+' units'],
 ['当前库存可用天数','Days of cover',r2(cover)+' 天',r2(cover)+' days'],
 ['是否已到订货点','At reorder point?',stock<=reorder?'是，建议补货':'否',stock<=reorder?'Yes, reorder suggested':'No']]};}

var api={compute:compute};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
