(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.NineGridLogic=factory();})(typeof self!=='undefined'?self:this,function(){'use strict';
function tiles(w,h){if(!w||!h||w<3||h<3)return[];
 var out=[];for(var r=0;r<3;r++)for(var c=0;c<3;c++){
  var x=Math.floor(c*w/3),y=Math.floor(r*h/3);
  var x2=Math.floor((c+1)*w/3),y2=Math.floor((r+1)*h/3);
  out.push({x:x,y:y,w:x2-x,h:y2-y});}
 return out;}
return{tiles:tiles};
});
