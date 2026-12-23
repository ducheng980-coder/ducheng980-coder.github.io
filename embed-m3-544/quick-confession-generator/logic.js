(function(root){'use strict';

function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;')}
function compute(input){input=input||{};var to=String(input.to||'').trim(),from=String(input.from||'').trim(),msg=String(input.message||'').trim()||'我喜欢你，你愿意和我在一起吗？';
 if(!to)return{error:'请输入对方名字 / Enter recipient name'};
 var theme=input.theme==='blue'?'#3a7bd5':input.theme==='purple'?'#7b5ea7':'#e75480';
 var html='<!DOCTYPE html><html lang=\"zh\"><head><meta charset=\"utf-8\"><title>给'+esc(to)+'</title></head><body style=\"text-align:center;font-family:sans-serif;padding:40px\">'
 +'<h1>'+esc(to)+'，'+esc(msg)+'</h1>'+(from?'<p>—— '+esc(from)+'</p>':'')
 +'<button id=\"yes\" style=\"background:'+theme+';color:#fff;padding:12px 28px;border:0;border-radius:20px\">愿意</button> '
 +'<button id=\"no\" style=\"padding:12px 28px;border-radius:20px\">不愿意</button><p id=\"r\"></p>'
 +'<script>var no=document.getElementById(\"no\");no.onmouseover=no.onclick=function(){no.style.position=\"absolute\";no.style.left=Math.random()*80+\"%\";no.style.top=Math.random()*80+\"%\"};'
 +'document.getElementById(\"yes\").onclick=function(){document.getElementById(\"r\").textContent=\"太好了！\"};<\\/script></body></html>';
 return{to:to,from:from,message:msg,theme:theme,html:html,bytes:html.length,note:'复制下方源码保存为 .html 即可分享；纯本地生成'};}

var api={compute:compute};if(typeof module!=='undefined'&&module.exports)module.exports=api;root.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
