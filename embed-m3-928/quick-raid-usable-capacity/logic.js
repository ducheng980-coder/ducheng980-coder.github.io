(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}function r2(n){return Math.round(n*100)/100;}function err(m){return{ok:false,error:m};}

function compute(i){i=i||{};var n=Math.round(num(i.drives)),s=num(i.size),lv=String(i.level);
 if(!(n>=1&&s>0))return err('invalid');
 var usable,fault;
 if(lv==='0'){if(n<2)return err('need_2');usable=n*s;fault=0;}
 else if(lv==='1'){if(n<2)return err('need_2');usable=s;fault=n-1;}
 else if(lv==='5'){if(n<3)return err('need_3');usable=(n-1)*s;fault=1;}
 else if(lv==='6'){if(n<4)return err('need_4');usable=(n-2)*s;fault=2;}
 else if(lv==='10'){if(n<4||n%2)return err('need_even_4');usable=n/2*s;fault=1;}
 else return err('invalid_level');
 return{ok:true,usableTB:r2(usable),faultTolerance:fault,efficiency:r2(usable/(n*s)*100),display:[
 ['可用容量','Usable capacity',r2(usable)+' TB',r2(usable)+' TB'],
 ['可容忍坏盘','Drive failures tolerated',fault+' 块(同组情形以阵列为准)',fault+' (depends on which drives fail)'],
 ['空间利用率','Space efficiency',r2(usable/(n*s)*100)+'%',r2(usable/(n*s)*100)+'%']]};}

var api={compute:compute};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
