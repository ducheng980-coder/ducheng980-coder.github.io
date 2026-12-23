(function(root,factory){if(typeof module!=='undefined'&&module.exports){module.exports=factory()}else{root.ToolLogic=factory()}})(typeof self!=='undefined'?self:this,function(){
'use strict';

var DATA=[
{ansi:'25',a:'',b:'',fen:'',pitch:6.35,roller:3.30,width:3.18,tensile_kN:3.6},
{ansi:'35',a:'',b:'06B',fen:'3分',pitch:9.525,roller:5.08,width:4.78,tensile_kN:9.8},
{ansi:'40',a:'08A',b:'08B',fen:'4分',pitch:12.7,roller:7.95,width:7.85,tensile_kN:14.1},
{ansi:'50',a:'10A',b:'10B',fen:'5分',pitch:15.875,roller:10.16,width:9.40,tensile_kN:21.8},
{ansi:'60',a:'12A',b:'12B',fen:'6分',pitch:19.05,roller:11.91,width:12.57,tensile_kN:31.1},
{ansi:'80',a:'16A',b:'16B',fen:'8分/1寸',pitch:25.4,roller:15.88,width:15.75,tensile_kN:55.6},
{ansi:'100',a:'20A',b:'20B',fen:'',pitch:31.75,roller:19.05,width:18.90,tensile_kN:86.7},
{ansi:'120',a:'24A',b:'24B',fen:'',pitch:38.1,roller:22.23,width:25.22,tensile_kN:124.6},
{ansi:'140',a:'28A',b:'28B',fen:'',pitch:44.45,roller:25.4,width:25.22,tensile_kN:169},
{ansi:'160',a:'32A',b:'32B',fen:'',pitch:50.8,roller:28.58,width:31.55,tensile_kN:222},
{ansi:'200',a:'40A',b:'40B',fen:'',pitch:63.5,roller:39.37,width:37.85,tensile_kN:347},
{ansi:'240',a:'48A',b:'48B',fen:'',pitch:76.2,roller:47.63,width:47.35,tensile_kN:499}];
function compute(input){input=input||{};var q=String(input.query==null?'':input.query).trim().toUpperCase().replace(/\s+/g,'');
 if(!q)return{ok:false,error:'请输入链条型号 / Enter a chain model'};
 var fenMap={'3分':'35','4分':'40','5分':'50','6分':'60','8分':'80','1寸':'80','一寸':'80'};
 var row=null;
 if(fenMap[q])row=DATA.find(function(r){return r.ansi===fenMap[q]});
 if(!row)row=DATA.find(function(r){return r.ansi===q||r.a===q||r.b===q});
 if(!row&&/^\d+(\.\d+)?$/.test(q)){var p=parseFloat(q);row=DATA.find(function(r){return Math.abs(r.pitch-p)<0.01})}
 if(!row)return{ok:false,error:'未找到该规格（常用表 25–240）/ Size not in common table (25-240)'};
 var out={ok:true,ansi:row.ansi,a_series:row.a||'—',b_series:row.b||'—',fen:row.fen||'—',pitch_mm:row.pitch,roller_diameter_mm:row.roller,inner_width_mm:row.width,min_tensile_kN_ref:row.tensile_kN};
 var links=parseFloat(input.links);
 if(input.links!==''&&input.links!=null&&String(input.links).trim()!==''){
   if(!(links>0))return{ok:false,error:'节数须为正数 / Links must be positive'};
   out.links=links;out.length_mm=+(row.pitch*links).toFixed(2);out.length_m=+(row.pitch*links/1000).toFixed(3);}
 return out;}

return {compute:compute,DATA:typeof DATA!=='undefined'?DATA:null};
});
