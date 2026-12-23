function parse(c){if(typeof c!=='string')return null;c=c.trim();let m=c.match(/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i);if(!m)return null;let h=m[1];if(h.length===3)h=h.split('').map(x=>x+x).join('');return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]}
function lum(rgb){let f=v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)};return 0.2126*f(rgb[0])+0.7152*f(rgb[1])+0.0722*f(rgb[2])}
function compute(input){input=input||{};let fg=parse(input.foreground||input.fg||''),bg=parse(input.background||input.bg||'');
 if(!fg||!bg)return{ok:false,error:'empty',ratio:0,message:'请输入十六进制颜色如 #111111 / Enter hex colors'};
 let l1=lum(fg),l2=lum(bg),ratio=(Math.max(l1,l2)+0.05)/(Math.min(l1,l2)+0.05);
 return{ok:true,ratio:+ratio.toFixed(2),aaNormal:ratio>=4.5,aaLarge:ratio>=3,aaaNormal:ratio>=7,aaaLarge:ratio>=4.5,foreground:fg,background:bg}}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
