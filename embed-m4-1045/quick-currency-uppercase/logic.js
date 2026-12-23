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

var CURNAME={CNY:['人民币','Chinese yuan'],USD:['美元','US dollars'],EUR:['欧元','euros'],
 JPY:['日元','Japanese yen'],GBP:['英镑','British pounds'],HKD:['港币','Hong Kong dollars'],
 AUD:['澳元','Australian dollars'],CAD:['加元','Canadian dollars'],CHF:['瑞士法郎','Swiss francs'],
 SGD:['新加坡元','Singapore dollars'],KRW:['韩元','Korean won'],THB:['泰铢','Thai baht'],
 INR:['印度卢比','Indian rupees'],RUB:['俄罗斯卢布','Russian rubles'],NZD:['新西兰元','New Zealand dollars']};
function zhUpper(n){var dig='零壹贰叁肆伍陆柒捌玖',unit=['','拾','佰','仟'],big=['','万','亿','兆'];
 if(n===0)return '零';
 var s=String(n),out='',zero=false;
 for(var i=0;i<s.length;i++){var d=+s[i],pos=s.length-1-i;
  if(d===0){zero=true}
  else{if(zero&&out)out+='零';zero=false;out+=dig[d]+unit[pos%4]}
  if(pos%4===0&&pos>0){var seg=s.slice(Math.max(0,i-3),i+1);
   if(+seg!==0)out+=big[pos/4];zero=false}}
 return out}
function enWords(n){var ones=['zero','one','two','three','four','five','six','seven','eight','nine','ten',
 'eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
 var tens=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
 function under1000(x){var p=[];
  if(x>=100){p.push(ones[Math.floor(x/100)]+' hundred');x%=100}
  if(x>=20){p.push(tens[Math.floor(x/10)]+(x%10?'-'+ones[x%10]:''))}
  else if(x>0)p.push(ones[x]);
  return p.join(' ')}
 if(n===0)return 'zero';
 var scales=['','thousand','million','billion'],parts=[],i=0;
 while(n>0){var chunk=n%1000;
  if(chunk)parts.unshift(under1000(chunk)+(scales[i]?' '+scales[i]:''));
  n=Math.floor(n/1000);i++}
 return parts.join(' ')}
L.run=function(v){var x=N(v.amount,NaN);
 if(!isFinite(x)||x<0||x>999999999999)return Z('请输入 0 到 9999 亿之间的金额','Enter an amount between 0 and 999,999,999,999');
 var name=CURNAME[v.cur]||CURNAME.CNY;
 var intPart=Math.floor(x),cents=Math.round((x-intPart)*100);
 if(cents===100){intPart++;cents=0}
 var jiao=Math.floor(cents/10),fen=cents%10;
 var zh=name[0]+zhUpper(intPart)+'元'+(cents===0?'整':(jiao?zhUpper(jiao)+'角':'零')+(fen?zhUpper(fen)+'分':''));
 var en=enWords(intPart)+' '+name[1]+(cents?' and '+cents+'/100':' only');
 en=en[0].toUpperCase()+en.slice(1);
 return CUR==='en'?en:zh+'\n'+en};

var _run=L.run;
L.run=function(v,H,lang){CUR=(lang==='en')?'en':'zh';return _run(v||{},H||{},CUR)};
if(typeof module!=="undefined"&&module.exports){module.exports=L}
root.Logic=L;
})(typeof window!=="undefined"?window:globalThis);
