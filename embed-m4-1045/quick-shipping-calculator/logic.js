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

L.run=function(v){
 var w=N(v.w,NaN),l=N(v.l,NaN),wd=N(v.wd,NaN),h=N(v.h,NaN);
 var div=N(v.div,6000),firstKg=N(v.firstKg,NaN);
 var firstPrice=N(v.firstPrice,NaN),addPrice=N(v.addPrice,NaN);
 if(![w,l,wd,h,firstKg,firstPrice,addPrice].every(isFinite)||
    w<=0||l<=0||wd<=0||h<=0||firstKg<=0||firstPrice<0||addPrice<0)
  return Z('请填写正确的重量、尺寸与价格（重量尺寸须大于 0）',
           'Enter valid weight, dimensions and prices (weight/dimensions must be > 0)');
 var vol=l*wd*h/div;
 var chargeable=Math.max(w,vol);
 var billed=Math.ceil(chargeable);
 var fee=firstPrice+Math.max(0,billed-firstKg)*addPrice;
 return Z('实际重量：','Actual weight: ')+fmt(w)+' kg\n'+
  Z('体积重量：','Volumetric weight: ')+fmt(Math.round(vol*100)/100)+' kg'+
  Z('（',' (')+fmt(l)+'x'+fmt(wd)+'x'+fmt(h)+'/'+fmt(div)+Z('）',')')+'\n'+
  Z('计费重量：','Chargeable weight: ')+billed+' kg'+
  Z('（取大并向上取整）',' (max, rounded up)')+'\n'+
  Z('运费：¥','Shipping fee: CNY ')+fmt(Math.round(fee*100)/100)};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
