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

L.run=function(v){var volt=N(v.volt,NaN),ah=N(v.ah,NaN),count=N(v.count,NaN),load=N(v.load,NaN),eff=N(v.eff,NaN),dod=N(v.dod,NaN);
 if(!isFinite(volt)||volt<=0||!isFinite(ah)||ah<=0||!isFinite(count)||count<1||!isFinite(load)||load<=0||eff<=0||eff>100||dod<=0||dod>100)
  return Z('电压、容量、负载大于 0，效率和放电深度在 0-100%','Positive voltage, capacity and load; efficiency and DoD within 0-100%');
 var hours=volt*ah*count*(dod/100)*(eff/100)/load;
 return Z('续航约 ','Runtime: ')+fmt(Math.round(hours*100)/100)+Z(' 小时',' hours')+
  ' ('+fmt(Math.round(hours*60))+Z(' 分钟）',' minutes)')};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
