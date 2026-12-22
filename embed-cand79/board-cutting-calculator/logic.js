(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.BoardLogic=factory();})(typeof self!=='undefined'?self:this,function(){'use strict';
function parseParts(text){var out=[];
 String(text).split(/\n/).forEach(function(line){line=line.trim();if(!line)return;
  var m=/^(\d+(?:\.\d+)?)\s*[xX*×]\s*(\d+(?:\.\d+)?)(?:\s*[xX*×]\s*(\d+))?$/.exec(line);
  if(!m){out.push(null);return;}
  var q=m[3]?+m[3]:1;for(var i=0;i<q;i++)out.push({l:+m[1],w:+m[2]});});
 return out;}
function plan(sl,sw,kerf,text){
 if(!isFinite(sl)||!isFinite(sw)||sl<=0||sw<=0||kerf<0||!isFinite(kerf))return{error:'invalid'};
 var parts=parseParts(text);
 if(!parts.length||parts.indexOf(null)>=0)return{error:'invalid'};
 if(parts.length>2000)return{error:'invalid'};
 for(var i=0;i<parts.length;i++){var p=parts[i];
  if(!((p.l<=sl&&p.w<=sw)||(p.w<=sl&&p.l<=sw)))return{error:'oversize',part:p.l+'x'+p.w};}
 parts.sort(function(a,b){return Math.max(b.l,b.w)-Math.max(a.l,a.w);});
 var sheets=1,shelfY=0,shelfH=0,x=0;
 parts.forEach(function(p){
  var opts=[[p.l,p.w],[p.w,p.l]].filter(function(o){return o[0]<=sl&&o[1]<=sw;});
  var placed=false;
  for(var k=0;k<opts.length;k++){var L=opts[k][0],W=opts[k][1];
   if(x+L<=sl&&shelfY+Math.max(shelfH,W)<=sw){x+=L+kerf;shelfH=Math.max(shelfH,W);placed=true;break;}}
  if(placed)return;
  // new shelf
  shelfY+=shelfH+kerf;x=0;shelfH=0;
  var o=opts[0];
  if(shelfY+o[1]>sw){sheets++;shelfY=0;}
  x=o[0]+kerf;shelfH=o[1];});
 var used=parts.reduce(function(s,p){return s+p.l*p.w;},0);
 return{sheets:sheets,parts:parts.length,yieldRate:used/(sheets*sl*sw)};}
return{plan:plan,parseParts:parseParts};
});
