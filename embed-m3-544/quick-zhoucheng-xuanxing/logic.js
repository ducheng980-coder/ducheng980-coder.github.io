(function(root,factory){if(typeof module!=='undefined'&&module.exports){module.exports=factory()}else{root.ToolLogic=factory()}})(typeof self!=='undefined'?self:this,function(){
'use strict';

var DATA=[[10,'6200',30,9,5.1,'6300',35,11,8.1],[12,'6201',32,10,6.8,'6301',37,12,9.6],[15,'6202',35,11,7.8,'6302',42,13,11.4],[17,'6203',40,12,10.0,'6303',47,14,13.5],[20,'6204',47,14,13.5,'6304',52,15,15.9],[25,'6205',52,15,14.8,'6305',62,17,22.5],[30,'6206',62,16,20.3,'6306',72,19,28.1],[35,'6207',72,17,27.5,'6307',80,21,33.5],[40,'6208',80,18,29.6,'6308',90,23,42.3],[45,'6209',85,19,33.2,'6309',100,25,52.7],[50,'6210',90,20,35.1,'6310',110,27,61.8],[55,'6211',100,21,43.6,'6311',120,29,71.5],[60,'6212',110,22,52.7,'6312',130,31,81.9]];
function fmt(prefix,row,i){return{model:row[i],bore_mm:row[0],outside_diameter_mm:row[i+1],width_mm:row[i+2],dynamic_load_Cr_kN_ref:row[i+3]}}
function compute(input){input=input||{};var s=String(input.query==null?'':input.query).trim();
 if(!s)return{ok:false,error:'请输入轴径或型号 / Enter bore or model'};
 var row=null,focus=null;
 if(/^(62|63)\d{2}$/.test(s)){row=DATA.find(function(r){return r[1]===s||r[5]===s});focus=s}
 else{var d=parseFloat(s);row=DATA.find(function(r){return r[0]===d})}
 if(!row)return{ok:false,error:'常用表轴径 10/12/15/17/20/25/30/35/40/45/50/55/60 或 62xx/63xx 型号'};
 return{ok:true,bore_mm:row[0],series62_light:fmt('62',row,1),series63_medium:fmt('63',row,5),
  focused_model:focus||'—',note:'62轻系列外径小，63中系列载荷大；额定载荷为常用参考，以厂家样本为准'};}

return {compute:compute,DATA:typeof DATA!=='undefined'?DATA:null};
});
