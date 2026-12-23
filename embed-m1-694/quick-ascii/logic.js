(function(root){
'use strict';

function nums(s){var m=String(s).match(/-?\d+(?:\.\d+)?/g);return m?m.map(Number):[];}
function fmt(n,d){if(!isFinite(n))return String(n);var x=Number(n).toFixed(d==null?6:d);return x.replace(/\.?0+$/,'').replace(/\.$/,'')||'0';}
function pick(lang,zh,en){return lang==='en'?en:zh;}
var EXTRA={};

var CTRL=['NUL','SOH','STX','ETX','EOT','ENQ','ACK','BEL','BS','HT','LF','VT','FF','CR','SO','SI','DLE','DC1','DC2','DC3','DC4','NAK','SYN','ETB','CAN','EM','SUB','ESC','FS','GS','RS','US'];
function charName(c,lang){
 if(c<32)return CTRL[c]+pick(lang,'（控制字符）',' (control)');
 if(c===32)return pick(lang,'空格','SPACE');
 if(c===127)return 'DEL'+pick(lang,'（删除）',' (delete)');
 return String.fromCharCode(c);
}

function describe(c,lang){
 return pick(lang,'十进制 ','Dec ')+c+' | '+pick(lang,'十六进制 ','Hex ')+'0x'+c.toString(16).toUpperCase()+
  ' | '+pick(lang,'八进制 ','Oct ')+c.toString(8)+' | '+pick(lang,'二进制 ','Bin ')+c.toString(2).padStart(8,'0')+
  ' | '+pick(lang,'字符：','Char: ')+charName(c,lang);
}
function run(input,lang){
 var toks=input.trim().split(/[\s,;]+/).filter(Boolean),out=[];
 if(!toks.length)return pick(lang,'请输入字符或编码，如 A、65、0x41。','Enter a character or code, e.g. A, 65, 0x41.');
 toks.forEach(function(t){
  if(/^0x[0-9a-fA-F]+$/.test(t))out.push(describe(parseInt(t,16)&0xff,lang));
  else if(/^\d+$/.test(t))out.push(describe(parseInt(t,10)&0xff,lang));
  else for(var i=0;i<t.length;i++){var c=t.charCodeAt(i);
   out.push(c<256?describe(c,lang):pick(lang,'字符 ','Char ')+t[i]+pick(lang,' 的 Unicode 码点是 U+',' has Unicode code point U+')+c.toString(16).toUpperCase()+pick(lang,'，不在 ASCII 范围内。',', outside ASCII.'));}
 });
 return out.join('\n');
}
var L={run:function(i,l){var lang=(l==='en'?'en':'zh');var r=String(run(i==null?'':String(i),lang));if(lang==='en')r=r.replace(/[\u3400-\u9fff\uf900-\ufaff]/g,'');return r;}};Object.keys(EXTRA).forEach(function(k){L[k]=EXTRA[k];});root.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;})(typeof window!=='undefined'?window:globalThis);
