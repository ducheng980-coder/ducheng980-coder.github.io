(function(g){const L={};const SYM=['⊔','⊓','⊏','⊐','□','⊔̇','⊓̇','⊏̇','⊐̇','⊡','⊔̈','⊓̈','⊏̈','⊐̈','⊞','⋁','⋀','⋂','⋃','⋁̇','⋀̇','⋂̇','⋃̇','⋈','⋉','✚'];
const AL='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
L.enc=s=>[...s.toUpperCase()].map(c=>{let i=AL.indexOf(c);return i<0?c:SYM[i]}).join('');
L.dec=s=>{let r='';let chars=[...s];for(let i=0;i<chars.length;i++){let two=chars[i]+(chars[i+1]||'');let j=SYM.indexOf(two);if(j>=0&&two.length===2&&SYM[j].length===2){r+=AL[j];i++;continue}let k=SYM.indexOf(chars[i]);r+=k>=0?AL[k]:chars[i]}return r};
L.conv=(s,d)=>d>0?L.enc(s):L.dec(s);
L.table=()=>[...AL].map((c,i)=>c+'='+SYM[i]).join('  ');
g.L=L;if(typeof module!=='undefined')module.exports=L;})(typeof window!=='undefined'?window:globalThis);