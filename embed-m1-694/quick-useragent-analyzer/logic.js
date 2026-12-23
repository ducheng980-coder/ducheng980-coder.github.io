(function(root){
'use strict';

function nums(s){var m=String(s).match(/-?\d+(?:\.\d+)?/g);return m?m.map(Number):[];}
function fmt(n,d){if(!isFinite(n))return String(n);var x=Number(n).toFixed(d==null?6:d);return x.replace(/\.?0+$/,'').replace(/\.$/,'')||'0';}
function pick(lang,zh,en){return lang==='en'?en:zh;}
var EXTRA={};

function parseUA(ua,lang){
 var browser='Unknown',version='',engine='Unknown',os='Unknown',osVer='',device='Desktop',mobile=false;
 var m;
 if(m=ua.match(/Edg(?:e|A|iOS)?\/([\d.]+)/)){browser='Microsoft Edge';version=m[1];}
 else if(m=ua.match(/OPR\/([\d.]+)/)){browser='Opera';version=m[1];}
 else if(m=ua.match(/SamsungBrowser\/([\d.]+)/)){browser='Samsung Internet';version=m[1];}
 else if(m=ua.match(/YaBrowser\/([\d.]+)/)){browser='Yandex Browser';version=m[1];}
 else if(m=ua.match(/MicroMessenger\/([\d.]+)/)){browser=pick(lang,'微信内置浏览器','WeChat WebView');version=m[1];}
 else if(m=ua.match(/QQBrowser\/([\d.]+)/)){browser='QQ Browser';version=m[1];}
 else if(m=ua.match(/Firefox\/([\d.]+)/)){browser='Firefox';version=m[1];}
 else if(m=ua.match(/CriOS\/([\d.]+)/)){browser='Chrome iOS';version=m[1];}
 else if(m=ua.match(/Chrome\/([\d.]+)/)){browser='Chrome';version=m[1];}
 else if(m=ua.match(/Version\/([\d.]+).*Safari/)){browser='Safari';version=m[1];}
 else if(m=ua.match(/MSIE ([\d.]+)/)){browser='Internet Explorer';version=m[1];}
 else if(/Trident/.test(ua)){browser='Internet Explorer 11';}
 if(/AppleWebKit/.test(ua))engine='WebKit / Blink';
 if(/Gecko\/\d/.test(ua)&&/Firefox/.test(ua))engine='Gecko';
 if(/Trident/.test(ua))engine='Trident';
 if(m=ua.match(/Windows NT ([\d.]+)/)){os='Windows';osVer={'10.0':'10 / 11','6.3':'8.1','6.2':'8','6.1':'7','6.0':'Vista','5.1':'XP'}[m[1]]||('NT '+m[1]);}
 else if(m=ua.match(/Android[ /]([\d.]+)/)){os='Android';osVer=m[1];mobile=true;}
 else if(m=ua.match(/(?:iPhone|iPad|iPod).*OS ([\d_]+)/)){os='iOS';osVer=m[1].replace(/_/g,'.');mobile=true;}
 else if(m=ua.match(/Mac OS X ([\d_]+)/)){os='macOS';osVer=m[1].replace(/_/g,'.');}
 else if(/Linux/.test(ua))os='Linux';
 else if(/CrOS/.test(ua))os='ChromeOS';
 if(/iPad|Tablet|SM-T|Tab\b/.test(ua)){device=pick(lang,'平板','Tablet');mobile=true;}
 else if(/Mobile|iPhone|Android.*Mobile/.test(ua)){device=pick(lang,'手机','Phone');mobile=true;}
 else if(mobile)device=pick(lang,'移动设备','Mobile device');
 else device=pick(lang,'电脑','Desktop');
 var cpu=/Win64|x64|WOW64|x86_64|amd64/.test(ua)?'64-bit':(/arm64|aarch64/i.test(ua)?'ARM64':(/i686|i386/.test(ua)?'32-bit':pick(lang,'未标明','not stated')));
 var bot=/bot|crawler|spider|slurp|bingpreview/i.test(ua);
 return {browser:browser,version:version,engine:engine,os:os,osVer:osVer,device:device,mobile:mobile,cpu:cpu,bot:bot};
}

function run(input,lang){
 var ua=input.trim();
 if(!ua)return pick(lang,'请粘贴一条 UserAgent 字符串。','Paste a UserAgent string.');
 var p=parseUA(ua,lang);
 var L1=pick(lang,'浏览器：','Browser: ')+p.browser+(p.version?' '+p.version:'');
 var L2=pick(lang,'渲染引擎：','Engine: ')+p.engine;
 var L3=pick(lang,'操作系统：','OS: ')+p.os+(p.osVer?' '+p.osVer:'');
 var L4=pick(lang,'设备类型：','Device: ')+p.device+(p.mobile?pick(lang,'（移动端）',' (mobile)'):pick(lang,'（桌面端）',' (desktop)'));
 var L5='CPU: '+p.cpu;
 var L6=pick(lang,'爬虫判断：','Bot check: ')+(p.bot?pick(lang,'疑似爬虫/机器人','looks like a bot/crawler'):pick(lang,'未发现爬虫特征','no bot signs found'));
 return [L1,L2,L3,L4,L5,L6].join('\n');
}
var L={run:function(i,l){var lang=(l==='en'?'en':'zh');var r=String(run(i==null?'':String(i),lang));if(lang==='en')r=r.replace(/[\u3400-\u9fff\uf900-\ufaff]/g,'');return r;}};Object.keys(EXTRA).forEach(function(k){L[k]=EXTRA[k];});root.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;})(typeof window!=='undefined'?window:globalThis);
