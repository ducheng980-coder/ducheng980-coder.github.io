(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}
function r2(n){return Math.round(n*100)/100;}
function r4(n){return Math.round(n*10000)/10000;}
function err(m){return {ok:false,error:m,lines:[{zh:'输入无效，请检查后重试。',en:'Invalid input, please check and retry.'}]};}
function L(lines,zh,en){lines.push({zh:String(zh),en:String(en)});}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

var PINYIN={'学':'xué','习':'xí','汉':'hàn','字':'zì','朋':'péng','友':'yǒu','学2':'','校':'xiào','老':'lǎo','师':'shī','同':'tóng','家':'jiā','人':'rén','大':'dà','小':'xiǎo','上':'shàng','下':'xià','天':'tiān','地':'dì','日':'rì','月':'yuè','山':'shān','水':'shuǐ','火':'huǒ','木':'mù','金':'jīn','土':'tǔ','中':'zhōng','国':'guó','我':'wǒ','你':'nǐ','他':'tā','她':'tā','们':'men','好':'hǎo','爱':'ài','心':'xīn','书':'shū','读':'dú','写':'xiě','听':'tīng','说':'shuō','看':'kàn','走':'zǒu','跑':'pǎo','吃':'chī','喝':'hē','睡':'shuì','起':'qǐ','早':'zǎo','晚':'wǎn','春':'chūn','夏':'xià','秋':'qiū','冬':'dōng','花':'huā','草':'cǎo','树':'shù','鸟':'niǎo','鱼':'yú','猫':'māo','狗':'gǒu','马':'mǎ','牛':'niú','羊':'yáng','红':'hóng','黄':'huáng','蓝':'lán','绿':'lǜ','白':'bái','黑':'hēi','一':'yī','二':'èr','三':'sān','四':'sì','五':'wǔ','六':'liù','七':'qī','八':'bā','九':'jiǔ','十':'shí','百':'bǎi','千':'qiān','万':'wàn','爸':'bà','妈':'mā','哥':'gē','姐':'jiě','弟':'dì','妹':'mèi','儿':'ér','女':'nǚ','男':'nán','生':'shēng','年':'nián','今':'jīn','明':'míng','昨':'zuó','时':'shí','间':'jiān','快':'kuài','乐':'lè','高':'gāo','兴':'xìng','新':'xīn','旧':'jiù','长':'cháng','短':'duǎn','多':'duō','少':'shǎo','来':'lái','去':'qù','回':'huí','到':'dào','在':'zài','有':'yǒu','没':'méi','是':'shì','不':'bù','的':'de','了':'le','吗':'ma','呢':'ne','啊':'a','很':'hěn','真':'zhēn','太':'tài','最':'zuì','更':'gèng','也':'yě','都':'dōu','和':'hé','与':'yǔ','或':'huò','但':'dàn','因':'yīn','为':'wèi','所':'suǒ','以':'yǐ','可':'kě','能':'néng','会':'huì','要':'yào','想':'xiǎng','知':'zhī','道':'dào','认':'rèn','识':'shí','语':'yǔ','文':'wén','数':'shù','英':'yīng','音':'yīn','乐2':'','画':'huà','歌':'gē','舞':'wǔ','玩':'wán','笑':'xiào','哭':'kū','忙':'máng','累':'lèi','饿':'è','渴':'kě','冷':'lěng','热':'rè','晴':'qíng','雨':'yǔ','雪':'xuě','风':'fēng','云':'yún','电':'diàn','车':'chē','船':'chuán','飞':'fēi','机':'jī','门':'mén','窗':'chuāng','桌':'zhuō','椅':'yǐ','床':'chuáng','房':'fáng','屋':'wū','路':'lù','桥':'qiáo','城':'chéng','市':'shì','村':'cūn','河':'hé','海':'hǎi','湖':'hú','林':'lín','田':'tián','园':'yuán','公':'gōng','园2':''};
function compute(input){input=input||{};var reps=Math.min(12,Math.max(1,Math.round(num(input.repeats)||5)));
 var words=String(input.words||'').split(/[\s,，、]+/).filter(Boolean);
 if(!words.length)return err('empty');
 var lines=[],unknown=0;
 words.forEach(function(w){var chars=w.split('');
  var py=chars.map(function(c){if(PINYIN[c])return PINYIN[c];unknown++;return '?';}).join(' ');
  L(lines,w+' 拼音：'+py,w+' pinyin: '+py);
  chars.forEach(function(c){var trace=[];for(var i=0;i<reps;i++)trace.push(c);
   L(lines,c+'（'+(PINYIN[c]||'?')+'）描红：'+trace.join(' '),c+' ('+(PINYIN[c]||'?')+') trace: '+trace.join(' '));});});
 if(unknown)L(lines,'注：'+unknown+' 个字不在内置常用字表，拼音标 ?，请查字典补全。','Note: '+unknown+' character(s) not in the built-in table, marked ?; check a dictionary.');
 return {ok:true,words:words,unknown:unknown,lines:lines};}

var api={compute:compute,esc:esc};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
