(function(g){g.reverseTimes=(d,fps=15)=>{let a=[];for(let t=d;t>=0;t-=1/fps)a.push(+t.toFixed(3));return a}; if(typeof module!=='undefined')module.exports=g; else window.L=g;})({});
