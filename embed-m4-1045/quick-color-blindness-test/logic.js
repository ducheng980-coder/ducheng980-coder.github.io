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

var FONT={'0':['111','101','101','101','111'],'1':['010','110','010','010','111'],
 '2':['111','001','111','100','111'],'3':['111','001','111','001','111'],
 '4':['101','101','111','001','001'],'5':['111','100','111','001','111'],
 '6':['111','100','111','101','111'],'7':['111','001','010','010','010'],
 '8':['111','101','111','101','111'],'9':['111','101','111','001','111']};
L.run=function(v,H){var answer=S(v.plate||'6');
 var digits=answer.split(''),cellW=3,cols=digits.length*cellW+(digits.length-1),rows=5;
 function isFg(x,y){var di=Math.floor(x/(cellW+1)),lx=x%(cellW+1);
  if(lx>=cellW||di>=digits.length)return false;
  return FONT[digits[di]][y][lx]==='1'}
 var s=12345;function rnd(){s=(s*1664525+1013904223)>>>0;return s/4294967296}
 if(H&&H.canvas){var scale=26,c=H.canvas(cols*scale,rows*scale),ctx=c.getContext('2d');
  ctx.fillStyle='#f8fafc';ctx.fillRect(0,0,cols*scale,rows*scale);
  for(var y=0;y<rows;y++)for(var x=0;x<cols;x++){
   var fg=isFg(x,y);
   ctx.fillStyle=fg?('hsl('+(10+rnd()*25)+',75%,'+(38+rnd()*18)+'%)')
                   :('hsl('+(95+rnd()*45)+',45%,'+(38+rnd()*22)+'%)');
   ctx.beginPath();ctx.arc(x*scale+scale/2,y*scale+scale/2,scale*0.36,0,7);ctx.fill()}}
 var guess=S(v.guess).trim();
 var head=Z('圆点图已在上方画布生成（'+cols+'×'+rows+' 点阵），看图后填你看到的数字再点开始。',
            'Dot plate drawn above ('+cols+'x'+rows+'). Enter the number you see and run again.');
 if(!guess)return head;
 var ok=guess===answer;
 return head+'\n'+(ok?Z('答对了：','Correct: '):Z('与图版数字不一致，图版是 ','Does not match; the plate shows '))+answer+
  '\n'+Z('声明：自绘图版仅供自查参考，不是医学诊断；屏幕色差会影响结果，疑似色觉异常请到眼科做正规检查。',
         'Note: self-drawn plate for self-check only, not a medical diagnosis; screen colors affect results.')};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
