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

L.run=function(v){var x=N(v.amount,NaN);
 if(v.type==='divorce')return Z('离婚案件每件交纳 50-300 元（涉及财产分割另按标的计算），以法院通知为准。',
  'Divorce cases: CNY 50-300 per case; property division charged separately. Follow the court notice.');
 if(v.type==='admin')return Z('行政案件一般每件 50 元（商标/专利/海事等 100 元），以法院通知为准。',
  'Administrative cases: usually CNY 50 per case (100 for trademark/patent/maritime). Follow the court notice.');
 if(!(x>0))return Z('请输入诉讼标的额','Enter the claim amount');
 var tiers=[[10000,0,50],[100000,0.025,0],[200000,0.02,0],[500000,0.015,0],
  [1000000,0.01,0],[2000000,0.009,0],[5000000,0.008,0],[10000000,0.007,0],
  [20000000,0.006,0],[Infinity,0.005,0]];
 var fee,prev=0;
 if(x<=10000)fee=50;
 else{fee=50;var bounds=[10000,100000,200000,500000,1000000,2000000,5000000,10000000,20000000];
  var rates=[0.025,0.02,0.015,0.01,0.009,0.008,0.007,0.006,0.005];
  for(var i=0;i<bounds.length;i++){var lo=bounds[i];
   var hi=i+1<bounds.length?bounds[i+1]:Infinity;
   if(x>lo)fee+=(Math.min(x,hi)-lo)*rates[i]}}
 return Z('标的额 ','Claim ')+fmt(x)+Z(' 元\n案件受理费估算 ',' CNY\nEstimated filing fee ')+fmt(fee)+Z(' 元\n',' CNY\n')+
  Z('按《诉讼费用交纳办法》财产案件分段累计估算，不含保全/鉴定等其他费用，最终以法院缴费通知为准。',
    'Tiered estimate per the court-fee rules; excludes preservation/appraisal fees. Court notice prevails.')};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
