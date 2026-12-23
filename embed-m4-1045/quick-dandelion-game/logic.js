(function(root){
"use strict";
var L={},CUR='zh';
function Z(a,b){return CUR==='en'?b:a}
function S(v){return v==null?'':String(v)}
function N(v,d){var x=parseFloat(v);return isFinite(x)?x:(d===undefined?0:d)}
function fmt(x){if(!isFinite(x))return String(x);var r=Math.round(x*1e6)/1e6;return String(r)}
function lines(s){return S(s).split(/\r?\n/)}
function esc(s){return S(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function needFile(f){if(!f)throw new Error(Z('请先选择文件','Please choose a file first'))}
function cap(s,n){s=S(s);if(s.length>(n||200000))throw new Error(Z('输入过长，上限 '+(n||200000)+' 字符','Input too long, limit '+(n||200000)+' chars'));return s}

L.run=function(v,H){var blows=Math.floor(N(v.blows,0)),power=N(v.power,5);
 if(blows<0||blows>100||power<1||power>10)return Z('次数或力度超出范围','Blows or strength out of range');
 var left=100;
 for(var i=0;i<blows;i++)left=left*(1-power/25);
 left=Math.round(left);
 var bar='';for(var j=0;j<20;j++)bar+=j<left/5?'●':'○';
 if(H&&H.canvas){var c=H.canvas(360,300),ctx=c.getContext('2d');
  ctx.strokeStyle='#65a30d';ctx.lineWidth=4;ctx.beginPath();
  ctx.moveTo(180,300);ctx.lineTo(180,170);ctx.stroke();
  var s=999;function rnd(){s=(s*1664525+1013904223)>>>0;return s/4294967296}
  for(var k=0;k<100;k++){var ang=rnd()*6.283,rad=20+rnd()*55;
   var x=180+Math.cos(ang)*rad,y=130+Math.sin(ang)*rad*0.8;
   ctx.fillStyle=k<left?'#e2e8f0':'rgba(226,232,240,0.15)';
   ctx.beginPath();ctx.arc(x,y,4,0,7);ctx.fill()}}
 return Z('蒲公英种子还剩约 ','Seeds left about ')+left+' / 100\n'+bar+'\n'+
  (left===0?Z('全吹光啦！改小次数再玩。','All blown away! Lower the blows to play again.')
           :Z('再加大次数或力度试试。','Try more blows or stronger puffs.'))+'\n'+
  Z('本地版用次数/力度代替麦克风，不申请录音权限。','Local version uses blows/strength instead of a microphone; no recording permission.')};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
