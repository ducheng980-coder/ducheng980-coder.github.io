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

var D={vscode:[['Ctrl+P','快速打开文件','Quick open file'],['Ctrl+Shift+P','命令面板','Command palette'],
 ['Ctrl+/','注释/取消注释','Toggle comment'],['Alt+↑/↓','上下移动行','Move line up/down'],
 ['Ctrl+D','选中下一个相同词','Select next occurrence'],['Ctrl+`','打开终端','Toggle terminal'],
 ['Shift+Alt+F','格式化文档','Format document'],['Ctrl+B','开关侧边栏','Toggle sidebar']],
chrome:[['Ctrl+T','新建标签页','New tab'],['Ctrl+Shift+T','恢复关闭的标签页','Reopen closed tab'],
 ['Ctrl+L','聚焦地址栏','Focus address bar'],['F12','开发者工具','DevTools'],
 ['Ctrl+Shift+I','开发者工具','DevTools'],['Ctrl+R','刷新','Reload'],
 ['Ctrl+Shift+R','强制刷新','Hard reload'],['Ctrl+W','关闭标签页','Close tab']],
sublime:[['Ctrl+P','快速打开文件','Quick open file'],['Ctrl+Shift+P','命令面板','Command palette'],
 ['Ctrl+/','注释/取消注释','Toggle comment'],['Ctrl+D','选中下一个相同词','Select next occurrence'],
 ['Ctrl+Shift+D','复制当前行','Duplicate line'],['Alt+F3','选中全部相同词','Select all occurrences']]};
L.run=function(v){var rows=D[v.app]||D.vscode;var kw=S(v.kw).trim().toLowerCase();
 var out=rows.filter(function(r){return !kw||r.join(' ').toLowerCase().indexOf(kw)>=0});
 if(!out.length)return Z('没有匹配的快捷键','No matching shortcut');
 return out.map(function(r){return r[0]+'  '+(CUR==='en'?r[2]:r[1])}).join('\n')};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
