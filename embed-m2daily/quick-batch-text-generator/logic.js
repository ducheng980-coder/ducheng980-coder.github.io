(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.BatchTextLogic=factory();})(typeof self!=='undefined'?self:this,function(){'use strict';

var CRC_TABLE=null;
function crc32(data){var bytes=typeof data==='string'?utf8(data):data;if(!CRC_TABLE){CRC_TABLE=[];for(var n=0;n<256;n++){var c=n;for(var k=0;k<8;k++)c=(c&1)?(0xEDB88320^(c>>>1)):(c>>>1);CRC_TABLE[n]=c>>>0;}}var crc=0xFFFFFFFF;for(var i=0;i<bytes.length;i++)crc=CRC_TABLE[(crc^bytes[i])&0xFF]^(crc>>>8);return (crc^0xFFFFFFFF)>>>0;}
function utf8(s){if(typeof TextEncoder!=='undefined')return new TextEncoder().encode(String(s));var u=unescape(encodeURIComponent(String(s))),a=new Uint8Array(u.length);for(var i=0;i<u.length;i++)a[i]=u.charCodeAt(i);return a;}
function createZip(files){if(!files||!files.length)throw new Error('no files');var chunks=[],central=[],offset=0;
 function u16(v){return [v&255,(v>>>8)&255];}function u32(v){return [v&255,(v>>>8)&255,(v>>>16)&255,(v>>>24)&255];}
 files.forEach(function(f){var nameBytes=utf8(f.name);var data=typeof f.content==='string'?utf8(f.content):(f.content||f.bytes);if(!(data instanceof Uint8Array))data=new Uint8Array(data||[]);var crc=crc32(data);var dosTime=0,dosDate=((2024-1980)<<9)|(1<<5)|1;
  var local=[].concat(u32(0x04034b50),u16(20),u16(0x0800),u16(0),u16(dosTime),u16(dosDate),u32(crc),u32(data.length),u32(data.length),u16(nameBytes.length),u16(0));
  chunks.push(new Uint8Array(local),nameBytes,data);
  var cen=[].concat(u32(0x02014b50),u16(20),u16(20),u16(0x0800),u16(0),u16(dosTime),u16(dosDate),u32(crc),u32(data.length),u32(data.length),u16(nameBytes.length),u16(0),u16(0),u16(0),u16(0),u32(0),u32(offset));
  central.push(new Uint8Array(cen),nameBytes);offset+=local.length+nameBytes.length+data.length;});
 var centralSize=central.reduce(function(s,c){return s+c.length;},0);
 var end=new Uint8Array([].concat(u32(0x06054b50),u16(0),u16(0),u16(files.length),u16(files.length),u32(centralSize),u32(offset),u16(0)));
 var all=chunks.concat(central,[end]);var total=all.reduce(function(s,c){return s+c.length;},0);var out=new Uint8Array(total),pos=0;
 all.forEach(function(c){out.set(c,pos);pos+=c.length;});return out;}

function sanitizeName(name){name=String(name||'file.txt').replace(/[\\\/:*?"<>|\u0000-\u001f]/g,'_').trim();if(!name||name==='.'||name==='..')name='file.txt';if(!/\.txt$/i.test(name))name+='.txt';return name.slice(0,120);}
function applyPattern(pat,n,name){return String(pat||'file-{n}.txt').replace(/\{n:0*(\d+)\}/g,function(m,w){return String(n).padStart(Number(w),'0');}).replace(/\{n\}/g,String(n)).replace(/\{name\}/g,String(name||'').slice(0,20));}
function buildFiles(opts){opts=opts||{};var mode=opts.mode||'lines';var contents=[];
 if(mode==='lines'){contents=String(opts.text||'').split(/\r?\n/).filter(function(x){return x.trim()!=='';});if(!contents.length)throw new Error('no lines');}
 else if(mode==='template'){var tpl=String(opts.text||'');if(!tpl.trim())throw new Error('template required');var count=Number(opts.count);if(!Number.isInteger(count)||count<1||count>1000)throw new Error('count must be 1-1000');for(var i=1;i<=count;i++)contents.push(tpl.replace(/\{n:0*(\d+)\}/g,function(m,w){return String(i).padStart(Number(w),'0');}).replace(/\{n\}/g,String(i)));}
 else throw new Error('unknown mode');
 if(contents.length>1000)throw new Error('max 1000 files');
 var seen={},out=[];
 contents.forEach(function(content,idx){var baseName=mode==='lines'?content.trim().replace(/\s+/g,' ').slice(0,20):'';var name=sanitizeName(applyPattern(opts.namePattern,idx+1,baseName));
  if(seen[name]){var k=seen[name]+1;seen[name]=k;name=name.replace(/\.txt$/i,'-'+k+'.txt');}else seen[name]=1;
  out.push({name:name,content:String(content)});});
 return out;}
return{buildFiles:buildFiles,createZip:createZip,crc32:crc32,sanitizeName:sanitizeName,run:buildFiles};

});
