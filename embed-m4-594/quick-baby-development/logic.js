(function(root){
"use strict";
var L={};

// WHO 0-24月身高(cm)/体重(kg)中位数近似值，每3个月一档
L.TABLE={boy:[[49.9,3.3],[61.4,6.4],[67.6,7.9],[72.0,8.9],[75.7,9.6],[79.1,10.2],[82.3,10.9],[85.1,11.5],[87.8,12.2]],
 girl:[[49.1,3.2],[59.8,5.8],[65.7,7.3],[70.1,8.2],[74.0,8.9],[77.5,9.5],[80.7,10.2],[83.7,10.8],[86.4,11.5]]};
L.lookup=function(month,sex){
 month=Math.max(0,Math.min(24,+month||0));
 var t=L.TABLE[sex]||L.TABLE.boy;
 var idx=month/3,lo=Math.floor(idx),hi=Math.min(8,lo+1),f=idx-lo;
 var lerp=function(a,b){return a+(b-a)*f};
 return {height:lerp(t[lo][0],t[hi][0]),weight:lerp(t[lo][1],t[hi][1])};
};
L.run=function(v){
 var r=L.lookup(v.month,v.sex);
 return v.month+"月龄"+(v.sex==="boy"?"男宝":"女宝")+"参考中位数（WHO标准近似）：\n身高约"+r.height.toFixed(1)+
  "cm\n体重约"+r.weight.toFixed(1)+"kg\n\n每个宝宝发育节奏不同，偏离中位数不等于异常；"+
  "如有担忧请咨询儿科医生，本工具不作医疗判断。";
};

var _origRun=L.run;
L.run=function(v,H,lang){if(lang!=='en')return _origRun(v,H,lang);
return (async function(){

var r=L.lookup(v.month,v.sex);
return v.month+" months, "+(v.sex==="boy"?"boy":"girl")+", reference median (approx. WHO standards):\nHeight about "+r.height.toFixed(1)+
 " cm\nWeight about "+r.weight.toFixed(1)+" kg\n\nEvery baby develops at a different pace; being off the median does not mean abnormal."+
 " If worried, consult a pediatrician; this tool makes no medical judgment.";

})();
};

if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
