function compute(input){input=input||{};let color=/^#[0-9a-fA-F]{6}$/.test(input.color||'')?input.color:'#00ff00';
 let size=Math.min(512,Math.max(16,Math.round(Number(input.size)||128)));
 let length=Math.min(size/2,Math.max(2,Number(input.length)||20));
 let thickness=Math.min(20,Math.max(1,Number(input.thickness)||2));
 let gap=Math.min(size/2,Math.max(0,Number(input.gap)||6));
 let dot=input.dot!==false, outline=!!input.outline;
 let c=size/2;
 let lines=[[c,c-gap-length,c,c-gap],[c,c+gap,c,c+gap+length],[c-gap-length,c,c-gap,c],[c+gap,c,c+gap+length,c]];
 let svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 '+size+' '+size+'">'
  +(outline?lines.map(l=>'<line x1="'+l[0]+'" y1="'+l[1]+'" x2="'+l[2]+'" y2="'+l[3]+'" stroke="#000" stroke-width="'+(thickness+2)+'"/>').join(''):'')
  +lines.map(l=>'<line x1="'+l[0]+'" y1="'+l[1]+'" x2="'+l[2]+'" y2="'+l[3]+'" stroke="'+color+'" stroke-width="'+thickness+'"/>').join('')
  +(dot?'<circle cx="'+c+'" cy="'+c+'" r="'+Math.max(1,thickness/2)+'" fill="'+color+'"/>':'')+'</svg>';
 if(!Object.keys(input).length)return{ok:false,error:'empty',svg,color,size,center:c,message:'使用默认准星 / defaults used'};
 return{ok:true,svg,color,size,length,thickness,gap,dot,center:c}}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
