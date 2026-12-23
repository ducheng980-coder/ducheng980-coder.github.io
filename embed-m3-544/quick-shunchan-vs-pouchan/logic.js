(function(root){'use strict';

var ROWS=[['恢复','通常较快，产后可较早活动（因人而异）','术后恢复较慢，需伤口护理'],['疼痛','分娩过程中宫缩痛，可咨询镇痛选项','术后伤口痛，需镇痛管理'],['住院','通常较短（以医院评估为准）','通常较长（以医院评估为准）'],['再次妊娠','一般间隔要求相对宽松（遵医嘱）','子宫疤痕需评估间隔与分娩方式（遵医嘱）'],['适用情形','无剖宫产指征时通常优先考虑','有医学指征时由医生建议']];
function compute(input){input=input||{};var topics=[];
 if(input.priorCesarean)topics.push('既往剖宫产：本次分娩方式与子宫疤痕评估');
 if(input.breech)topics.push('胎位：臀位/横位时的分娩方案');
 if(input.multiple)topics.push('多胎妊娠的分娩方案与风险');
 if(input.placenta)topics.push('胎盘位置（如前置胎盘）的分娩方案');
 if(input.fearPain)topics.push('分娩镇痛选项、适用条件与预约方式');
 if(input.recoveryConcern)topics.push('产后恢复、伤口/会阴护理与复查安排');
 if(!topics.length)topics.push('向产科医生确认：胎位、胎儿大小、骨盆条件、既往病史');
 return{comparison:ROWS.map(function(r){return{aspect:r[0],vaginal:r[1],cesarean:r[2]}}),talkToDoctor:topics,recommendation:null,note:'本工具不推荐分娩方式。分娩方式须由产科医生结合检查评估决定，请遵医嘱。'};}

var api={compute:compute};if(typeof module!=='undefined'&&module.exports)module.exports=api;root.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
