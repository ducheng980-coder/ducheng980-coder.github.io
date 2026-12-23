(function(g){const L={};const NAMES={rK:'帅',rA:'仕',rB:'相',rN:'马',rR:'车',rC:'炮',rP:'兵',bK:'将',bA:'士',bB:'象',bN:'马',bR:'车',bC:'炮',bP:'卒'};
L.name=v=>NAMES[v]||'';
L.init=()=>{let b=Array(90).fill('');let back=['R','N','B','A','K','A','B','N','R'];back.forEach((p,x)=>{b[x]='b'+p;b[81+x]='r'+p});b[19]='bC';b[25]='bC';b[64]='rC';b[70]='rC';[0,2,4,6,8].forEach(x=>{b[27+x]='bP';b[54+x]='rP'});return b};
L.canMove=(b,from,to)=>{if(from===to||!b[from])return false;if(b[to]&&b[to][0]===b[from][0])return false;let fx=from%9,fy=(from/9)|0,tx=to%9,ty=(to/9)|0,dx=Math.abs(tx-fx),dy=Math.abs(ty-fy),p=b[from][1],side=b[from][0];
let between=()=>{let n=0;if(fx===tx){for(let y=Math.min(fy,ty)+1;y<Math.max(fy,ty);y++)if(b[y*9+fx])n++}else if(fy===ty){for(let x=Math.min(fx,tx)+1;x<Math.max(fx,tx);x++)if(b[fy*9+x])n++}return n};
if(p==='R')return (dx===0||dy===0)&&between()===0;
if(p==='C')return (dx===0||dy===0)&&(b[to]?between()===1:between()===0);
if(p==='N'){if(dx===1&&dy===2)return !b[((fy+ty)/2|0)*9+fx];if(dx===2&&dy===1)return !b[fy*9+((fx+tx)/2|0)];return false}
if(p==='B')return dx===2&&dy===2&&!b[((fy+ty)/2)*9+(fx+tx)/2]&&(side==='r'?ty>=5:ty<=4);
if(p==='A')return dx===1&&dy===1&&tx>=3&&tx<=5&&(side==='r'?ty>=7:ty<=2);
if(p==='K')return dx+dy===1&&tx>=3&&tx<=5&&(side==='r'?ty>=7:ty<=2);
if(p==='P'){let fwd=side==='r'?-1:1;if(tx===fx&&ty-fy===fwd)return true;let crossed=side==='r'?fy<=4:fy>=5;return crossed&&dy===0&&dx===1}
return false};
g.L=L;if(typeof module!=='undefined')module.exports=L;})(typeof window!=='undefined'?window:globalThis);