(function(root,factory){if(typeof module!=='undefined'&&module.exports){module.exports=factory()}else{root.ToolLogic=factory()}})(typeof self!=='undefined'?self:this,function(){
'use strict';

var DATA={'4.6':[400,240,'低碳钢','普通连接'],'4.8':[420,340,'低碳钢','普通连接'],'5.6':[500,300,'中碳钢','一般连接'],'5.8':[520,420,'中碳钢','一般连接'],'6.8':[600,480,'中碳钢','较高载荷'],'8.8':[800,640,'中碳钢调质','高强度常用'],'9.8':[900,720,'合金钢调质','高强度'],'10.9':[1040,940,'合金钢调质','钢结构/机械高强度'],'12.9':[1220,1100,'合金钢调质','最高常用等级，慎防氢脆']};
var AREA={6:20.1,8:36.6,10:58.0,12:84.3,16:157,20:245,24:353};
function compute(input){input=input||{};var g=String(input.grade==null?'':input.grade).trim();
 if(!g)return{ok:false,error:'请输入强度等级 / Enter a grade'};
 var row=DATA[g];if(!row)return{ok:false,error:'常用等级 4.6/4.8/5.6/5.8/6.8/8.8/9.8/10.9/12.9'};
 var out={ok:true,grade:g,tensile_strength_Rm_MPa_min:row[0],yield_strength_Re_MPa_min:row[1],
  yield_ratio:+(row[1]/row[0]).toFixed(2),material_ref:row[2],typical_use:row[3],
  grade_meaning:'小数点前×100≈抗拉强度MPa，小数点后为屈强比×10'};
 var d=parseFloat(String(input.diameter||'').replace(/^M/i,''));
 if(input.diameter!==''&&input.diameter!=null&&String(input.diameter).trim()!==''){
  if(!AREA[d])return{ok:false,error:'直径请选 M6/8/10/12/16/20/24'};
  out.bolt='M'+d;out.stress_area_mm2=AREA[d];
  out.yield_load_kN=+(row[1]*AREA[d]/1000).toFixed(2);
  out.suggested_preload_kN_70pct_yield=+(0.7*row[1]*AREA[d]/1000).toFixed(2);}
 return out;}

return {compute:compute,DATA:typeof DATA!=='undefined'?DATA:null};
});
