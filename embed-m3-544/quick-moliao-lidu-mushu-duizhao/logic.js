(function(root,factory){if(typeof module!=='undefined'&&module.exports){module.exports=factory()}else{root.ToolLogic=factory()}})(typeof self!=='undefined'?self:this,function(){
'use strict';

var DATA=[[16,1320],[20,1000],[24,764],[30,642],[36,538],[40,425],[46,370],[54,300],[60,250],[70,212],[80,180],[90,160],[100,147],[120,109],[150,82],[180,69],[220,53],[240,44.5],[280,36.5],[320,29.2],[360,22.8],[400,17.3],[500,12.8],[600,9.3],[800,6.5],[1000,4.5],[1200,3.0]].map(function(x){return{f:x[0],um:x[1]}});
function meshOf(um){return Math.round(15000/um)}
function compute(input){input=input||{};var v=parseFloat(input.value),unit=input.unit||'F';
 if(!(v>0))return{ok:false,error:'请输入数值 / Enter a value'};
 var row;
 if(unit==='F'){row=DATA.find(function(r){return r.f===v});if(!row)row=DATA.reduce(function(a,b){return Math.abs(b.f-v)<Math.abs(a.f-v)?b:a})}
 else{var um=unit==='um'?v:unit==='mesh'?15000/v:v; /* W号数值约等于微米 */
   row=DATA.reduce(function(a,b){return Math.abs(Math.log(b.um/um))<Math.abs(Math.log(a.um/um))?b:a})}
 return{ok:true,nearest_F:'F'+row.f,mean_grain_um:row.um,approx_mesh:meshOf(row.um),
  approx_W:row.um<=63?'W'+Math.round(row.um):'—（粗于微粉范围）',
  note:'目数/W号为近似换算，不同标准体系不完全等同'};}

return {compute:compute,DATA:typeof DATA!=='undefined'?DATA:null};
});
