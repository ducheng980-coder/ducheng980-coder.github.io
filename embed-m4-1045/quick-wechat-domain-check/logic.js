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

L.run=function(v){var d=S(v.domain).trim().toLowerCase().replace(/^https?:\/\//,'').split('/')[0];
 if(!/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(d))return Z('域名格式不对，如 example.com','Invalid domain format, e.g. example.com');
 var warn=[];if(/\.(top|xyz|click|buzz|work)$/.test(d))warn.push(Z('后缀常被滥用，分享前更要实测','TLD often abused; test before sharing'));
 if(d.split('.').length>3)warn.push(Z('子域名层级较深','Deep subdomain chain'));
 if(/-/.test(d))warn.push(Z('含连字符，注意仿冒观感','Contains hyphen; watch look-alike risk'));
 return Z('域名：','Domain: ')+d+'\n'+(warn.length?warn.join('\n'):Z('格式正常，未见明显风险特征','Format OK, no obvious risk signals'))+'\n'+Z('注意：是否被微信拦截只能在微信内实测打开，本工具不冒充官方查询。','Note: only opening it inside WeChat confirms blocking; this is not an official lookup.')};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
