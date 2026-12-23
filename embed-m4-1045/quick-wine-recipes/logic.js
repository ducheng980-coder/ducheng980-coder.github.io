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

var D={mojito:['白朗姆 45ml、青柠半个、薄荷叶 8 片、糖 2 勺、苏打水补满；薄荷与糖青柠轻压，加冰加朗姆，苏打补满。','45ml white rum, half a lime, 8 mint leaves, 2 tsp sugar, soda to top; muddle, add ice and rum, top with soda.'],
margarita:['龙舌兰 50ml、橙酒 20ml、青柠汁 15ml、盐边；加冰摇匀滤入杯中。','50ml tequila, 20ml triple sec, 15ml lime juice, salt rim; shake with ice and strain.'],
oldfashioned:['波本 60ml、方糖 1 块、苦精 2 滴、橙皮；糖与苦精化开，加冰与酒搅匀。','60ml bourbon, 1 sugar cube, 2 dashes bitters, orange peel; stir with ice.'],
negroni:['金酒 30ml、金巴利 30ml、甜味美思 30ml；加冰搅匀，橙皮装饰。','30ml gin, 30ml Campari, 30ml sweet vermouth; stir with ice, orange peel.']};
L.run=function(v){var r=D[v.name]||D.mojito;return (CUR==='en'?r[1]:r[0])+'\n'+Z('未成年人禁止饮酒，适量饮用。','Adults only; drink responsibly.')};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
