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

L.run=function(v){var h=N(v.height,NaN),w=N(v.weight,NaN),age=N(v.age,NaN);
 if(!(h>50&&h<250)||!(w>20&&w<400)||!(age>=0&&age<=120))
  return Z('请填写合理的身高/体重/年龄','Enter plausible height/weight/age');
 var m=h/100,bmi=w/(m*m);
 var cat=bmi<18.5?Z('偏瘦','Underweight'):bmi<24?Z('正常','Normal'):bmi<28?Z('超重','Overweight'):Z('肥胖','Obese');
 var bmr=10*w+6.25*h-5*age+(v.sex==='f'?-161:5);
 return 'BMI '+fmt(bmi)+' ('+cat+')\n'+
  Z('健康体重范围 ','Healthy weight range ')+fmt(18.5*m*m)+' - '+fmt(23.9*m*m)+' kg\n'+
  Z('基础代谢 BMR 约 ','BMR about ')+fmt(bmr)+' kcal/'+Z('天','day')+'\n'+
  Z('仅供参考，不构成医疗建议。','Reference only, not medical advice.')};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
