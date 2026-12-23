(function(root,factory){if(typeof module!=='undefined'&&module.exports){module.exports=factory()}else{root.ToolLogic=factory()}})(typeof self!=='undefined'?self:this,function(){
'use strict';

var DATA={curves:{B:{range:'3–5 In',use:'照明/长线缆'},C:{range:'5–10 In',use:'照明插座等常规负载'},D:{range:'10–20 In',use:'电机/变压器等冲击负载'}},
 frames:{DZ47:{name:'小型断路器(MCB)',breaking_kA_ref:6},C65:{name:'小型断路器(MCB)',breaking_kA_ref:6},IC65:{name:'小型断路器(MCB)',breaking_kA_ref:6},NB1:{name:'小型断路器(MCB)',breaking_kA_ref:6},NXB:{name:'小型断路器(MCB)',breaking_kA_ref:6},DZ158:{name:'小型断路器(MCB)',breaking_kA_ref:6}}};
function compute(input){input=input||{};var s=String(input.code==null?'':input.code).trim().toUpperCase();
 if(!s)return{ok:false,error:'请输入断路器型号 / Enter a breaker model'};
 var m=s.match(/([A-Z]+\d*)\s*(LE)?\s*-?\s*(\d+)?\b[^A-Z]*([BCD])\s*(\d+(?:\.\d+)?)/);
 if(!m)return{ok:false,error:'无法解析，请按 DZ47-63 C16/2P 格式输入 / Cannot parse; use e.g. DZ47-63 C16/2P'};
 var series=m[1],leak=!!m[2]||/LE/.test(s.split(/[BCD]\d/)[0]),frame=m[3]?+m[3]:null,curve=m[4],amps=+m[5];
 var poleM=s.match(/([1-4])P(\+N)?/);var poles=poleM?(poleM[1]+'P'+(poleM[2]||'')):'未标注';
 var info=DATA.frames[series]||{name:'断路器（系列未收录）',breaking_kA_ref:null};
 var c=DATA.curves[curve];var lo=curve==='B'?3:curve==='C'?5:10,hi=curve==='B'?5:curve==='C'?10:20;
 return{ok:true,series:series,type:info.name+(leak?' + 漏电保护(LE)':''),frame_current_A:frame||'未标注',
  curve:curve+' 型',rated_current_A:amps,poles:poles,magnetic_trip_range_A:(lo*amps)+'–'+(hi*amps),
  curve_use:c.use,leakage:leak?'带漏电保护，动作电流以铭牌为准（家用常用30mA）':'无漏电标识',
  breaking_capacity_kA_ref:info.breaking_kA_ref||'以铭牌为准'};}

return {compute:compute,DATA:typeof DATA!=='undefined'?DATA:null};
});
