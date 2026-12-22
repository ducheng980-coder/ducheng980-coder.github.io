(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.RegexLogic=factory();})(typeof self!=='undefined'?self:this,function(){'use strict';
function run(pattern,flags,text){
 pattern=String(pattern);text=String(text);flags=String(flags||'');
 if(pattern.length>1000||text.length>20000)return{error:'too-long'};
 flags=flags.replace(/[^gimsuy]/g,'');if(flags.indexOf('g')<0)flags+='g';
 var re;try{re=new RegExp(pattern,flags);}catch(e){return{error:'bad-pattern',message:e.message};}
 var out=[],m,guard=0;
 while((m=re.exec(text))!==null&&guard<1000){guard++;
  out.push({text:m[0],index:m.index,groups:Array.prototype.slice.call(m,1)});
  if(m[0]==='')re.lastIndex++;}
 return{matches:out};}
return{run:run};
});
