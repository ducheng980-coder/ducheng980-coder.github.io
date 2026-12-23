function compute(input){input=input||{};const pick=(v,allowed)=>allowed.includes(Number(v))?Number(v):0;
 let items={historyFall:pick(input.historyFall,[0,25]),secondaryDiagnosis:pick(input.secondaryDiagnosis,[0,15]),ambulatoryAid:pick(input.ambulatoryAid,[0,15,30]),ivTherapy:pick(input.ivTherapy,[0,20]),gait:pick(input.gait,[0,10,20]),mentalStatus:pick(input.mentalStatus,[0,15])};
 let score=Object.values(items).reduce((a,b)=>a+b,0);
 let level=score>=51?'high':score>=25?'moderate':'low';
 let levelZh=level==='high'?'高风险':level==='moderate'?'中风险':'低风险';
 let suggestions=level==='high'?['加强陪护、床栏与呼叫铃在手边','夜间照明、清除地面障碍','请医护评估助行器与用药']:level==='moderate'?['起身先坐一会再站','穿防滑鞋、保持通道畅通','定期复评']:['保持活动与肌力训练','居家防滑、照明充足'];
 if(!Object.keys(input).length)return{ok:false,error:'empty',score:0,level:'low',levelZh:'低风险',items,suggestions,message:'请完成评估 / Please complete assessment'};
 return{ok:true,score,max:125,level,levelZh,items,suggestions}}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
