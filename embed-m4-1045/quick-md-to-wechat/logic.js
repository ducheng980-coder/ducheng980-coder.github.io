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
 if(!s.trim())return Z('请粘贴 Markdown 文本','Please paste Markdown text');
 var color={green:'#0f766e',black:'#222222',orange:'#ea580c'}[S(v.theme)]||'#0f766e';
 function inline(t){
  t=esc(t);
  var codes=[];
  t=t.replace(/`([^`]+)`/g,function(m,c){codes.push(c);
   return '\u0001'+(codes.length-1)+'\u0002'});
  t=t.replace(/!\[([^\]]*)\]\(([^)]+)\)/g,
   '<img src="$2" alt="$1" style="max-width:100%;border-radius:6px">');
  t=t.replace(/\[([^\]]+)\]\(([^)]+)\)/g,
   '<a href="$2" style="color:'+color+';text-decoration:none">$1</a>');
  t=t.replace(/\*\*([^*]+)\*\*/g,
   '<strong style="color:'+color+'">$1</strong>');
  t=t.replace(/\*([^*]+)\*/g,'<em>$1</em>');
  t=t.replace(/\u0001(\d+)\u0002/g,function(m,i){
   return '<code style="background:#f3f4f6;padding:1px 5px;border-radius:4px;font-size:14px">'+
    codes[+i]+'</code>'});
  return t}
 var out=[],ls=lines(s),inCode=false,codeBuf=[],inList=false;
 function closeList(){if(inList){out.push('</ul>');inList=false}}
 ls.forEach(function(line){
  if(/^```/.test(line.trim())){
   if(inCode){out.push('<pre style="background:#1f2937;color:#f9fafb;padding:12px;border-radius:8px;overflow-x:auto;font-size:13px;line-height:1.6">'+
     esc(codeBuf.join('\n'))+'</pre>');codeBuf=[];inCode=false}
   else{closeList();inCode=true}
   return}
  if(inCode){codeBuf.push(line);return}
  var m;
  if(!line.trim()){closeList();return}
  if(m=line.match(/^###\s+(.*)/)){closeList();
   out.push('<h3 style="font-size:17px;color:'+color+';margin:18px 0 8px">'+inline(m[1])+'</h3>')}
  else if(m=line.match(/^##\s+(.*)/)){closeList();
   out.push('<h2 style="font-size:19px;color:#111;border-left:4px solid '+color+';padding-left:10px;margin:22px 0 10px">'+inline(m[1])+'</h2>')}
  else if(m=line.match(/^#\s+(.*)/)){closeList();
   out.push('<h1 style="font-size:22px;color:#111;text-align:center;margin:20px 0 14px">'+inline(m[1])+'</h1>')}
  else if(m=line.match(/^>\s?(.*)/)){closeList();
   out.push('<blockquote style="border-left:3px solid '+color+';background:#f9fafb;color:#555;padding:10px 14px;margin:14px 0;font-size:15px">'+inline(m[1])+'</blockquote>')}
  else if(m=line.match(/^[-*]\s+(.*)/)){
   if(!inList){out.push('<ul style="padding-left:22px;margin:10px 0;font-size:16px;line-height:1.8;color:#333">');inList=true}
   out.push('<li>'+inline(m[1])+'</li>')}
  else if(/^\s*(-{3,}|\*{3,})\s*$/.test(line)){closeList();
   out.push('<hr style="border:none;border-top:1px solid #e5e7eb;margin:20px 0">')}
  else{closeList();
   out.push('<p style="font-size:16px;line-height:1.9;color:#333;margin:10px 0;text-align:justify">'+inline(line.trim())+'</p>')}});
 closeList();
 if(inCode)out.push('<pre style="background:#1f2937;color:#f9fafb;padding:12px;border-radius:8px;overflow-x:auto;font-size:13px">'+
  esc(codeBuf.join('\n'))+'</pre>');
 var html='<section style="max-width:677px;margin:0 auto;font-family:-apple-system,sans-serif">'+
  out.join('\n')+'</section>';
 var blob=new Blob(['<!DOCTYPE html><html><head><meta charset="utf-8"></head><body>'+
  html+'</body></html>'],{type:'text/html;charset=utf-8'});
 return {text:Z('已生成公众号排版 HTML（内联样式）：\n\n',
    'Generated WeChat layout HTML (inline styles):\n\n')+html,
  downloads:[{url:URL.createObjectURL(blob),name:'wechat-article.html'}]}};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
