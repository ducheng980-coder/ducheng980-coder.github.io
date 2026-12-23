(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}function r2(n){return Math.round(n*100)/100;}function err(m){return{ok:false,error:m};}

function compute(i){i=i||{};var p1=num(i.baseline)/100,d=num(i.lift)/100,p2=p1+d;
 if(!(p1>0&&p1<1&&d>0&&p2<1))return err('invalid');
 var n=Math.pow(1.96+0.84,2)*(p1*(1-p1)+p2*(1-p2))/(d*d);
 return{ok:true,perGroup:Math.ceil(n),total:Math.ceil(n)*2,display:[
 ['每组样本量','Sample size per group',Math.ceil(n)+' 人',Math.ceil(n)+' users'],
 ['两组合计','Total both groups',(Math.ceil(n)*2)+' 人',(Math.ceil(n)*2)+' users'],
 ['目标转化率','Target conversion',r2(p2*100)+'%',r2(p2*100)+'%']]};}

var api={compute:compute};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
