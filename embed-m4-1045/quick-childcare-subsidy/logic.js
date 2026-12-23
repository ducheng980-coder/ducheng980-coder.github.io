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

L.run=function(v){var m=S(v.birth).trim().match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
 if(!m)return Z('请输入 yyyy-mm-dd 格式日期','Enter a date as yyyy-mm-dd');
 var count=Math.floor(N(v.count,1));
 if(count<1||count>10)return Z('孩子数范围 1-10','Children range 1-10');
 var birth=new Date(Date.UTC(+m[1],+m[2]-1,+m[3]));
 var start=new Date(Math.max(birth.getTime(),Date.UTC(2025,0,1)));
 var end=new Date(Date.UTC(+m[1]+3,+m[2]-1,+m[3]));
 var months=Math.max(0,(end.getUTCFullYear()-start.getUTCFullYear())*12+
  (end.getUTCMonth()-start.getUTCMonth())+(end.getUTCDate()>=start.getUTCDate()?0:-1));
 months=Math.min(36,months);
 var per=months*300;
 return Z('可计补贴月数约 ','Eligible months about ')+months+Z(' 个月\n','\n')+
  Z('每孩补贴约 ','Per child about CNY ')+per+Z(' 元\n','\n')+
  Z('合计（','Total for ')+count+Z(' 个孩子）约 ',' children about CNY ')+per*count+Z(' 元\n','\n')+
  Z('按 2025 年起每孩每年 3600 元、发至 3 周岁估算；申领条件与金额以当地官方通知为准。',
    'Estimated at CNY 3,600/year from 2025 until age 3; local official rules prevail.')};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
