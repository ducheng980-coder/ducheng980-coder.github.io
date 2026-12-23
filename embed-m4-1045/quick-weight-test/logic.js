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

L.run=function(v){var h=N(v.h),w=N(v.w);if(h<80||h>250||w<=0)return Z('请输入合理身高（cm）与体重（kg）','Enter valid height (cm) and weight (kg)');
 var std=(h-100)*0.9,bmi=w/Math.pow(h/100,2);
 var tag=bmi<18.5?Z('偏瘦','Underweight'):bmi<24?Z('正常','Normal'):bmi<28?Z('超重','Overweight'):Z('肥胖','Obese');
 return Z('标准体重约 ','Standard weight ~')+fmt(std)+' kg ('+fmt(std*0.9)+'-'+fmt(std*1.1)+' kg)\nBMI '+fmt(bmi)+' ('+tag+')'};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
