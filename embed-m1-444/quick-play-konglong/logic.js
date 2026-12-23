(function(g){const L={};L.jumpV=()=>15;
L.step=(s,obs,frame)=>{let y=s.y+s.vy,vy=s.vy-0.8;if(y<=0){y=0;vy=0}let speed=5+Math.min(6,frame/600);let o=obs.map(v=>v-speed).filter(v=>v>-40);if(o.length&&o[o.length-1]<380&&Math.random()<0.02)o.push(720);if(!o.length)o.push(720);return{y,vy,obs:o}};
L.hit=(y,obs)=>y<40&&obs.some(o=>o>55&&o<105);
g.L=L;if(typeof module!=='undefined')module.exports=L;})(typeof window!=='undefined'?window:globalThis);