(function(root,factory){if(typeof module!=='undefined'&&module.exports){module.exports=factory()}else{root.ToolLogic=factory()}})(typeof self!=='undefined'?self:this,function(){
'use strict';

var DATA={widths:[50,100,150,200,250,300,400,500,600,800,1000],heights:[25,50,75,100,150,200],
 types:{trough:{zh:'槽式',en:'Trough',note:'封闭防护好，散热较弱'},tray:{zh:'托盘式',en:'Tray',note:'底部有孔，散热与防护兼顾'},ladder:{zh:'梯式',en:'Ladder',note:'散热好，适合大截面动力电缆'}}};
function thickness(w){return w<=100?1.0:w<=150?1.2:w<=300?1.5:w<=600?2.0:2.5}
function compute(input){input=input||{};var area=parseFloat(input.area),h=parseFloat(input.height),fill=parseFloat(input.fill);
 if(!(area>0))return{ok:false,error:'请输入电缆总截面积 / Enter total cable area'};
 if(DATA.heights.indexOf(h)<0)return{ok:false,error:'高度请选常用档 25/50/75/100/150/200'};
 if(!(fill>0&&fill<=80))return{ok:false,error:'填充率须在 1–80% / Fill must be 1-80%'};
 var type=DATA.types[input.type]||DATA.types.trough;
 var req=area/(h*fill/100);
 var rec=DATA.widths.find(function(w){return w>=req});
 if(!rec)return{ok:false,error:'所需宽度超过1000mm，请加大高度或分路敷设 / Exceeds 1000mm; increase height or split runs'};
 return{ok:true,type:type.zh+' '+type.en,type_note:type.note,required_width_mm:+req.toFixed(1),recommended_size_mm:rec+'×'+h,
  thickness_mm_ref:thickness(rec),usable_area_mm2:Math.round(rec*h*fill/100),actual_fill_pct:+(area/(rec*h)*100).toFixed(1),
  standard_widths_mm:DATA.widths.join('/'),standard_heights_mm:DATA.heights.join('/')};}

return {compute:compute,DATA:typeof DATA!=='undefined'?DATA:null};
});
