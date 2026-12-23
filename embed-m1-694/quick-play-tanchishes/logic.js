(function(global){
'use strict';

function create(w,h){return{w:w||20,h:h||20,snake:[{x:10,y:10},{x:9,y:10},{x:8,y:10}],dir:{x:1,y:0},food:{x:15,y:10},score:0,alive:true};}
function placeFood(st,seed){var x=seed||Math.floor(Math.random()*1e9);
 for(var tries=0;tries<500;tries++){x=(x*1103515245+12345)%2147483648;
  var fx=x%st.w;x=(x*1103515245+12345)%2147483648;var fy=x%st.h;
  if(!st.snake.some(function(s){return s.x===fx&&s.y===fy;})){st.food={x:fx,y:fy};return st;}}
 return st;}
var DIRS={up:{x:0,y:-1},down:{x:0,y:1},left:{x:-1,y:0},right:{x:1,y:0},
 '上':{x:0,y:-1},'下':{x:0,y:1},'左':{x:-1,y:0},'右':{x:1,y:0},
 w:{x:0,y:-1},s:{x:0,y:1},a:{x:-1,y:0},d:{x:1,y:0}};
function step(st,dirName,seed){if(!st.alive)return st;
 var d=dirName?DIRS[String(dirName).toLowerCase()]||DIRS[dirName]:null;
 if(d&&!(d.x===-st.dir.x&&d.y===-st.dir.y))st.dir=d;
 var head={x:st.snake[0].x+st.dir.x,y:st.snake[0].y+st.dir.y};
 if(head.x<0||head.y<0||head.x>=st.w||head.y>=st.h){st.alive=false;return st;}
 var eats=head.x===st.food.x&&head.y===st.food.y;
 var body=eats?st.snake:st.snake.slice(0,-1);
 if(body.some(function(s){return s.x===head.x&&s.y===head.y;})){st.alive=false;return st;}
 st.snake.unshift(head);
 if(eats){st.score+=10;placeFood(st,seed);}else st.snake.pop();
 return st;}
function run(input,lang){var s=String(input||'').trim();
 if(!s)return lang==='en'?'Press Start and steer with arrow keys or WASD. Eat food to score. Or enter moves like right right up to simulate.'
  :'点开始，用方向键或WASD控制，吃食物得分。也可以输入 right right up 之类步序模拟。';
 var st=create(20,20);var moves=s.split(/[\s,]+/).filter(Boolean);
 moves.forEach(function(m,i){step(st,m,1234+i*77);});
 return lang==='en'?('After '+moves.length+' moves: length '+st.snake.length+', score '+st.score+', '+(st.alive?'still alive.':'game over.'))
  :('走完'+moves.length+'步：蛇长'+st.snake.length+'，得分'+st.score+'，'+(st.alive?'还活着。':'游戏结束。'));}
var EXTRA={create:create,step:step,placeFood:placeFood};

var L={run:run};
if(typeof EXTRA!=='undefined'){for(var k in EXTRA)L[k]=EXTRA[k];}
global.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;
})(typeof window!=='undefined'?window:globalThis);
