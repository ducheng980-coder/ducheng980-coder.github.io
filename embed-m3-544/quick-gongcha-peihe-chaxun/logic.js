(function(root,factory){if(typeof module!=='undefined'&&module.exports){module.exports=factory()}else{root.ToolLogic=factory()}})(typeof self!=='undefined'?self:this,function(){
'use strict';

var DATA={'H7/G6':['间隙配合','滑动/转动，精密间隙'],'H7/H6':['间隙配合','定位配合，可自由装拆'],'H7/JS6':['过渡配合','精确定位，可能有微小间隙或过盈'],'H7/K6':['过渡配合','定位，需轻敲装配'],'H7/M6':['过渡配合','定位，较紧'],'H7/N6':['过渡配合','较紧定位，接近过盈'],'H7/P6':['过盈配合','轻压入，定位紧固'],'H7/S6':['过盈配合','中等压入'],'H7/U6':['过盈配合','重压入/热装'],'H8/F7':['间隙配合','一般转动'],'H8/H7':['间隙配合','一般定位'],'H9/D9':['间隙配合','松动，粗糙条件'],'H11/C11':['间隙配合','很松，粗装配'],'G7/H6':['间隙配合','基轴制滑动'],'N7/H6':['过渡配合','基轴制定位'],'P7/H6':['过盈配合','基轴制压入'],'S7/H6':['过盈配合','基轴制中等压入'],'F8/H7':['间隙配合','基轴制转动']};
var IT=[[3,6,10,14],[6,8,12,18],[10,9,15,22],[18,11,18,27],[30,13,21,33],[50,16,25,39],[80,19,30,46],[120,22,35,54],[180,25,40,63],[250,29,46,72]];
function itVal(d,grade){var row=IT.find(function(r){return d<=r[0]});if(!row||grade<6||grade>8)return null;return row[grade-5]}
function compute(input){input=input||{};var s=String(input.fit==null?'':input.fit).trim().toUpperCase().replace(/\s+/g,'');
 if(!s)return{ok:false,error:'请输入配合代号 / Enter a fit code'};
 var m=s.match(/^([A-Z]{1,2})(\d+)\/([A-Z]{1,2})(\d+)$/);
 if(!m)return{ok:false,error:'格式如 H7/g6 / Use format H7/g6'};
 var hole=m[1]+m[2],shaft=m[3]+m[4],key=hole+'/'+shaft;
 var known=DATA[key];var type,use;
 if(known){type=known[0];use=known[1]}
 else{var L=m[3];if('ABCDEFG'.indexOf(L)>=0&&m[1]==='H'){type='间隙配合（按字母位置推断）'}
   else if(L==='H'){type='间隙配合（基轴/零线）'}
   else if(['JS','J','K','M','N'].indexOf(L)>=0){type='过渡配合（按字母位置推断）'}
   else{type='过盈配合（按字母位置推断）'}use='非常用组合，请查 GB/T 1800 极限偏差表'}
 var out={ok:true,fit:hole.toLowerCase()===hole?key:key,hole:hole,shaft:shaft.toLowerCase(),basis:m[1]==='H'?'基孔制':(m[3]==='H'?'基轴制':'非基准制'),fit_type:type,typical_use:use};
 out.fit=m[1]+m[2]+'/'+m[3].toLowerCase()+m[4];
 var d=parseFloat(input.diameter);
 if(input.diameter!==''&&input.diameter!=null&&String(input.diameter).trim()!==''){
  if(!(d>0))return{ok:false,error:'直径须为正数 / Diameter must be positive'};
  out.nominal_diameter_mm=d;
  var hv=itVal(d,+m[2]),sv=itVal(d,+m[4]);
  out['IT'+m[2]+'_hole_tolerance_um']=hv==null?'查标准表':hv;
  out['IT'+m[4]+'_shaft_tolerance_um']=sv==null?'查标准表':sv;}
 return out;}

return {compute:compute,DATA:typeof DATA!=='undefined'?DATA:null};
});
