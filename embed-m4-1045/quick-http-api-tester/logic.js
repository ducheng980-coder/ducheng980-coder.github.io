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

L.run=async function(v){var method=S(v.method)||'GET',url=S(v.url).trim();
 if(!/^https?:\/\//i.test(url))
  return Z('地址要以 http:// 或 https:// 开头','URL must start with http:// or https://');
 var headers={};
 lines(v.headers).forEach(function(line){
  var i=line.indexOf(':');
  if(i>0)headers[line.slice(0,i).trim()]=line.slice(i+1).trim()});
 var body=S(v.body);
 var curl='curl -X '+method+" '"+url.replace(/'/g,"'\\''")+"'";
 Object.keys(headers).forEach(function(k){
  curl+=" -H '"+k+': '+headers[k].replace(/'/g,"'\\''")+"'"});
 if(method!=='GET'&&body)curl+=" --data '"+body.replace(/'/g,"'\\''")+"'";
 var preview=method+' '+url+'\n'+
  (Object.keys(headers).length?
   Object.keys(headers).map(function(k){return k+': '+headers[k]}).join('\n')+'\n':'')+
  (method!=='GET'&&body?'\n'+body+'\n':'')+'\n'+curl;
 if(N(v.send)!==1)
  return preview+'\n\n'+Z('（未发送：把“真正发送”改成 1 再点开始才会联网请求）',
   '(Not sent: set "Actually send" to 1 and run again to make the request)');
 if(typeof fetch==='undefined')
  return preview+'\n\n'+Z('当前环境不支持 fetch','fetch is not supported here');
 var ctrl=typeof AbortController!=='undefined'?new AbortController():null;
 var timer=ctrl?setTimeout(function(){ctrl.abort()},15000):null;
 var t0=Date.now();
 try{
  var resp=await fetch(url,{method:method,headers:headers,
   body:method==='GET'?undefined:body,
   signal:ctrl?ctrl.signal:undefined});
  var text=await resp.text();
  if(timer)clearTimeout(timer);
  var rh=[];
  resp.headers.forEach(function(val,k){rh.push(k+': '+val)});
  return preview+'\n\n'+Z('状态 ','Status ')+resp.status+' '+resp.statusText+
   Z('，耗时 ','; time ')+(Date.now()-t0)+' ms\n'+
   rh.join('\n')+'\n\n'+text.slice(0,4000)+
   (text.length>4000?Z('\n…（响应已截断）','\n...(response truncated)'):'');
 }catch(e){
  if(timer)clearTimeout(timer);
  return preview+'\n\n'+Z('请求失败：','Request failed: ')+e.message+
   Z('。常见原因：跨域 CORS 被目标站拦截、地址不可达或超时。',
     '. Common causes: CORS blocked by the target, unreachable host, or timeout.')}};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
