(function(root){
"use strict";
var L={};

L.calc=function(kwh,p1,t1,p2,t2,p3){
 kwh=Math.max(0,+kwh||0);t1=Math.max(0,+t1||0);t2=Math.max(t1,+t2||0);
 var a=Math.min(kwh,t1),b=Math.min(Math.max(kwh-t1,0),t2-t1),c=Math.max(kwh-t2,0);
 var rows=[{tier:1,kwh:a,price:+p1||0,cost:a*(+p1||0)},
           {tier:2,kwh:b,price:+p2||0,cost:b*(+p2||0)},
           {tier:3,kwh:c,price:+p3||0,cost:c*(+p3||0)}];
 return {rows:rows,total:rows.reduce(function(s,r){return s+r.cost},0)};
};
L.run=function(v){
 var r=L.calc(v.kwh,v.p1,v.t1,v.p2,v.t2,v.p3);
 return r.rows.filter(function(x){return x.kwh>0}).map(function(x){
  return "第"+x.tier+"档："+x.kwh+"度 × "+x.price+"元 = "+x.cost.toFixed(2)+"元"}).join("\n")+
  "\n合计电费约："+r.total.toFixed(2)+"元\n\n注：阶梯标准各地不同（按月/按年累计），请按当地供电公司标准填档位。";
};

var _origRun=L.run;
L.run=function(v,H,lang){if(lang!=='en')return _origRun(v,H,lang);
return (async function(){

var r=L.calc(v.kwh,v.p1,v.t1,v.p2,v.t2,v.p3);
return r.rows.filter(function(x){return x.kwh>0}).map(function(x){
 return "Tier "+x.tier+": "+x.kwh+" kWh x "+x.price+" CNY = "+x.cost.toFixed(2)+" CNY"}).join("\n")+
 "\nTotal electricity cost about: "+r.total.toFixed(2)+" CNY\n\nNote: tier thresholds vary by region (monthly or yearly); fill in your local power company's tiers.";

})();
};

if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
