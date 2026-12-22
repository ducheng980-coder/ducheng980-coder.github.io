(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.ContrastLogic=factory();})(typeof self!=='undefined'?self:this,function(){'use strict';
function parseHex(s){var m=/^#?([0-9a-fA-F]{6})$/.exec(String(s).trim());if(!m)return null;
 var n=parseInt(m[1],16);return[(n>>16)&255,(n>>8)&255,n&255];}
function lum(rgb){var c=rgb.map(function(v){v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4);});
 return 0.2126*c[0]+0.7152*c[1]+0.0722*c[2];}
function check(fg,bg){var a=parseHex(fg),b=parseHex(bg);if(!a||!b)return{error:'invalid'};
 var l1=lum(a),l2=lum(b);var ratio=(Math.max(l1,l2)+0.05)/(Math.min(l1,l2)+0.05);
 return{ratio:Math.round(ratio*100)/100,aaNormal:ratio>=4.5,aaLarge:ratio>=3,aaaNormal:ratio>=7,aaaLarge:ratio>=4.5};}
return{check:check,parseHex:parseHex};
});
