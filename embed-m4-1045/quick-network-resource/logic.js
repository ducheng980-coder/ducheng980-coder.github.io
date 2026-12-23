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

var D={dns:[['223.5.5.5 / 223.6.6.6','阿里公共 DNS','Alibaba public DNS'],
 ['119.29.29.29','腾讯 DNSPod','Tencent DNSPod'],['114.114.114.114','114DNS','114DNS'],
 ['8.8.8.8 / 8.8.4.4','Google 公共 DNS','Google Public DNS'],
 ['1.1.1.1 / 1.0.0.1','Cloudflare DNS','Cloudflare DNS'],['9.9.9.9','Quad9','Quad9']],
oss:[['https://<bucket>.oss-<region>.aliyuncs.com','阿里云 OSS 形态','Alibaba OSS pattern'],
 ['https://<bucket>.cos.<region>.myqcloud.com','腾讯云 COS 形态','Tencent COS pattern'],
 ['https://<bucket>.s3.<region>.amazonaws.com','AWS S3 形态','AWS S3 pattern'],
 ['https://storage.googleapis.com/<bucket>','Google Cloud Storage 形态','GCS pattern']]};
L.run=function(v){var rows=D[v.cat]||D.dns;var kw=S(v.kw).trim().toLowerCase();
 var out=rows.filter(function(r){return !kw||r.join(' ').toLowerCase().indexOf(kw)>=0});
 if(!out.length)return Z('没有匹配项','No match');
 return out.map(function(r){return r[0]+'  '+(CUR==='en'?r[2]:r[1])}).join('\n')};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
