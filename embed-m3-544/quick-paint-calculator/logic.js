(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;} function r2(n){return Math.round(n*100)/100;} function err(m){return {ok:false,error:m};}

function compute(input){input=input||{};var L=num(input.length),W=num(input.width),Hh=num(input.height);
 if(!(L>0&&W>0&&Hh>0))return err('empty_or_invalid_dimensions');
 var doors=Math.max(0,num(input.doors)||0),wins=Math.max(0,num(input.windows)||0);
 var doorArea=input.doorArea!=null?num(input.doorArea):1.89, winArea=input.windowArea!=null?num(input.windowArea):2.25;
 var coats=input.coats!=null?num(input.coats):2, primer=input.primerCoats!=null?num(input.primerCoats):1;
 var cov=input.coverage!=null?num(input.coverage):10;
 if(!(coats>=0&&primer>=0&&cov>0&&doorArea>=0&&winArea>=0))return err('invalid_options');
 var wall=2*(L+W)*Hh, ceil=input.ceiling?L*W:0, deduct=doors*doorArea+wins*winArea;
 var net=Math.max(0,wall+ceil-deduct);
 var top=net*coats/cov, pri=net*primer/cov;
 return {ok:true,wallArea:r2(wall),ceilingArea:r2(ceil),deduction:r2(deduct),netArea:r2(net),
  topcoatLitres:r2(top),primerLitres:r2(pri),totalLitres:r2(top+pri),
  topcoatCans5L:Math.ceil(top/5),primerCans5L:Math.ceil(pri/5)};}

var api={compute:compute}; if(typeof module!=='undefined'&&module.exports)module.exports=api; g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
