(function(root){'use strict';

function compute(input){input=input||{};var days=Math.max(1,Math.min(14,Number(input.days)||3)),twins=!!input.twins,bf=input.breastfeeding!==false;
 var mult=twins?2:1;
 var mom=[['产妇卫生巾/安心裤',days*6],['一次性内裤',days*2],['哺乳内衣',2],['出院衣物',1],['洗漱用品',1],['吸管杯',1]];
 if(bf)mom.push(['防溢乳垫',days*4],['乳头膏（遵医嘱选用）',1]);
 if(input.deliveryType==='cesarean')mom.push(['收腹带（遵医嘱）',1],['宽松高腰内裤',days]);
 var baby=[['新生儿纸尿裤',days*8*mult],['52码连体衣',3*mult],['包被/襁褓巾',2*mult],['婴儿湿巾/棉柔巾（包）',2],['小方巾',4*mult]];
 var docs=[['身份证',1],['医保卡/社保卡',1],['产检资料',1],['银行卡/支付方式',1],['手机充电器',1]];
 function fmt(a){return a.map(function(x){return{item:x[0],qty:x[1]}})}
 return{days:days,twins:twins,mom:fmt(mom),baby:fmt(baby),documents:fmt(docs),totalItems:mom.length+baby.length+docs.length,note:'清单参考，各医院要求不同，请以医院通知为准'};}

var api={compute:compute};if(typeof module!=='undefined'&&module.exports)module.exports=api;root.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
