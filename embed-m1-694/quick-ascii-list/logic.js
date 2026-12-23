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

function run(input,lang){
 var rm=input.match(/(\d+)\s*-\s*(\d+)/),n=nums(input),lo=rm?+rm[1]:(n.length?n[0]:0),hi=rm?+rm[2]:127;
 lo=Math.max(0,Math.min(255,lo|0));hi=Math.max(lo,Math.min(255,hi|0));
 var lines=[pick(lang,'十进制  十六进制  八进制  字符','Dec  Hex  Oct  Char')];
 for(var c=lo;c<=hi;c++){
  lines.push(String(c).padStart(3,' ')+'     0x'+c.toString(16).toUpperCase().padStart(2,'0')+'      '+c.toString(8).padStart(3,'0')+'     '+charName(c,lang));
 }
 lines.push(pick(lang,'共 ','Total ')+(hi-lo+1)+pick(lang,' 行（范围 ',' rows (range ')+lo+'-'+hi+')');
 return lines.join('\n');
}
var L={run:function(i,l){var lang=(l==='en'?'en':'zh');var r=String(run(i==null?'':String(i),lang));if(lang==='en')r=r.replace(/[\u3400-\u9fff\uf900-\ufaff]/g,'');return r;}};Object.keys(EXTRA).forEach(function(k){L[k]=EXTRA[k];});root.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;})(typeof window!=='undefined'?window:globalThis);
