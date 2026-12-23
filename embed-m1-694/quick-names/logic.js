const SUR='王李张刘陈杨黄赵周吴徐孙胡朱高林何郭马罗梁宋郑谢韩唐冯于董萧程曹袁邓许傅沈曾彭吕苏卢蒋蔡贾丁魏薛叶阎余潘杜戴夏钟汪田任姜范方石姚谭廖邹熊金陆郝孔白崔康毛邱秦江史顾侯邵孟龙万段雷钱汤尹黎易常武莫贺赖龚文'.split('');
const M='伟强磊洋勇杰涛明超华建国志军晓东海天宇浩然子涵一诺欣怡可馨雨泽宇轩浩宇子睿晨曦'.split('');
const F='芳娜敏静丽艳娟玲桂丹萍红玉英华慧巧美娜静淑惠珠翠雅芝玉萍红娥玲芬芳燕彩春菊兰凤洁梅琳素云莲真环雪荣爱妹霞香月莺媛艳瑞凡佳嘉琼勤珍贞莉桂娣叶璧璐娅琦晶妍茜秋珊莎锦黛青倩婷姣婉娴瑾颖露瑶怡婵雁蓓纨仪荷丹蓉眉君琴蕊薇菁梦岚苑婕馨瑗琰韵融园艺咏卿聪澜纯毓悦昭冰爽琬茗羽希宁欣飘育滢馥筠柔竹霭凝晓欢霄枫芸菲寒伊亚宜可姬舒影荔枝思丽秀娟英华慧'.split('');
const ENM=['James','Liam','Noah','Oliver','Elijah','Lucas','Mason','Ethan','Alexander','Henry','Owen','Daniel','Leo','Ryan','Adam','Luke','Jack','Oscar','Hugo','Felix','Victor','Arthur','George','Harry','Charlie','Thomas','Edward','Albert','Frank','Walter'];
const ENF=['Emma','Olivia','Ava','Sophia','Isabella','Mia','Evelyn','Harper','Luna','Ella','Grace','Chloe','Lily','Aria','Scarlett','Hannah','Nora','Camila','Aurora','Violet','Clara','Ruby','Eva','Iris','Maya','Zoe','Layla','Nina','Sara','Julia'];
const ENL=['Smith','Johnson','Brown','Taylor','Miller','Davis','Garcia','Wilson','Moore','Anderson','Thomas','Jackson','White','Harris','Martin','Clark','Lewis','Walker','Hall','Allen','Young','King','Wright','Scott','Torres','Nguyen','Hill','Adams','Baker','Nelson'];
function rnd(a){return a[Math.floor(Math.random()*a.length)]}
function run(input,lang){const s=String(input||'');const en=lang==='en';let n=parseInt((s.match(/\d+/)||[10])[0]);n=Math.min(50,Math.max(1,n));
 const female=/女|female|girl/i.test(s),male=/男|male|boy/i.test(s)&&!female;const out=[];
 for(let i=0;i<n;i++){const isF=female||(!male&&Math.random()<0.5);
  if(en)out.push(rnd(isF?ENF:ENM)+' '+rnd(ENL)+' ('+(isF?'female':'male')+')');
  else out.push(rnd(SUR)+rnd(isF?F:M)+(Math.random()<0.6?rnd(isF?F:M):'')+'（'+(isF?'女':'男')+'）');}
 return (en?('Generated '+n+' names:\n'):('已生成 '+n+' 个姓名：\n'))+out.join('\n');}
const L={run};if(typeof module!=='undefined')module.exports=L;
