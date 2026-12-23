(function(g){const L={};L.toU=s=>[...s].map(c=>{let n=c.codePointAt(0);return n<128?c:'\\u'+n.toString(16).padStart(4,'0')}).join('');
L.fromU=s=>s.replace(/\\u([0-9a-fA-F]{4})/g,(m,h)=>String.fromCharCode(parseInt(h,16)));
L.conv=(s,d)=>d>0?L.toU(s):L.fromU(s);
g.L=L;if(typeof module!=='undefined')module.exports=L;})(typeof window!=='undefined'?window:globalThis);