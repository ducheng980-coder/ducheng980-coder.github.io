(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.ImgB64Logic=factory();})(typeof self!=='undefined'?self:this,function(){'use strict';

function bytesToBase64(bytes){if(typeof Buffer!=='undefined')return Buffer.from(bytes).toString('base64');var s='';for(var i=0;i<bytes.length;i+=0x8000)s+=String.fromCharCode.apply(null,bytes.subarray(i,i+0x8000));return btoa(s);}
function base64ToBytes(b64){if(typeof Buffer!=='undefined')return new Uint8Array(Buffer.from(b64,'base64'));var bin=atob(b64);var out=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)out[i]=bin.charCodeAt(i);return out;}
function guessMime(bytes){if(bytes.length>=8&&bytes[0]===0x89&&bytes[1]===0x50)return'image/png';if(bytes.length>=3&&bytes[0]===0xFF&&bytes[1]===0xD8)return'image/jpeg';if(bytes.length>=4&&bytes[0]===0x47&&bytes[1]===0x49&&bytes[2]===0x46)return'image/gif';if(bytes.length>=12&&bytes[0]===0x52&&bytes[8]===0x57)return'image/webp';if(bytes.length>=2&&bytes[0]===0x42&&bytes[1]===0x4D)return'image/bmp';return'image/png';}
function validateBase64(input){var s=String(input||'').trim();if(!s)throw new Error('empty input');var mime=null;var b64=s;
 var m=s.match(/^data:([^;,]+)?(;base64)?,([\s\S]*)$/);
 if(m){if(!m[2])throw new Error('data URI is not base64');mime=m[1]||'image/png';b64=m[3];}
 b64=b64.replace(/\s+/g,'');
 if(!/^[A-Za-z0-9+\/]+={0,2}$/.test(b64)||b64.length%4===1)throw new Error('invalid base64');
 var bytes;try{bytes=base64ToBytes(b64);}catch(e){throw new Error('invalid base64');}
 if(bytesToBase64(bytes).replace(/=+$/,'')!==b64.replace(/=+$/,''))throw new Error('invalid base64');
 if(!mime)mime=guessMime(bytes);
 return{valid:true,mime:mime,base64:b64,dataUri:'data:'+mime+';base64,'+b64,byteLength:bytes.length};}
return{validateBase64:validateBase64,bytesToBase64:bytesToBase64,base64ToBytes:base64ToBytes,guessMime:guessMime,run:validateBase64};

});
