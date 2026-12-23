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

L.run=function(v){var s=cap(v.css);if(!s.trim())return Z('请粘贴 iconfont CSS','Paste iconfont CSS');
 var re=/\.([A-Za-z0-9_-]+):{1,2}before\s*\{[^}]*content\s*:\s*["']\\([0-9a-fA-F]+)["']/g;
 var out=[],m;
 while((m=re.exec(s))!==null){var cp=parseInt(m[2],16);
  out.push(m[1]+'  U+'+cp.toString(16).toUpperCase()+'  \\'+m[2].toLowerCase()+'  '+String.fromCodePoint(cp))}
 if(!out.length)return Z('没解析到图标，确认粘贴的是 iconfont.css 内容','No icons parsed; check the pasted CSS');
 return Z('共 ','Total ')+out.length+Z(' 个图标\n',' icons\n')+out.join('\n')};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
