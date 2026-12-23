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

var D={status:[['200 OK','请求成功','Success'],['201 Created','已创建','Created'],
 ['204 No Content','成功无内容','Success, no body'],['301 Moved Permanently','永久重定向','Permanent redirect'],
 ['302 Found','临时重定向','Temporary redirect'],['304 Not Modified','未修改，用缓存','Not modified, use cache'],
 ['400 Bad Request','请求参数错误','Bad request'],['401 Unauthorized','未认证','Unauthorized'],
 ['403 Forbidden','无权限','Forbidden'],['404 Not Found','资源不存在','Not found'],
 ['405 Method Not Allowed','方法不允许','Method not allowed'],['409 Conflict','资源冲突','Conflict'],
 ['429 Too Many Requests','请求太频繁','Too many requests'],['500 Internal Server Error','服务器内部错误','Server error'],
 ['502 Bad Gateway','网关错误','Bad gateway'],['503 Service Unavailable','服务不可用','Service unavailable']],
method:[['GET','读取资源','Read'],['POST','创建/提交','Create/submit'],['PUT','整体替换','Replace'],
 ['PATCH','部分修改','Partial update'],['DELETE','删除','Delete'],['HEAD','只要响应头','Headers only'],
 ['OPTIONS','查询允许的方法','Allowed methods']],
header:[['Content-Type','正文媒体类型','Body media type'],['Authorization','认证凭据','Credentials'],
 ['Cache-Control','缓存策略','Cache policy'],['ETag','资源版本标识','Resource version tag'],
 ['Accept','可接受的响应类型','Accepted response types'],['User-Agent','客户端标识','Client identifier'],
 ['Set-Cookie','下发 Cookie','Set a cookie'],['Location','重定向地址','Redirect target']],
ctype:[['application/json','JSON 数据','JSON data'],['text/html','HTML 页面','HTML page'],
 ['text/plain','纯文本','Plain text'],['multipart/form-data','表单文件上传','Form file upload'],
 ['application/x-www-form-urlencoded','表单编码','Form encoding'],['image/png','PNG 图片','PNG image'],
 ['application/pdf','PDF 文档','PDF document']]};
L.run=function(v){var rows=D[v.cat]||D.status;var kw=S(v.kw).trim().toLowerCase();
 var out=rows.filter(function(r){return !kw||r.join(' ').toLowerCase().indexOf(kw)>=0});
 if(!out.length)return Z('没有匹配项','No match');
 return out.map(function(r){return r[0]+'  '+(CUR==='en'?r[2]:r[1])}).join('\n')};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
