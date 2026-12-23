(function(root,factory){if(typeof module!=='undefined'&&module.exports){module.exports=factory()}else{root.ToolLogic=factory()}})(typeof self!=='undefined'?self:this,function(){
'use strict';

var DATA={metric:{3:[0.5,2.5],4:[0.7,3.3],5:[0.8,4.2],6:[1,5.0],8:[1.25,6.8],10:[1.5,8.5],12:[1.75,10.2],14:[2,12.0],16:[2,14.0],18:[2.5,15.5],20:[2.5,17.5],22:[2.5,19.5],24:[3,21.0],27:[3,24.0],30:[3.5,26.5],36:[4,32.0]},
 unc:{'1/4':[20,5.1],'5/16':[18,6.8],'3/8':[16,8.5],'7/16':[14,9.9],'1/2':[13,10.8],'5/8':[11,14.0],'3/4':[10,17.0],'7/8':[9,19.5],'1':[8,22.25]},
 pipe:{'1/8':[0.907,9.728,8.8],'1/4':[1.337,13.157,11.8],'3/8':[1.337,16.662,15.0],'1/2':[1.814,20.955,19.0],'3/4':[1.814,26.441,24.5],'1':[2.309,33.249,30.75],'1-1/4':[2.309,41.91,39.0],'1-1/2':[2.309,47.803,45.0],'2':[2.309,59.614,57.0]}};
function compute(input){input=input||{};var s=String(input.query==null?'':input.query).trim().toUpperCase().replace(/\s+/g,'').replace('×','X');
 if(!s)return{ok:false,error:'请输入螺纹规格 / Enter a thread size'};
 var m=s.match(/^M(\d+(?:\.\d+)?)(?:X(\d+(?:\.\d+)?))?$/);
 if(m){var d=+m[1],row=DATA.metric[d];
   if(m[2]){var p=+m[2];return{ok:true,thread:'M'+d+'×'+p,type:'公制细牙 Metric fine',major_diameter_mm:d,pitch_mm:p,tap_drill_mm:+(d-p).toFixed(2),minor_diameter_approx_mm:+(d-1.0825*p).toFixed(2)}}
   if(!row)return{ok:false,error:'常用粗牙表无 M'+d+'，可输入 M'+d+'x螺距 按细牙计算'};
   return{ok:true,thread:'M'+d+'×'+row[0],type:'公制粗牙 Metric coarse',major_diameter_mm:d,pitch_mm:row[0],tap_drill_mm:row[1],minor_diameter_approx_mm:+(d-1.0825*row[0]).toFixed(2)}}
 m=s.match(/^G(.+)$/);
 if(m&&DATA.pipe[m[1]]){var r=DATA.pipe[m[1]];return{ok:true,thread:'G'+m[1],type:'英制管螺纹 BSP parallel (G)',pitch_mm:r[0],major_diameter_mm:r[1],tap_drill_mm_ref:r[2]}}
 m=s.replace(/UNC$/,'').match(/^(\d+(?:-\d+\/\d+|\/\d+)?)(?:-(\d+))?$/);
 if(m&&DATA.unc[m[1]]){var u=DATA.unc[m[1]];var frac=m[1].split('-').reduce(function(a,part){var q=part.split('/');return a+(q.length===2?+q[0]/+q[1]:+part)},0);
   return{ok:true,thread:m[1]+'-'+u[0]+' UNC',type:'美制粗牙 UNC',major_diameter_mm:+(frac*25.4).toFixed(2),threads_per_inch:u[0],pitch_mm:+(25.4/u[0]).toFixed(3),tap_drill_mm:u[1]}}
 return{ok:false,error:'未找到，示例 M10 / M10x1.25 / 1/2 UNC / G1/2'};}

return {compute:compute,DATA:typeof DATA!=='undefined'?DATA:null};
});
