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

var AW={H:1.008,He:4.003,Li:6.94,Be:9.012,B:10.81,C:12.011,N:14.007,O:15.999,F:18.998,Ne:20.180,Na:22.990,Mg:24.305,Al:26.982,Si:28.085,P:30.974,S:32.06,Cl:35.45,K:39.098,Ca:40.078,Cr:51.996,Mn:54.938,Fe:55.845,Co:58.933,Ni:58.693,Cu:63.546,Zn:65.38,Br:79.904,Ag:107.868,I:126.904,Ba:137.327,Au:196.967,Hg:200.592,Pb:207.2};
L.run=function(v){var s=S(v.formula).trim();if(!s)return Z('请输入化学式，如 H2O','Enter a formula like H2O');
 var pos=0;
 function parse(){var total=0;
  while(pos<s.length&&s[pos]!==')'){var ch=s[pos];
   if(ch==='('){pos++;var inner=parse();if(s[pos]!==')')throw new Error('paren');pos++;
    var m1='';while(pos<s.length&&/[0-9]/.test(s[pos]))m1+=s[pos++];
    total+=inner*(m1?parseInt(m1):1)}
   else if(/[A-Z]/.test(ch)){var el=ch;pos++;
    if(pos<s.length&&/[a-z]/.test(s[pos]))el+=s[pos++];
    if(AW[el]===undefined)throw new Error(el);
    var m2='';while(pos<s.length&&/[0-9]/.test(s[pos]))m2+=s[pos++];
    total+=AW[el]*(m2?parseInt(m2):1)}
   else throw new Error(ch)}
  return total}
 try{var mm=parse();if(pos!==s.length)throw new Error('extra');
  return s+Z(' 摩尔质量约 ',' molar mass: ')+fmt(Math.round(mm*1000)/1000)+' g/mol'}
 catch(e){return Z('化学式有误或含未收录元素：','Invalid formula or unlisted element: ')+e.message}};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
