(function(root){
'use strict';

function nums(s){var m=String(s).match(/-?\d+(?:\.\d+)?/g);return m?m.map(Number):[];}
function fmt(n,d){if(!isFinite(n))return String(n);var x=Number(n).toFixed(d==null?6:d);return x.replace(/\.?0+$/,'').replace(/\.$/,'')||'0';}
function pick(lang,zh,en){return lang==='en'?en:zh;}
var EXTRA={};

function bytesToLatin1(b){var s='';for(var i=0;i<b.length;i+=8192)s+=String.fromCharCode.apply(null,b.subarray(i,i+8192));return s;}
function latin1ToBytes(s){var b=new Uint8Array(s.length);for(var i=0;i<s.length;i++)b[i]=s.charCodeAt(i)&255;return b;}
function parsePdf(bytes){
 var s=bytesToLatin1(bytes);
 if(!s.startsWith('%PDF-'))throw new Error('Not a PDF file');
 var version=(s.match(/^%PDF-([\d.]+)/)||[])[1]||'?';
 var objects={},re=/(\d+)\s+(\d+)\s+obj\b/g,m;
 while(m=re.exec(s)){
  var num=+m[1],start=re.lastIndex,end=s.indexOf('endobj',start);
  if(end<0)continue;
  var body=s.slice(start,end),stream=null,dict=body;
  var si=body.indexOf('stream');
  if(si>=0){
   dict=body.slice(0,si);
   var ds=si+6;
   if(body[ds]==='\r'&&body[ds+1]==='\n')ds+=2;else if(body[ds]==='\n'||body[ds]==='\r')ds+=1;
   var lenM=dict.match(/\/Length\s+(\d+)/),de;
   if(lenM&&ds+ +lenM[1]<=body.length)de=ds+ +lenM[1];
   else{de=body.lastIndexOf('endstream');while(de>ds&&(body[de-1]==='\n'||body[de-1]==='\r'))de--;}
   stream=latin1ToBytes(body.slice(ds,de));
  }
  objects[num]={num:num,dict:dict.trim(),stream:stream};
 }
 var rootNum=null,rootM=s.match(/\/Root\s+(\d+)\s+\d+\s+R/);
 if(rootM)rootNum=+rootM[1];
 else for(var k in objects)if(/\/Type\s*\/Catalog/.test(objects[k].dict)){rootNum=+k;break;}
 var infoNum=null,infoM=s.match(/\/Info\s+(\d+)\s+\d+\s+R/);
 if(infoM)infoNum=+infoM[1];
 var pages=[];
 function refOf(dict,key){var mm=dict.match(new RegExp('/'+key+'\\s+(\\d+)\\s+\\d+\\s+R'));return mm?+mm[1]:null;}
 function rawVal(dict,key){
  var m=dict.match(new RegExp('/'+key+'\\s+'));
  if(!m)return null;
  var rest=dict.slice(m.index+m[0].length);
  if(rest.startsWith('<<')){
   var depth=0;
   for(var i=0;i<rest.length-1;i++){
    if(rest[i]==='<'&&rest[i+1]==='<'){depth++;i++;}
    else if(rest[i]==='>'&&rest[i+1]==='>'){depth--;i++;if(depth===0)return rest.slice(0,i+1);}
   }
   return rest;
  }
  var mm=rest.match(/^(\d+\s+\d+\s+R|\[[^\]]*\]|-?\d+)/);
  return mm?mm[1]:null;
 }
 function walk(num,inherited,depth){
  if(depth>20||!objects[num])return;
  var dict=objects[num].dict,inh=Object.assign({},inherited);
  ['Resources','MediaBox','CropBox','Rotate'].forEach(function(key){
   var v=rawVal(dict,key);if(v!==null)inh[key]=v;
  });
  if(/\/Type\s*\/Page(?![a-zA-Z])/.test(dict)||(!/\/Kids/.test(dict)&&/\/Contents/.test(dict))){
   pages.push({num:num,dict:dict,inherited:inh});return;
  }
  var kids=dict.match(/\/Kids\s*\[([^\]]*)\]/);
  if(kids){var refs=kids[1].match(/(\d+)\s+\d+\s+R/g)||[];
   refs.forEach(function(r){walk(parseInt(r),inh,depth+1);});}
 }
 if(rootNum&&objects[rootNum]){
  var pagesRef=refOf(objects[rootNum].dict,'Pages');
  if(pagesRef)walk(pagesRef,{},0);
 }
 if(!pages.length){ // fallback: any /Type /Page objects in order
  Object.keys(objects).map(Number).sort(function(a,b){return a-b;}).forEach(function(n){
   if(/\/Type\s*\/Page(?![a-zA-Z])/.test(objects[n].dict))pages.push({num:n,dict:objects[n].dict,inherited:{}});
  });
 }
 return {bytes:bytes,version:version,objects:objects,rootNum:rootNum,infoNum:infoNum,pages:pages,refOf:refOf};
}
function mediaBox(page){
 var raw=(page.dict.match(/\/MediaBox\s*\[([^\]]*)\]/)||[])[1]||(page.inherited.MediaBox||'').replace(/[\[\]]/g,'');
 var n=(raw.match(/-?[\d.]+/g)||[]).map(Number);
 return n.length>=4?n:[0,0,595,842];
}
function contentStreams(parsed,page){
 var dict=page.dict,out=[];
 var arr=dict.match(/\/Contents\s*\[([^\]]*)\]/),single=parsed.refOf(dict,'Contents');
 var refs=arr?(arr[1].match(/(\d+)\s+\d+\s+R/g)||[]).map(function(r){return parseInt(r);}):(single?[single]:[]);
 refs.forEach(function(r){var o=parsed.objects[r];if(o&&o.stream)out.push(o);});
 return out;
}
function unescapePdfStr(t){
 return t.replace(/\\([nrtbf()\\])/g,function(_,c){return {n:'\n',r:'\r',t:'\t',b:'\b',f:'\f','(':'(',')':')','\\':'\\'}[c];})
  .replace(/\\(\d{1,3})/g,function(_,o){return String.fromCharCode(parseInt(o,8));});
}
function extractPageText(parsed,page){
 var texts=[],compressed=false;
 contentStreams(parsed,page).forEach(function(o){
  if(/FlateDecode/.test(o.dict)){compressed=true;return;}
  var s=bytesToLatin1(o.stream),m;
  var re=/\((?:\\.|[^\\()])*\)\s*Tj/g;
  while(m=re.exec(s))texts.push(unescapePdfStr(m[0].slice(1,m[0].lastIndexOf(')'))));
  var re2=/\[((?:\((?:\\.|[^\\()])*\)|-?[\d.]+|\s)+)\]\s*TJ/g;
  while(m=re2.exec(s)){var inner=m[1],parts=inner.match(/\((?:\\.|[^\\()])*\)/g)||[];
   texts.push(parts.map(function(p){return unescapePdfStr(p.slice(1,-1));}).join(''));}
 });
 return {text:texts.join('\n'),compressed:compressed};
}
async function inflatePdf(parsed){
 if(typeof DecompressionStream==='undefined')return parsed;
 for(var k in parsed.objects){
  var o=parsed.objects[k];
  if(o.stream&&/FlateDecode/.test(o.dict)){
   try{
    var ds=new DecompressionStream('deflate');
    var buf=await new Response(new Blob([o.stream]).stream().pipeThrough(ds)).arrayBuffer();
    o.stream=new Uint8Array(buf);
    o.dict=o.dict.replace(/\/Filter\s*(\/\w+|\[[^\]]*\])/,'').replace(/\/DecodeParms\s*(<<[\s\S]*?>>|\d+\s+\d+\s+R)/,'');
    o.inflated=true;
   }catch(e){/* keep compressed */}
  }
 }
 return parsed;
}
function Builder(parsed){this.parsed=parsed;this.map={};this.objs={};this.next=1;this.queue=[];}
Builder.prototype.alloc=function(){return this.next++;};
Builder.prototype.token=function(n){return '@@'+n+'@@';};
Builder.prototype.copyOld=function(oldNum){
 if(this.map[oldNum])return this.map[oldNum];
 var n=this.alloc();this.map[oldNum]=n;this.queue.push(oldNum);return n;
};
Builder.prototype.ref=function(oldNum){return this.token(this.copyOld(oldNum));};
Builder.prototype.rewrite=function(dict){
 var self=this;
 return dict.replace(/(\d+)\s+\d+\s+R/g,function(_,n){return self.token(self.copyOld(+n));});
};
Builder.prototype.newObj=function(dict,stream){
 var n=this.alloc();this.objs[n]={dict:dict,stream:stream||null};return this.token(n);
};
Builder.prototype.pageCopy=function(page,transform){
 var dict=page.dict;
 ['Resources','MediaBox','CropBox','Rotate'].forEach(function(key){
  if(!new RegExp('/'+key+'\\b').test(dict)&&page.inherited[key])
   dict=dict.replace(/>>\s*$/,' /'+key+' '+page.inherited[key]+' >>');
 });
 dict=dict.replace(/\/Parent\s+\d+\s+\d+\s+R/,'/Parent @@PAGES@@');
 if(!/\/Parent/.test(dict))dict=dict.replace(/>>\s*$/,' /Parent @@PAGES@@ >>');
 if(transform)dict=transform(dict,this,page)||dict;
 var n=this.alloc();
 this.objs[n]={dict:this.rewrite(dict),stream:null};
 this.map[page.num]=n;
 return n;
};
Builder.prototype.finish=function(rootDict,infoDict){
 while(this.queue.length){
  var oldNum=this.queue.shift(),o=this.parsed.objects[oldNum];
  if(!o)continue;
  var n=this.map[oldNum];
  if(this.objs[n])continue;
  this.objs[n]={dict:this.rewrite(o.dict),stream:o.stream};
 }
 var pagesNum=this.alloc(),rootNum=this.alloc(),infoNum=null;
 if(infoDict)infoNum=this.alloc();
 var self=this;
 Object.keys(this.objs).forEach(function(k){
  self.objs[k].dict=self.objs[k].dict.replace(/@@PAGES@@/g,pagesNum+' 0 R')
   .replace(/@@(\d+)@@/g,'$1 0 R');
 });
 rootDict=rootDict.replace(/@@PAGES@@/g,pagesNum+' 0 R').replace(/@@(\d+)@@/g,'$1 0 R');
 this.objs[pagesNum]={dict:this._pagesDict.replace(/@@(\d+)@@/g,'$1 0 R'),stream:null};
 this.objs[rootNum]={dict:rootDict,stream:null};
 if(infoNum)this.objs[infoNum]={dict:infoDict,stream:null};
 return serializePdf(this.objs,rootNum,infoNum);
};
function serializePdf(objs,rootNum,infoNum){
 var nums=Object.keys(objs).map(Number).sort(function(a,b){return a-b;});
 var chunks=[],offsets={},pos=0;
 function push(b){if(typeof b==='string')b=latin1ToBytes(b);chunks.push(b);pos+=b.length;}
 push('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
 nums.forEach(function(n){
  offsets[n]=pos;
  var o=objs[n],dict=o.dict;
  if(o.stream){
   dict=dict.replace(/\/Length\s+\d+/,'/Length '+o.stream.length);
   if(!/\/Length\s+\d+/.test(dict))dict=dict.replace(/>>\s*$/,' /Length '+o.stream.length+' >>');
  }
  push(n+' 0 obj\n'+dict+'\n');
  if(o.stream){push('stream\n');push(o.stream);push('\nendstream\n');}
  push('endobj\n');
 });
 var xrefPos=pos,maxN=Math.max.apply(null,nums.concat([rootNum]));
 push('xref\n0 '+(maxN+1)+'\n0000000000 65535 f \n');
 for(var i=1;i<=maxN;i++)push(String(offsets[i]||0).padStart(10,'0')+' 00000 n \n');
 push('trailer\n<< /Size '+(maxN+1)+' /Root '+rootNum+' 0 R'+(infoNum?' /Info '+infoNum+' 0 R':'')+' >>\nstartxref\n'+xrefPos+'\n%%EOF\n');
 var total=chunks.reduce(function(s,c){return s+c.length;},0),out=new Uint8Array(total),p=0;
 chunks.forEach(function(c){out.set(c,p);p+=c.length;});
 return out;
}
function copyPages(parsed,indices,opts){
 opts=opts||{};
 var b=new Builder(parsed),pageNums=[];
 indices.forEach(function(idx,i){
  pageNums.push(b.pageCopy(parsed.pages[idx],opts.transform?function(d,api,pg){return opts.transform(d,api,pg,idx,i);}:null));
 });
 b._pagesDict='<< /Type /Pages /Kids ['+pageNums.map(function(n){return b.token(n);}).join(' ')+'] /Count '+pageNums.length+' >>';
 return b.finish('<< /Type /Catalog /Pages @@PAGES@@ >>',opts.infoDict||null);
}
function escPdfText(t){return String(t).replace(/[^\x20-\x7E]/g,'?').replace(/\\/g,'\\\\').replace(/\(/g,'\\(').replace(/\)/g,'\\)');}
function infoDictFrom(meta){
 var parts=[];
 Object.keys(meta).forEach(function(k){if(meta[k])parts.push('/'+k+' ('+escPdfText(meta[k])+')');});
 return '<< '+parts.join(' ')+' >>';
}
function buildSimplePdf(pageTexts,meta){
 var objs={},next=1;
 function alloc(){return next++;}
 var catalog=alloc(),pages=alloc(),font=alloc(),pageNums=[];
 pageTexts.forEach(function(text){
  var content=alloc(),page=alloc();pageNums.push(page);
  var lines=String(text).split('\n'),stream='BT /F1 14 Tf 50 800 Td 18 TL ';
  lines.forEach(function(line,i){stream+=(i?'T* ':'')+'('+escPdfText(line)+') Tj ';});
  stream+='ET';
  objs[content]={dict:'<< /Length '+stream.length+' >>',stream:latin1ToBytes(stream)};
  objs[page]={dict:'<< /Type /Page /Parent '+pages+' 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 '+font+' 0 R >> >> /Contents '+content+' 0 R >>',stream:null};
 });
 objs[font]={dict:'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',stream:null};
 objs[pages]={dict:'<< /Type /Pages /Kids ['+pageNums.map(function(n){return n+' 0 R';}).join(' ')+'] /Count '+pageNums.length+' >>',stream:null};
 objs[catalog]={dict:'<< /Type /Catalog /Pages '+pages+' 0 R >>',stream:null};
 var infoNum=null;
 if(meta){infoNum=alloc();objs[infoNum]={dict:infoDictFrom(meta),stream:null};}
 return serializePdf(objs,catalog,infoNum);
}
function readMetadata(parsed){
 var meta={};
 var src=parsed.infoNum&&parsed.objects[parsed.infoNum]?parsed.objects[parsed.infoNum].dict:'';
 ['Title','Author','Subject','Keywords','Creator','Producer','CreationDate','ModDate'].forEach(function(k){
  var m=src.match(new RegExp('/'+k+'\\s*\\((?:\\\\.|[^\\\\()])*\\)'));
  if(m)meta[k]=unescapePdfStr(m[0].slice(m[0].indexOf('(')+1,-1));
  else{var h=src.match(new RegExp('/'+k+'\\s*<([0-9A-Fa-f\\s]+)>'));
   if(h){var hex=h[1].replace(/\s/g,''),str='';
    if(hex.startsWith('FEFF')){for(var i=4;i+3<hex.length;i+=4)str+=String.fromCharCode(parseInt(hex.slice(i,i+4),16));}
    else for(var j=0;j+1<hex.length;j+=2)str+=String.fromCharCode(parseInt(hex.slice(j,j+2),16));
    meta[k]=str;}}
 });
 return meta;
}
function listImages(parsed){
 var out=[];
 Object.keys(parsed.objects).forEach(function(k){
  var o=parsed.objects[k];
  if(/\/Subtype\s*\/Image/.test(o.dict)){
   function val(key){var m=o.dict.match(new RegExp('/'+key+'\\s+(\\d+)'));return m?+m[1]:null;}
   var filter=(o.dict.match(/\/Filter\s*\/(\w+)/)||[])[1]||'none';
   var cs=(o.dict.match(/\/ColorSpace\s*\/(\w+)/)||[])[1]||'';
   out.push({num:+k,width:val('Width'),height:val('Height'),bits:val('BitsPerComponent'),filter:filter,colorSpace:cs,bytes:o.stream?o.stream.length:0,stream:o.stream,dict:o.dict});
  }
 });
 return out;
}
EXTRA.parsePdf=parsePdf;EXTRA.buildSimplePdf=buildSimplePdf;EXTRA.copyPages=copyPages;
EXTRA.extractPageText=extractPageText;EXTRA.readMetadata=readMetadata;EXTRA.listImages=listImages;
EXTRA.inflatePdf=inflatePdf;EXTRA.mediaBox=mediaBox;EXTRA.serializePdf=serializePdf;EXTRA.latin1ToBytes=latin1ToBytes;
function pdfSummary(parsed,lang){
 var lines=[pick(lang,'PDF 版本：','PDF version: ')+parsed.version,
  pick(lang,'页数：','Pages: ')+parsed.pages.length];
 parsed.pages.forEach(function(pg,i){
  var t=extractPageText(parsed,pg);
  var preview=t.compressed?pick(lang,'（内容流已压缩，浏览器处理时会自动解压）','(compressed stream; the browser inflates it when processing)')
    :(t.text.split('\n')[0]||pick(lang,'（无可提取文本）','(no extractable text)')).slice(0,80);
  lines.push(pick(lang,'第','Page ')+(i+1)+pick(lang,' 页：',' : ')+preview);
 });
 return lines.join('\n');
}

function process(bytes,params,lang){
 var parsed=(bytes&&bytes.pages)?bytes:parsePdf(bytes);
 var width=nums(params)[0]||595;
 var b=new Builder(parsed),draw='',y=0,placements=[];
 // compute heights first (top-down), then draw bottom-up
 var dims=parsed.pages.map(function(pg){var mb=mediaBox(pg);var w=mb[2]-mb[0],h=mb[3]-mb[1];return {mb:mb,w:w,h:h,scale:width/w,sh:h*width/w};});
 var totalH=dims.reduce(function(s,d){return s+d.sh;},0);
 dims.forEach(function(d,i){
  var pg=parsed.pages[i],streams=contentStreams(parsed,pg);
  var streamBytes,filter='';
  if(streams.length===1){streamBytes=streams[0].stream;if(/FlateDecode/.test(streams[0].dict))filter=' /Filter /FlateDecode';}
  else{var tot=streams.reduce(function(s,o){return s+o.stream.length+1;},0);streamBytes=new Uint8Array(tot);var p=0;
   streams.forEach(function(o){streamBytes.set(o.stream,p);p+=o.stream.length;streamBytes[p++]=10;});}
  var res=pg.inherited.Resources||(pg.dict.match(/\/Resources\s+(\d+\s+\d+\s+R)/)||[])[1]||'<< >>';
  var resStr=/^\d+\s+\d+\s+R$/.test(res)?b.ref(parseInt(res)):b.rewrite(res);
  var xobj=b.newObj('<< /Type /XObject /Subtype /Form /BBox ['+d.mb.join(' ')+'] /Resources '+resStr+filter+' /Length '+streamBytes.length+' >>',streamBytes);
  y+=d.sh;
  var ty=totalH-y;
  draw+='q '+d.scale.toFixed(5)+' 0 0 '+d.scale.toFixed(5)+' '+(-d.mb[0]*d.scale).toFixed(2)+' '+(ty-d.mb[1]*d.scale).toFixed(2)+' cm '+xobj+' Do Q\n';
  placements.push(xobj);
 });
 // replace tokens in content stream with resource names
 var names={};
 placements.forEach(function(tok,i){names[tok]='/Fm'+i;draw=draw.split(tok).join('/Fm'+i);});
 var contentRef=b.newObj('<< /Length '+draw.length+' >>',latin1ToBytes(draw));
 var xdict=placements.map(function(tok,i){return '/Fm'+i+' '+tok;}).join(' ');
 var pageNum=b.alloc();
 b.objs[pageNum]={dict:'<< /Type /Page /Parent @@PAGES@@ /MediaBox [0 0 '+width+' '+Math.ceil(totalH)+'] /Resources << /XObject << '+xdict+' >> >> /Contents '+contentRef+' >>',stream:null};
 b._pagesDict='<< /Type /Pages /Kids ['+b.token(pageNum)+'] /Count 1 >>';
 var out=b.finish('<< /Type /Catalog /Pages @@PAGES@@ >>',null);
 return {bytes:out,name:'single-page.pdf',info:pdfSummary(parsed,lang)+'\n'+
  pick(lang,'已把 ','Stacked ')+parsed.pages.length+pick(lang,' 页拼成单页（宽 ',' pages into one page (width ')+width+'pt, '+pick(lang,'高 ','height ')+Math.ceil(totalH)+'pt)。'};
}
EXTRA.process=process;
function run(input,lang){
 return pick(lang,'选好 PDF 后点「处理并下载」：全部页面纵向拼成一张长页。文本框可填目标宽度 pt（默认 595）。',
  'Choose a PDF, then Process & Download: all pages stack into one tall page. The box sets target width in pt (default 595).');
}
var L={run:function(i,l){var lang=(l==='en'?'en':'zh');var r=String(run(i==null?'':String(i),lang));if(lang==='en')r=r.replace(/[\u3400-\u9fff\uf900-\ufaff]/g,'');return r;}};Object.keys(EXTRA).forEach(function(k){L[k]=EXTRA[k];});root.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;})(typeof window!=='undefined'?window:globalThis);
