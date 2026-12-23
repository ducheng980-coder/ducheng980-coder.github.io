(function(root,factory){if(typeof module!=='undefined'&&module.exports){module.exports=factory()}else{root.ToolLogic=factory()}})(typeof self!=='undefined'?self:this,function(){
'use strict';

var DATA={metric:{3:[5.5,2.5],4:[7,3],5:[8,4],6:[10,5],8:[13,6],10:[16,8],12:[18,10],14:[21,12],16:[24,14],18:[27,14],20:[30,17],22:[32,17],24:[36,19],27:[41,19],30:[46,22],36:[55,27]},
 unc:{'1/4':[11.11,'7/16',4.76],'5/16':[12.7,'1/2',6.35],'3/8':[14.29,'9/16',7.94],'1/2':[19.05,'3/4',9.53],'5/8':[23.81,'15/16',12.7],'3/4':[28.58,'1-1/8',14.29],'1':[38.1,'1-1/2',19.05]}};
function compute(input){input=input||{};var s=String(input.query==null?'':input.query).trim().toUpperCase().replace(/\s+/g,'');
 if(!s)return{ok:false,error:'请输入螺栓规格 / Enter a bolt size'};
 var m=s.match(/^M(\d+)$/);
 if(m){var row=DATA.metric[+m[1]];if(!row)return{ok:false,error:'常用表无 M'+m[1]+'（M3–M36）'};
  return{ok:true,bolt:'M'+m[1],hex_head_across_flats_mm:row[0],wrench_socket_size_mm:row[0],socket_head_hex_key_mm:row[1],
   note:'六角头对边按 GB/T 5782 常用值，老规格 M10/M12 可能为 17/19'};}
 m=s.replace(/UNC$/,'').match(/^(\d+\/\d+|\d+)$/);
 if(m&&DATA.unc[m[1]]){var u=DATA.unc[m[1]];return{ok:true,bolt:m[1]+' UNC',hex_head_across_flats_mm:u[0],hex_head_across_flats_inch:u[1],wrench_socket_size_inch:u[1],socket_head_hex_key_mm_ref:u[2]}}
 return{ok:false,error:'示例 M10 / 1/2 UNC'};}

return {compute:compute,DATA:typeof DATA!=='undefined'?DATA:null};
});
