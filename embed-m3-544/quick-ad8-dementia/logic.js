const QUESTIONS=['判断力出现问题','兴趣减退/爱好减少','重复相同的话/问题','学习使用工具/电器困难','记不清年月','处理复杂财务困难','记不住约定','日常记忆/思考有问题'];
function compute(input){input=input||{};let a=input.answers;
 if(!Array.isArray(a)||a.length===0)return{ok:false,error:'empty',score:0,total:8,level:'unknown',message:'请回答8个问题 / Please answer 8 questions',questions:QUESTIONS};
 let norm=a.slice(0,8).map(v=>v===true||v===1||v==='yes'||v==='是'?1:0);
 while(norm.length<8)norm.push(0);
 let score=norm.reduce((x,y)=>x+y,0);
 let level=score>=2?'screen_positive':'screen_negative';
 return{ok:true,score,total:8,answers:norm,level,levelZh:score>=2?'筛查阳性（≥2），建议就医进一步评估':'筛查阴性（<2），继续观察',questions:QUESTIONS}}
if(typeof module!=='undefined')module.exports={compute,QUESTIONS};if(typeof window!=='undefined'){window.compute=compute;window.QUESTIONS=QUESTIONS;}
