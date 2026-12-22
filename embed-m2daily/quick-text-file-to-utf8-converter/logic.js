(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.Utf8Logic=factory();})(typeof self!=='undefined'?self:this,function(){'use strict';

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

var ENCODINGS=['gbk','gb18030','big5','shift_jis','euc-kr','utf-16le','utf-16be','utf-8','windows-1252'];
function decodeBytes(bytes,encoding){if(ENCODINGS.indexOf(String(encoding).toLowerCase())<0)throw new Error('unsupported encoding');var dec;try{dec=new TextDecoder(encoding);}catch(e){throw new Error('unsupported encoding: '+encoding);}return dec.decode(bytes instanceof Uint8Array?bytes:new Uint8Array(bytes));}
function encodeUtf8(text){return utf8(text);}
function outputName(name){var base=String(name||'file.txt').replace(/\.[^.]*$/,'');return base+'-utf8.txt';}
function convertFiles(files,encoding){if(!files||!files.length)throw new Error('no files');if(files.length>200)throw new Error('max 200 files');
 return files.map(function(f){var text=decodeBytes(f.bytes,encoding);return{name:outputName(f.name),text:text,bytes:encodeUtf8(text)};});}
return{decodeBytes:decodeBytes,encodeUtf8:encodeUtf8,convertFiles:convertFiles,createZip:createZip,crc32:crc32,ENCODINGS:ENCODINGS,run:convertFiles};

});
