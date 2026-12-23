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

var G=[['Alpha','Α','α'],['Beta','Β','β'],['Gamma','Γ','γ'],['Delta','Δ','δ'],['Epsilon','Ε','ε'],['Zeta','Ζ','ζ'],['Eta','Η','η'],['Theta','Θ','θ'],['Iota','Ι','ι'],['Kappa','Κ','κ'],['Lambda','Λ','λ'],['Mu','Μ','μ'],['Nu','Ν','ν'],['Xi','Ξ','ξ'],['Omicron','Ο','ο'],['Pi','Π','π'],['Rho','Ρ','ρ'],['Sigma','Σ','σ'],['Tau','Τ','τ'],['Upsilon','Υ','υ'],['Phi','Φ','φ'],['Chi','Χ','χ'],['Psi','Ψ','ψ'],['Omega','Ω','ω']];
L.run=function(v){var q=S(v.q).trim().toLowerCase();
 var rows=q?G.filter(function(g){return g[0].toLowerCase()===q||g[1]===S(v.q).trim()||g[2]===S(v.q).trim()}):G;
 if(!rows.length)return Z('没找到，试试 alpha、pi、omega 或直接输入字母','Not found; try alpha, pi, omega or the letter itself');
 return rows.map(function(g){return g[1]+' '+g[2]+'  '+g[0]}).join('\n')};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
