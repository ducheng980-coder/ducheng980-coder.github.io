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

L.run=function(v){var s=cap(v.txt);
 var url=(s.match(/https?:\/\/[^\s'"]+/)||[])[0];if(!url)return Z('没找到 URL，请粘贴完整 curl 命令','No URL found; paste a full curl command');
 var method=(s.match(/-X\s+(\w+)/)||[])[1]||(/\s-d\s|\s--data/.test(s)?'POST':'GET');
 var headers={};var re=/-H\s+['"]([^:'"]+):\s*([^'"]+)['"]/g,m;
 while((m=re.exec(s)))headers[m[1]]=m[2];
 var data=(s.match(/(?:-d|--data(?:-raw)?)\s+'([^']*)'/)||s.match(/(?:-d|--data(?:-raw)?)\s+"([^"]*)"/)||[])[1]||'';
 if(v.lang==='python')return 'import requests\nr = requests.'+method.toLowerCase()+'('+JSON.stringify(url)+', headers='+JSON.stringify(headers)+(data?', data='+JSON.stringify(data):'')+')\nprint(r.text)';
 if(v.lang==='go')return 'req, _ := http.NewRequest('+JSON.stringify(method)+', '+JSON.stringify(url)+', strings.NewReader('+JSON.stringify(data)+'))\n'+Object.keys(headers).map(function(k){return 'req.Header.Set('+JSON.stringify(k)+', '+JSON.stringify(headers[k])+')'}).join('\n');
 return 'fetch('+JSON.stringify(url)+', {method:'+JSON.stringify(method)+', headers:'+JSON.stringify(headers)+(data?', body:'+JSON.stringify(data):'')+'}).then(r=>r.text()).then(console.log)'};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
