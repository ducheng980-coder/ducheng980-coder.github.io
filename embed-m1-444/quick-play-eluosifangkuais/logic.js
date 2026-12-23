(function(g){const L={};L.SHAPES=[[[0,0],[1,0],[2,0],[3,0]],[[0,0],[1,0],[0,1],[1,1]],[[0,0],[1,0],[2,0],[1,1]],[[1,0],[2,0],[0,1],[1,1]],[[0,0],[1,0],[1,1],[2,1]],[[0,0],[0,1],[1,1],[2,1]],[[2,0],[0,1],[1,1],[2,1]]];
L.rotate=cells=>cells.map(([x,y])=>[-y,x]);
L.collide=(board,cells,ox,oy)=>cells.some(([x,y])=>{let nx=x+ox,ny=y+oy;return nx<0||nx>=10||ny>=20||(ny>=0&&board[ny][nx])});
L.clearLines=board=>{let kept=board.filter(r=>r.some(v=>!v));let cleared=20-kept.length;while(kept.length<20)kept.unshift(Array(10).fill(0));return{board:kept,cleared}};
g.L=L;if(typeof module!=='undefined')module.exports=L;})(typeof window!=='undefined'?window:globalThis);