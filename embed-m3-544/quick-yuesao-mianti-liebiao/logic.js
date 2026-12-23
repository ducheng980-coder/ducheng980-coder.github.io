(function(root){'use strict';

var BASE=[['资质','请出示身份证、健康证/体检报告、育婴或母婴护理证书原件，核对姓名与有效期'],['经验','带过几个新生儿？最近一单何时、何地？能否提供可核实的雇主评价？'],['喂养','母乳喂养如何协助衔接？奶瓶奶具如何清洗消毒？'],['睡眠','新生儿夜间醒来如何处理？如何记录喂养与睡眠？'],['黄疸/脐带','脐带护理和黄疸观察怎么做？出现什么情况会建议就医？'],['产妇护理','月子餐、伤口观察、恶露观察能做哪些？边界是什么？'],['卫生','进门洗手、衣物、手机使用、访客接待有什么习惯？'],['作息','工作时段、休息、夜班安排和替班方案是什么？'],['费用','总价包含什么？节假日、提前下户、续约如何计费？'],['合同','是否签合同？定金、退款、提前解约条款如何写？'],['突发','宝宝呛奶、发热或产妇不适时，第一步做什么、联系谁？'],['饮食忌口','家里饮食习惯/忌口能否配合？做饭口味如何沟通？']];
var TRAP=[['陷阱题','“保证宝宝整夜不醒/保证下奶量”——警惕过度承诺，请对方说明依据与边界'],['陷阱题','“不用签合同、口头就行”——警惕无保障，要求书面约定'],['陷阱题','证书只给照片不给原件核对——要求现场核原件']];
function compute(input){input=input||{};var qs=BASE.map(function(x){return{category:x[0],question:x[1],trap:false}});
 if(input.twins)qs.push({category:'双胞胎',question:'双胞胎喂养/睡眠错峰如何安排？是否需要增派人手、如何计费？',trap:false});
 if(input.breastfeeding)qs.push({category:'母乳',question:'堵奶、乳头疼痛时如何协助？何时建议看医生/哺乳顾问？',trap:false});
 if(input.cesarean)qs.push({category:'剖宫产',question:'剖宫产术后活动、伤口观察与抱娃姿势如何协助？',trap:false});
 if(Number(input.experienceYears)>0&&Number(input.experienceYears)<2)qs.push({category:'经验核实',question:'经验较少时，遇到不会处理的情况向谁求助？',trap:false});
 TRAP.forEach(function(x){qs.push({category:x[0],question:x[1],trap:true})});
 return{count:qs.length,questions:qs,checklist:['核原件','签书面合同','明确费用与退款','明确休息与替班','异常情况就医优先'],note:'面试参考清单，非资质认证；健康问题请遵医嘱'};}

var api={compute:compute};if(typeof module!=='undefined'&&module.exports)module.exports=api;root.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
