(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.TeleLogic=factory();})(typeof self!=='undefined'?self:this,function(){'use strict';

function stats(text,charsPerMinute){text=String(text||'');var chars=Array.from(text.replace(/\s/g,'')).length;var cpm=Number(charsPerMinute)||240;if(cpm<=0)throw new Error('speed invalid');
 return{chars:chars,lines:text?text.split(/\r?\n/).length:0,estMinutes:chars/cpm};}
return{stats:stats,run:stats};

});
