(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.TtsLogic=factory();})(typeof self!=='undefined'?self:this,function(){'use strict';
function clamp(v,lo,hi){if(!isFinite(v))return lo;return Math.min(hi,Math.max(lo,v));}
function splitText(text,maxLen){maxLen=maxLen||180;
 var s=String(text).trim();if(!s)return[];
 var parts=s.match(/[^。！？.!?\n]+[。！？.!?]?/g)||[s];
 var out=[];
 parts.forEach(function(p){p=p.trim();if(!p)return;
  while(p.length>maxLen){out.push(p.slice(0,maxLen));p=p.slice(maxLen);}
  if(p)out.push(p);});
 return out;}
return{splitText:splitText,clamp:clamp};
});
