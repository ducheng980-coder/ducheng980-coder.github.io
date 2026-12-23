(function(root){
'use strict';

function nums(s){var m=String(s).match(/-?\d+(?:\.\d+)?/g);return m?m.map(Number):[];}
function fmt(n,d){if(!isFinite(n))return String(n);var x=Number(n).toFixed(d==null?6:d);return x.replace(/\.?0+$/,'').replace(/\.$/,'')||'0';}
function pick(lang,zh,en){return lang==='en'?en:zh;}
var EXTRA={};

var DIG='零壹贰叁肆伍陆柒捌玖',UNIT=['','拾','佰','仟'],BIG=['','万','亿','兆'];
function numToRmb(num){
 if(!isFinite(num)||num<0)return null;
 var s=num.toFixed(2),parts=s.split('.'),int=parts[0],frac=parts[1];
 if(int.length>16)return null;
 var out='',groups=[];
 while(int.length>4){groups.unshift(int.slice(-4));int=int.slice(0,-4);}
 groups.unshift(int);
 for(var gi=0;gi<groups.length;gi++){
  var g=groups[gi].padStart(4,'0'),gOut='',zero=false;
  for(var i=0;i<4;i++){var d=+g[i];
   if(d===0){zero=true;}
   else{if(zero&&gOut)gOut+='零';zero=false;gOut+=DIG[d]+UNIT[3-i];}}
  if(gOut){if(out&&g[0]==='0'&&!/零$/.test(out))out+='零';out+=gOut+BIG[groups.length-1-gi];}
  else if(out&&gi<groups.length-1&&!/零$/.test(out))out+='零';
 }
 out=out.replace(/零+$/,'');
 if(!out)out='零';
 out+='元';
 var jiao=+frac[0],fen=+frac[1];
 if(jiao===0&&fen===0)out+='整';
 else{
  if(jiao>0)out+=DIG[jiao]+'角';else if(fen>0)out+='零';
  if(fen>0)out+=DIG[fen]+'分';
 }
 return out;
}
var VAL={'零':0,'壹':1,'贰':2,'叁':3,'肆':4,'伍':5,'陆':6,'柒':7,'捌':8,'玖':9};
var SMALL={'拾':10,'佰':100,'仟':1000};
var BIGV={'万':1e4,'亿':1e8,'兆':1e12};
function rmbToNum(str){
 var s=str.replace(/[人民币整元圆\s]/g,'');
 var frac=0,m;
 if(m=s.match(/([零壹贰叁肆伍陆柒捌玖])角/))frac+=VAL[m[1]]*0.1;
 if(m=s.match(/([零壹贰叁肆伍陆柒捌玖])分/))frac+=VAL[m[1]]*0.01;
 s=s.replace(/[零壹贰叁肆伍陆柒捌玖][角分]/g,'');
 var total=0,section=0,cur=0,seen=false;
 for(var i=0;i<s.length;i++){var ch=s[i];
  if(ch in VAL){cur=VAL[ch];seen=true;}
  else if(ch in SMALL){section+=(cur||1)*SMALL[ch];cur=0;seen=true;}
  else if(ch in BIGV){section+=cur;total+=section*BIGV[ch];section=0;cur=0;seen=true;}
  else return null;
 }
 if(!seen)return null;
 return total+section+cur+frac;
}

function run(input,lang){
 var t=input.trim();
 if(/^[\d,.]+$/.test(t)){
  var n=parseFloat(t.replace(/,/g,'')),r=numToRmb(n);
  if(r===null)return pick(lang,'金额超出支持范围（0 到 9999 兆）。','Amount out of supported range.');
  return pick(lang,'数字金额：','Amount: ')+n.toFixed(2)+'\n'+pick(lang,'人民币大写：','RMB capitals: ')+r;
 }
 var v=rmbToNum(t);
 if(v===null)return pick(lang,'没认出来：请输入数字金额（如 1234.56）或人民币大写（如 壹仟元整）。',
   'Not recognised: enter a numeric amount like 1234.56, or RMB capitals.');
 return pick(lang,'人民币大写：','RMB capitals: ')+t+'\n'+pick(lang,'数字金额：','Numeric amount: ')+v.toFixed(2)+pick(lang,' 元',' yuan');
}
var L={run:function(i,l){var lang=(l==='en'?'en':'zh');var r=String(run(i==null?'':String(i),lang));if(lang==='en')r=r.replace(/[\u3400-\u9fff\uf900-\ufaff]/g,'');return r;}};Object.keys(EXTRA).forEach(function(k){L[k]=EXTRA[k];});root.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;})(typeof window!=='undefined'?window:globalThis);
