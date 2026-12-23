(function(root,factory){if(typeof module!=='undefined'&&module.exports){module.exports=factory()}else{root.ToolLogic=factory()}})(typeof self!=='undefined'?self:this,function(){
'use strict';

var DATA=[[6,8,2,2,1.2,1.0],[8,10,3,3,1.8,1.4],[10,12,4,4,2.5,1.8],[12,17,5,5,3.0,2.3],[17,22,6,6,3.5,2.8],[22,30,8,7,4.0,3.3],[30,38,10,8,5.0,3.3],[38,44,12,8,5.0,3.3],[44,50,14,9,5.5,3.8],[50,58,16,10,6.0,4.3],[58,65,18,11,7.0,4.4],[65,75,20,12,7.5,4.9],[75,85,22,14,9.0,5.4],[85,95,25,14,9.0,5.4],[95,110,28,16,10.0,6.4],[110,130,32,18,11.0,7.4]];
function compute(input){input=input||{};var d=parseFloat(input.diameter);
 if(!(d>0))return{ok:false,error:'请输入轴径 / Enter shaft diameter'};
 var row=DATA.find(function(r){return d>r[0]&&d<=r[1]})||(d<=6?DATA[0]:null);
 if(!row)return{ok:false,error:'常用表范围 6–130mm / Common table covers 6-130mm'};
 return{ok:true,shaft_diameter_mm:d,shaft_range_mm:'>'+row[0]+'–'+row[1],key_b_x_h_mm:row[2]+'×'+row[3],
  key_width_b_mm:row[2],key_height_h_mm:row[3],shaft_slot_depth_t1_mm:row[4],hub_slot_depth_t2_mm:row[5],
  shaft_d_minus_t1_mm:+(d-row[4]).toFixed(2),hub_d_plus_t2_mm:+(d+row[5]).toFixed(2),
  width_tolerance_ref:'键 h9 / 轴槽 N9(常用) / 毂槽 JS9(常用)，以 GB/T 1095-1096 为准'};}

return {compute:compute,DATA:typeof DATA!=='undefined'?DATA:null};
});
