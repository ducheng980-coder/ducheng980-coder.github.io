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

L.run=function(v){var mah=N(v.mah,NaN),volt=N(v.volt,NaN),eff=N(v.eff,NaN),phone=N(v.phone,NaN);
 if(!isFinite(mah)||mah<=0||!isFinite(volt)||volt<=0||!isFinite(eff)||eff<=0||eff>100)
  return Z('容量、电压大于 0，效率 0-100%','Capacity and voltage positive; efficiency 0-100%');
 var nominal=mah*volt/1000,usable=nominal*eff/100;
 var out=Z('标称电量 ','Nominal energy: ')+fmt(Math.round(nominal*100)/100)+' Wh\n'+
  Z('实际可用约 ','Usable energy: ')+fmt(Math.round(usable*100)/100)+' Wh\n'+
  Z('5V 输出约 ','At 5V output: ')+fmt(Math.round(usable/5*1000))+' mAh';
 if(isFinite(phone)&&phone>0)out+='\n'+Z('约可充手机 ','Phone charges: ')+fmt(Math.round(usable/5*1000/phone*100)/100)+Z(' 次（估算）',' (estimate)');
 return out};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
