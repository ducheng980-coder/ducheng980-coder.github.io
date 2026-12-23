(function(root){
"use strict";
var L={},CUR='zh';
function Z(a,b){return CUR==='en'?b:a}
function S(v){return v==null?'':String(v)}
function N(v,d){var x=parseFloat(v);return isFinite(x)?x:(d===undefined?0:d)}
function fmt(x){if(!isFinite(x))return String(x);var r=Math.round(x*1e6)/1e6;return String(r)}
function lines(s){return S(s).split(/\r?\n/)}
function esc(s){return S(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function needFile(f){if(!f)throw new Error(Z('请先选择文件','Please choose a file first'))}
function cap(s,n){s=S(s);if(s.length>(n||200000))throw new Error(Z('输入过长，上限 '+(n||200000)+' 字符','Input too long, limit '+(n||200000)+' chars'));return s}

L.run=function(v){var h=N(v.height,NaN),w=N(v.weight,NaN),week=N(v.week,NaN);
 if(!(h>100&&h<220)||!(w>30&&w<200)||!(week>=1&&week<=42))
  return Z('请填写合理的身高/孕前体重/孕周','Enter plausible height/weight/week');
 var m=h/100,bmi=w/(m*m),lo,hi,cat;
 if(bmi<18.5){lo=12.5;hi=18;cat=Z('偏瘦','Underweight')}
 else if(bmi<25){lo=11.5;hi=16;cat=Z('正常','Normal')}
 else if(bmi<30){lo=7;hi=11.5;cat=Z('超重','Overweight')}
 else{lo=5;hi=9;cat=Z('肥胖','Obese')}
 var frac=week<=13?week/13*0.15:0.15+(week-13)/27*0.85;
 return Z('孕前 BMI ','Pre-pregnancy BMI ')+fmt(bmi)+' ('+cat+')\n'+
  Z('全孕期建议增重 ','Suggested total gain ')+lo+' - '+hi+' kg\n'+
  Z('第 ','Week ')+fmt(week)+Z(' 周参考已增重约 ',' reference gain about ')+
  fmt(lo*frac)+' - '+fmt(hi*frac)+' kg\n'+
  Z('单胎参考范围，产检请遵医嘱。','Singleton reference ranges; follow your clinician.')};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
