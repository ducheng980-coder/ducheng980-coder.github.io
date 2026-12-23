(function(global){
'use strict';

var FACES=[['U',[0,1,0],'#ffffff'],['D',[0,-1,0],'#ffd500'],['F',[0,0,1],'#009b48'],
['B',[0,0,-1],'#0051ba'],['L',[-1,0,0],'#ff5800'],['R',[1,0,0],'#c41e3a']];
function solvedState(){var s=[];FACES.forEach(function(f){for(var a=-1;a<=1;a++)for(var b=-1;b<=1;b++){
 var p=[0,0,0];var axis=f[1].indexOf(f[1][0]!==0?f[1][0]:f[1][1]!==0?f[1][1]:f[1][2]);
 var others=[0,1,2].filter(function(i){return i!==axis;});
 p[axis]=f[1][axis];p[others[0]]=a;p[others[1]]=b;
 s.push({p:p,n:f[1].slice(),c:f[2],f:f[0]});}});return s;}
function rotVec(v,axis,dir){var x=v[0],y=v[1],z=v[2];
 if(axis===0)return dir>0?[x,-z,y]:[x,z,-y];
 if(axis===1)return dir>0?[z,y,-x]:[-z,y,x];
 return dir>0?[-y,x,z]:[y,-x,z];}
var MOVES={U:[1,1,-1],D:[1,-1,1],R:[0,1,-1],L:[0,-1,1],F:[2,1,-1],B:[2,-1,1]};
function applyMove(state,move){var base=move[0].toUpperCase();var spec=MOVES[base];if(!spec)return state;
 var times=move.indexOf('2')>=0?2:1;var dir=spec[2]*(move.indexOf("'")>=0?-1:1);
 var s=state.map(function(st){return{p:st.p.slice(),n:st.n.slice(),c:st.c,f:st.f};});
 for(var t=0;t<times;t++){s.forEach(function(st){if(st.p[spec[0]]===spec[1]){
   st.p=rotVec(st.p,spec[0],dir);st.n=rotVec(st.n,spec[0],dir);}});}
 return s;}
function applySeq(state,seq){String(seq||'').trim().split(/\s+/).filter(Boolean).forEach(function(m){state=applyMove(state,m);});return state;}
function isSolved(state){return FACES.every(function(f){var cols=state.filter(function(st){
 return st.n[0]===f[1][0]&&st.n[1]===f[1][1]&&st.n[2]===f[1][2];}).map(function(st){return st.c;});
 return cols.every(function(c){return c===cols[0];});});}
function scramble(seed){var names=['U','D','L','R','F','B'];var s=solvedState();var seq=[];var x=seed||12345;
 for(var i=0;i<20;i++){x=(x*1103515245+12345)%2147483648;var m=names[x%6]+(x%3===0?"'":'');seq.push(m);s=applyMove(s,m);}
 return{state:s,seq:seq.join(' ')};}
function faceColors(state,face){var f=FACES.filter(function(x){return x[0]===face;})[0];
 var axis=f[1].findIndex(function(v){return v!==0;});
 var others=[0,1,2].filter(function(i){return i!==axis;});
 var cells=state.filter(function(st){return st.n[0]===f[1][0]&&st.n[1]===f[1][1]&&st.n[2]===f[1][2];});
 cells.sort(function(a,b){return (a.p[others[0]]-b.p[others[0]])||(a.p[others[1]]-b.p[others[1]]);});
 return cells.map(function(st){return st.c;});}
function run(input,lang){var s=String(input||'').trim();
 if(!s||s==='打乱'||s.toLowerCase()==='scramble'){var sc=scramble(Date.now()%100000);
  return (lang==='en'?('Scrambled with: '+sc.seq+'\nUse the buttons below to turn faces and solve it. Solved: '+isSolved(sc.state))
   :('已打乱，公式：'+sc.seq+'\n用下方按钮转动各面还原。是否已还原：'+(isSolved(sc.state)?'是':'否')));}
 var st=applySeq(solvedState(),s);
 return (lang==='en'?('Applied "'+s+'" to a solved cube. Solved: '+isSolved(st)+'. Undo with the reverse moves.')
  :('已对还原魔方执行「'+s+'」。是否仍还原：'+(isSolved(st)?'是':'否')+'。可用逆公式还原。'));}
var EXTRA={solvedState:solvedState,applyMove:applyMove,applySeq:applySeq,isSolved:isSolved,scramble:scramble,faceColors:faceColors};

var L={run:run};
if(typeof EXTRA!=='undefined'){for(var k in EXTRA)L[k]=EXTRA[k];}
global.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;
})(typeof window!=='undefined'?window:globalThis);
