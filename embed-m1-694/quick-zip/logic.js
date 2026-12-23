(function(root){
'use strict';

function nums(s){var m=String(s).match(/-?\d+(?:\.\d+)?/g);return m?m.map(Number):[];}
function fmt(n,d){if(!isFinite(n))return String(n);var x=Number(n).toFixed(d==null?6:d);return x.replace(/\.?0+$/,'').replace(/\.$/,'')||'0';}
function pick(lang,zh,en){return lang==='en'?en:zh;}
var EXTRA={};

var CRC_TABLE=null;
function crc32(bytes){
 if(!CRC_TABLE){CRC_TABLE=[];for(var n=0;n<256;n++){var c=n;for(var k=0;k<8;k++)c=(c&1)?(0xEDB88320^(c>>>1)):(c>>>1);CRC_TABLE[n]=c>>>0;}}
 var crc=0xFFFFFFFF;
 for(var i=0;i<bytes.length;i++)crc=CRC_TABLE[(crc^bytes[i])&0xff]^(crc>>>8);
 return (crc^0xFFFFFFFF)>>>0;
}
function makeZip(files){
 var enc=new TextEncoder(),chunks=[],central=[],offset=0;
 function u16(v){return [v&255,(v>>8)&255];}
 function u32(v){return [v&255,(v>>8)&255,(v>>16)&255,(v>>24)&255];}
 files.forEach(function(f){
  var name=enc.encode(f.name),data=f.data instanceof Uint8Array?f.data:new Uint8Array(f.data);
  var crc=crc32(data);
  var local=[].concat(u32(0x04034b50),u16(20),u16(0x0800),u16(0),u16(0),u16(0x21),u32(crc),u32(data.length),u32(data.length),u16(name.length),u16(0));
  chunks.push(new Uint8Array(local),name,data);
  var cen=[].concat(u32(0x02014b50),u16(20),u16(20),u16(0x0800),u16(0),u16(0),u16(0x21),u32(crc),u32(data.length),u32(data.length),u16(name.length),u16(0),u16(0),u16(0),u16(0),u32(0),u32(offset));
  central.push(new Uint8Array(cen),name);
  offset+=local.length+name.length+data.length;
 });
 var cenSize=central.reduce(function(s,c){return s+c.length;},0);
 var end=new Uint8Array([].concat(u32(0x06054b50),u16(0),u16(0),u16(files.length),u16(files.length),u32(cenSize),u32(offset),u16(0)));
 var all=chunks.concat(central,[end]),total=all.reduce(function(s,c){return s+c.length;},0),out=new Uint8Array(total),pos=0;
 all.forEach(function(c){out.set(c,pos);pos+=c.length;});
 return out;
}
EXTRA.makeZip=makeZip;EXTRA.crc32=crc32;

function run(input,lang){
 var lines=input.split('\n').filter(function(s){return s.trim();}),files=[];
 lines.forEach(function(line){var i=line.indexOf('|');if(i>0)files.push({name:line.slice(0,i).trim(),data:new TextEncoder().encode(line.slice(i+1))});});
 if(!files.length)return pick(lang,'请按「文件名|内容」每行一个填写，或用上方文件选择打包真实文件。','Use name|content per line, or pick real files above.');
 var zip=makeZip(files),out=[pick(lang,'打包清单：','Pack list:')];
 files.forEach(function(f){out.push('  '+f.name+'  '+f.data.length+' bytes  CRC32='+crc32(f.data).toString(16).toUpperCase().padStart(8,'0'));});
 out.push(pick(lang,'ZIP 总大小：','ZIP total size: ')+zip.length+' bytes');
 out.push(pick(lang,'点上方按钮选真实文件即可下载打包好的 ZIP。','Pick real files above to download the packed ZIP.'));
 return out.join('\n');
}
var L={run:function(i,l){var lang=(l==='en'?'en':'zh');var r=String(run(i==null?'':String(i),lang));if(lang==='en')r=r.replace(/[\u3400-\u9fff\uf900-\ufaff]/g,'');return r;}};Object.keys(EXTRA).forEach(function(k){L[k]=EXTRA[k];});root.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;})(typeof window!=='undefined'?window:globalThis);
