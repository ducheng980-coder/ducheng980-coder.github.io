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

function b64e(s){return btoa(unescape(encodeURIComponent(s))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function b64d(s){s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return decodeURIComponent(escape(atob(s)))}
L.run=function(v){var s=S(v.url).trim();if(!s)return Z('请输入网址或短码','Enter a URL or short code');
 if(v.mode==='dec'){try{return b64d(s.split('#').pop())}catch(e){return Z('短码无法还原','Cannot restore this code')}}
 if(!/^https?:\/\//i.test(s))return Z('网址要以 http:// 或 https:// 开头','URL must start with http:// or https://');
 var code=b64e(s);return Z('短码：','Short code: ')+code+'\n'+Z('分享形式（把本页地址换成你的站点）：','Share form (use your own site): ')+'https://your.site/s#'+code+'\n'+Z('原长 ','Original length ')+s.length+Z(' 字符',' chars')};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
