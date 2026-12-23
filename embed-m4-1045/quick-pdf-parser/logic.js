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

function latin1(b){var s='';
 for(var i=0;i<b.length;i+=8192)
  s+=String.fromCharCode.apply(null,b.subarray(i,i+8192));
 return s}
function pdfStr(raw){
 var out='';
 for(var i=0;i<raw.length;i++){var ch=raw[i];
  if(ch==='\\'&&i+1<raw.length){var n=raw[++i];
   if(n==='n')out+='\n';else if(n==='r')out+='\r';
   else if(n==='t')out+='\t';
   else if(n>='0'&&n<='7'){var oct=n;
    while(oct.length<3&&raw[i+1]>='0'&&raw[i+1]<='7')oct+=raw[++i];
    out+=String.fromCharCode(parseInt(oct,8))}
   else out+=n}
  else out+=ch}
 return out}
function pdfHex(hex){
 hex=hex.replace(/\s+/g,'');
 if(hex.length%2)hex+='0';
 var bytes=[];
 for(var i=0;i<hex.length;i+=2)bytes.push(parseInt(hex.substr(i,2),16));
 if(bytes.length>=2&&bytes[0]===0xFE&&bytes[1]===0xFF){
  var s='';for(var j=2;j+1<bytes.length;j+=2)
   s+=String.fromCharCode((bytes[j]<<8)|bytes[j+1]);
  return s}
 return bytes.map(function(x){return String.fromCharCode(x)}).join('')}
function extractText(content){
 var out=[],re=/\(((?:\\.|[^\\()])*)\)\s*(?:Tj|'|")|<([0-9A-Fa-f\s]+)>\s*Tj|\[((?:[^\[\]]|\((?:\\.|[^\\()])*\))*)\]\s*TJ|T\*|\bET\b/g,m;
 while((m=re.exec(content))!==null){
  if(m[1]!==undefined)out.push(pdfStr(m[1]));
  else if(m[2]!==undefined)out.push(pdfHex(m[2]));
  else if(m[3]!==undefined){
   var inner=/\(((?:\\.|[^\\()])*)\)|<([0-9A-Fa-f\s]+)>/g,mm,parts=[];
   while((mm=inner.exec(m[3]))!==null)
    parts.push(mm[1]!==undefined?pdfStr(mm[1]):pdfHex(mm[2]));
   out.push(parts.join(''))}
  else out.push('\n')}
 return out.join(' ')}
L.run=async function(v,H){var maxChars=Math.round(N(v.maxChars,NaN));
 if(!isFinite(maxChars)||maxChars<100||maxChars>200000)
  return Z('输出上限要在 100 到 200000 字符之间',
           'Max output must be between 100 and 200000 chars');
 if(!v.pdf)return Z('请先选择 PDF 文件','Please choose a PDF file first');
 var b=await H.bytes(v.pdf),raw=latin1(b);
 if(raw.slice(0,5)!=='%PDF-')
  return Z('不是 PDF 文件（文件头不对）','Not a PDF file (bad header)');
 var version=(raw.match(/^%PDF-([0-9.]+)/)||[])[1]||'?';
 var pages=(raw.match(/\/Type\s*\/Page(?![a-zA-Z])/g)||[]).length;
 var titleM=raw.match(/\/Title\s*\(((?:\\.|[^\\()])*)\)/);
 var title=titleM?pdfStr(titleM[1]):'';
 if(v.mode==='info')
  return Z('PDF 版本：','PDF version: ')+version+'\n'+
   Z('页数（按页面对象计）：','Pages (page objects): ')+pages+'\n'+
   Z('标题：','Title: ')+(title||Z('（无）','(none)'))+'\n'+
   Z('文件大小：','File size: ')+Math.round(b.length/1024)+' KB';
 var texts=[extractText(raw)],streams=0,inflateOk=0;
 var re=/stream\r?\n/g,m;
 while((m=re.exec(raw))!==null){
  var start=m.index+m[0].length;
  var end=raw.indexOf('endstream',start);
  if(end<0)break;
  var dictStart=Math.max(0,m.index-600);
  var isFlate=raw.slice(dictStart,m.index).indexOf('FlateDecode')>=0;
  var chunk=b.subarray(start,end);
  while(chunk.length&&(chunk[chunk.length-1]===10||chunk[chunk.length-1]===13))
   chunk=chunk.subarray(0,chunk.length-1);
  streams++;
  if(isFlate&&typeof DecompressionStream!=='undefined'){
   try{
    var ds=new DecompressionStream('deflate');
    var buf=await new Response(
     new Blob([chunk]).stream().pipeThrough(ds)).arrayBuffer();
    texts.push(extractText(latin1(new Uint8Array(buf))));
    inflateOk++;
   }catch(e){/* 单个流失败跳过 */}
  }
  re.lastIndex=end+9;
 }
 var text=texts.join('\n').replace(/[ \t]+/g,' ')
  .replace(/\n{3,}/g,'\n\n').trim();
 if(!text)
  return Z('没提取到文本：可能是扫描件图片 PDF、加密文档，或字体编码本工具不支持（子集解析）。',
   'No text extracted: scanned-image PDF, encrypted file, or unsupported font encoding (subset parser).');
 return Z('共 ','Extracted ')+text.length+Z(' 字符（流 ',' chars (streams ')+
  streams+Z(' 个，成功解压 ','; inflated ')+inflateOk+Z(' 个）：\n\n','):\n\n')+
  text.slice(0,maxChars)+
  (text.length>maxChars?Z('\n…（已截断）','\n...(truncated)'):'')};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
