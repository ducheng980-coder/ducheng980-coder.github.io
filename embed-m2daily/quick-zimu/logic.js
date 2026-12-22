(function(root,factory){if(typeof module==='object'&&module.exports){module.exports=factory();}else{root.PinYin=factory();}})(typeof self!=='undefined'?self:this,function(){'use strict';

var DATA={"initials": ["b", "p", "m", "f", "d", "t", "n", "l", "g", "k", "h", "j", "q", "x", "zh", "ch", "sh", "r", "z", "c", "s", "y", "w"], "finals": ["a", "o", "e", "i", "u", "ü", "ai", "ei", "ui", "ao", "ou", "iu", "ie", "üe", "er", "an", "en", "in", "un", "ün", "ang", "eng", "ing", "ong"], "whole": ["zhi", "chi", "shi", "ri", "zi", "ci", "si", "yi", "wu", "yu", "ye", "yue", "yuan", "yin", "yun", "ying"], "tones": [{"base": "a", "forms": ["ā", "á", "ǎ", "à"], "names": ["阴平(第一声)", "阳平(第二声)", "上声(第三声)", "去声(第四声)"]}, {"base": "o", "forms": ["ō", "ó", "ǒ", "ò"], "names": ["阴平", "阳平", "上声", "去声"]}, {"base": "e", "forms": ["ē", "é", "ě", "è"], "names": ["阴平", "阳平", "上声", "去声"]}, {"base": "i", "forms": ["ī", "í", "ǐ", "ì"], "names": ["阴平", "阳平", "上声", "去声"]}, {"base": "u", "forms": ["ū", "ú", "ǔ", "ù"], "names": ["阴平", "阳平", "上声", "去声"]}], "syllables": [["mā", "妈", 1], ["má", "麻", 2], ["mǎ", "马", 3], ["mà", "骂", 4], ["bā", "八", 1], ["bá", "拔", 2], ["bǎ", "把", 3], ["bà", "爸", 4], ["dōng", "东", 1], ["nán", "南", 2], ["xī", "西", 1], ["běi", "北", 3], ["shān", "山", 1], ["shuǐ", "水", 3], ["tiān", "天", 1], ["dì", "地", 4], ["rén", "人", 2], ["kǒu", "口", 3], ["shǒu", "手", 3], ["xīn", "心", 1], ["huā", "花", 1], ["yè", "叶", 4], ["fēng", "风", 1], ["yǔ", "雨", 3], ["xuě", "雪", 3], ["yuè", "月", 4], ["xīng", "星", 1], ["yún", "云", 2], ["hǎi", "海", 3], ["hé", "河", 2]]};
function rng(seed){var t=Math.abs(Math.floor(seed))||1;return function(){t=(t*1103515245+12345)%2147483648;return t/2147483648;};}
function quiz(seed){
 if(!isFinite(seed))throw new Error('种子须为数字');
 var r=rng(seed);var type=r()<0.5?'tone':'syllable';
 var item=DATA.syllables[Math.floor(r()*DATA.syllables.length)];
 var options,answer,question;
 if(type==='tone'){
   question='「'+item[0]+'」（'+item[1]+'）是第几声？';
   options=['第一声（阴平）','第二声（阳平）','第三声（上声）','第四声（去声）'];
   answer=item[2]-1;
 }else{
   question='汉字「'+item[1]+'」的读音是哪个？';
   var pool=DATA.syllables.filter(function(x){return x[0]!==item[0];});
   var opts=[item[0]];
   while(opts.length<4){var c=pool[Math.floor(r()*pool.length)][0];if(opts.indexOf(c)<0)opts.push(c);}
   for(var i=opts.length-1;i>0;i--){var j=Math.floor(r()*(i+1));var tmp=opts[i];opts[i]=opts[j];opts[j]=tmp;}
   options=opts;answer=options.indexOf(item[0]);
 }
 return {type:type,question:question,options:options,answer:answer,syllable:item[0],char:item[1],tone:item[2]};
}
function run(s){
 if(s===undefined||s===null||s==='')return DATA;
 if(typeof s==='object'){if(s.quizSeed!==undefined)return quiz(s.quizSeed);throw new Error('参数须为 quizSeed');}
 if(typeof s!=='string')throw new Error('参数须为字符串');
 if(s.indexOf('quiz:')===0)return quiz(Number(s.slice(5)));
 throw new Error('未知指令，可用 quiz:种子 生成小测验');
}
return {DATA:DATA,run:run,quiz:quiz};

});
