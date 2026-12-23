(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}
function r2(n){return Math.round(n*100)/100;}
function r4(n){return Math.round(n*10000)/10000;}
function err(m){return {ok:false,error:m,lines:[{zh:'输入无效，请检查后重试。',en:'Invalid input, please check and retry.'}]};}
function L(lines,zh,en){lines.push({zh:String(zh),en:String(en)});}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

var EXPLAIN={A:['指向IPv4地址','points to an IPv4 address'],AAAA:['指向IPv6地址','points to an IPv6 address'],
CNAME:['别名指向另一域名','alias to another domain'],MX:['邮件服务器','mail server'],
TXT:['文本记录（SPF/验证等）','text record (SPF/verification)'],NS:['权威域名服务器','authoritative name servers']};
function compute(input){input=input||{};var domain=String(input.domain||'').trim().toLowerCase();
 var type=EXPLAIN[input.type]?input.type:'A';
 if(!/^(?=.{1,253}$)[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(domain))return err('invalid_domain');
 var lines=[];
 L(lines,'域名格式合法：'+domain,'Domain format valid: '+domain);
 L(lines,type+' 记录：'+EXPLAIN[type][0],type+' record: '+EXPLAIN[type][1]);
 L(lines,'查询命令：dig +short '+domain+' '+type+'  或  nslookup -type='+type+' '+domain,
   'Command: dig +short '+domain+' '+type+'  or  nslookup -type='+type+' '+domain);
 var records=[];
 var pasted=String(input.pasted||'');
 if(pasted.trim()){
   pasted.split(/\n/).forEach(function(line){
     var m=/^\s*(\S+)\s+(\d+)\s+IN\s+(A|AAAA|CNAME|MX|TXT|NS)\s+(.+)$/i.exec(line);
     if(m)records.push({name:m[1],ttl:+m[2],type:m[3].toUpperCase(),value:m[4].trim()});});
   L(lines,'解析到 '+records.length+' 条记录','Parsed '+records.length+' record(s)');
   records.forEach(function(r){L(lines,r.type+' '+r.name+' → '+r.value+'（TTL '+r.ttl+'）',
     r.type+' '+r.name+' -> '+r.value+' (TTL '+r.ttl+')');});
 }
 return {ok:true,domain:domain,type:type,records:records,lines:lines};}

var api={compute:compute,esc:esc};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
