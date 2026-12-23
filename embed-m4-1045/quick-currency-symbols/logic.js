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

var D=[['CNY','¥','人民币','Chinese yuan'],['USD','$','美元','US dollar'],
 ['EUR','€','欧元','Euro'],['GBP','£','英镑','British pound'],['JPY','¥','日元','Japanese yen'],
 ['HKD','HK$','港币','Hong Kong dollar'],['TWD','NT$','新台币','Taiwan dollar'],
 ['AUD','A$','澳元','Australian dollar'],['CAD','C$','加元','Canadian dollar'],
 ['CHF','CHF','瑞士法郎','Swiss franc'],['SGD','S$','新加坡元','Singapore dollar'],
 ['KRW','₩','韩元','Korean won'],['THB','฿','泰铢','Thai baht'],['INR','₹','印度卢比','Indian rupee'],
 ['RUB','₽','俄罗斯卢布','Russian ruble'],['NZD','NZ$','新西兰元','New Zealand dollar'],
 ['BRL','R$','巴西雷亚尔','Brazilian real'],['ZAR','R','南非兰特','South African rand'],
 ['MXN','Mex$','墨西哥比索','Mexican peso'],['SEK','kr','瑞典克朗','Swedish krona'],
 ['NOK','kr','挪威克朗','Norwegian krone'],['DKK','kr','丹麦克朗','Danish krone'],
 ['PLN','zł','波兰兹罗提','Polish zloty'],['TRY','₺','土耳其里拉','Turkish lira'],
 ['AED','د.إ','阿联酋迪拉姆','UAE dirham'],['SAR','ر.س','沙特里亚尔','Saudi riyal'],
 ['VND','₫','越南盾','Vietnamese dong'],['IDR','Rp','印尼盾','Indonesian rupiah'],
 ['MYR','RM','马来西亚林吉特','Malaysian ringgit'],['PHP','₱','菲律宾比索','Philippine peso']];
L.run=function(v){var kw=S(v.kw).trim().toLowerCase();
 var out=D.filter(function(r){return !kw||r.join(' ').toLowerCase().indexOf(kw)>=0});
 if(!out.length)return Z('没有匹配的货币','No matching currency');
 return out.map(function(r){return r[0]+'  '+r[1]+'  '+(CUR==='en'?r[3]:r[2])}).join('\n')};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
