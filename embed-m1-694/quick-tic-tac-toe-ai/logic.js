(function(global){
'use strict';

function winner(b){var L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
 for(var i=0;i<8;i++){var a=L[i];if(b[a[0]]&&b[a[0]]===b[a[1]]&&b[a[1]]===b[a[2]])return b[a[0]];}
 return b.every(function(c){return c;})?'draw':null;}
function minimax(b,turn){var w=winner(b);if(w==='O')return{score:10};if(w==='X')return{score:-10};if(w==='draw')return{score:0};
 var best=turn==='O'?{score:-99}:{score:99};
 for(var i=0;i<9;i++){if(!b[i]){b[i]=turn;var r=minimax(b,turn==='O'?'X':'O');b[i]='';
  if(turn==='O'?r.score>best.score:r.score<best.score)best={score:r.score,move:i};}}
 return best;}
function bestMove(b){var bb=b.slice();var r=minimax(bb,'O');return r.move===undefined?-1:r.move;}
function parse(s){var t=String(s||'').toUpperCase().replace(/[^XO.\-_ ]/g,'');var b=[];
 for(var i=0;i<9;i++){var c=t[i];b.push(c==='X'||c==='O'?c:'');}return b;}
function show(b){var r=[];for(var i=0;i<3;i++)r.push(b.slice(i*3,i*3+3).map(function(c){return c||'.';}).join(' '));return r.join('\n');}
function run(input,lang){var b=parse(input);var w=winner(b);
 if(!String(input||'').trim())return lang==='en'?'Play on the board below (you are X), or enter a 9-character board like XX.O..... to get the computer move.':'在下方棋盘下棋（你是X），或输入9格棋盘如 XX.O..... 让电脑走一步。';
 if(w)return show(b)+'\n'+(lang==='en'?(w==='draw'?'Draw.':w+' wins.'):((w==='draw'?'平局。':w+' 获胜。')));
 var m=bestMove(b);if(m>=0)b[m]='O';w=winner(b);
 return show(b)+'\n'+(lang==='en'?('Computer (O) plays cell '+(m+1)+'.'+(w?(w==='draw'?' Draw.':' '+w+' wins.'):' Your turn.'))
   :('电脑（O）下在第'+(m+1)+'格。'+(w?(w==='draw'?'平局。':w+' 获胜。'):'轮到你了。')));}
var EXTRA={winner:winner,bestMove:bestMove,parse:parse};

var L={run:run};
if(typeof EXTRA!=='undefined'){for(var k in EXTRA)L[k]=EXTRA[k];}
global.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;
})(typeof window!=='undefined'?window:globalThis);
