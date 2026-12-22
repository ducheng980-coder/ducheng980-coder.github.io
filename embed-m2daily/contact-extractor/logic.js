(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.ContactLogic=factory();})(typeof self!=='undefined'?self:this,function(){'use strict';

function dedupe(arr){var seen={},out=[];arr.forEach(function(x){var k=x.toLowerCase();if(!seen[k]){seen[k]=1;out.push(x);}});return out;}
function extract(text){text=String(text||'');
 var emails=dedupe(text.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g)||[]);
 var phones=[];var re=/1[3-9]\d{9}/g,m;
 while((m=re.exec(text))!==null){var before=m.index>0?text[m.index-1]:'';var after=text[m.index+m[0].length]||'';
  if(/\d/.test(before)||/\d/.test(after))continue;phones.push(m[0]);}
 phones=dedupe(phones);
 var urls=[];var ure=/https?:\/\/[^\s<>"'，。；、）】》]+|www\.[^\s<>"'，。；、）】》]+/g;
 while((m=ure.exec(text))!==null){var u=m[0].replace(/[.,;:!?)\]}]+$/,'');if(u)urls.push(u);}
 urls=dedupe(urls);
 return{emails:emails,phones:phones,urls:urls,counts:{emails:emails.length,phones:phones.length,urls:urls.length}};}
return{extract:extract,run:extract};

});
