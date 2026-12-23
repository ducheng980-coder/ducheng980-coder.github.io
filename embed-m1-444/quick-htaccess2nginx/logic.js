(function(g){const L={};L.convert=s=>s.split(/\r?\n/).map(l=>{l=l.trim();let m;
if(!l||l.startsWith('#'))return l;
if(/^RewriteEngine/i.test(l))return '# rewrite engine on (nginx: built in)';
if(m=l.match(/^RewriteRule\s+(\S+)\s+(\S+)(?:\s+\[([^\]]*)\])?/i)){let f=m[3]||'';let code=/R=301/.test(f)?'permanent':/R/.test(f)?'redirect':'last';let pat=m[1].startsWith('^')?m[1]:'^'+m[1];return `rewrite ${pat} ${m[2].replace(/\$(\d)/g,'$$$1')} ${code};`}
if(m=l.match(/^Redirect\s+(\d+)\s+(\S+)\s+(\S+)/i))return `location = ${m[2]} { return ${m[1]} ${m[3]}; }`;
if(m=l.match(/^ErrorDocument\s+(\d+)\s+(\S+)/i))return `error_page ${m[1]} ${m[2]};`;
if(m=l.match(/^RewriteCond/i))return '# manual check: '+l;
return '# unsupported, manual check: '+l}).join('\n');
g.L=L;if(typeof module!=='undefined')module.exports=L;})(typeof window!=='undefined'?window:globalThis);