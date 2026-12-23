function compute(input){input=input||{};let meds=[];
 if(Array.isArray(input.meds))meds=input.meds.slice();
 else if(typeof input.text==='string'&&input.text.trim()){meds=input.text.split(/\n+/).map(l=>l.trim()).filter(Boolean).map(l=>{let m=l.match(/^(\d{1,2}:\d{2})\s+(.+)$/);if(!m)return{time:'',name:l,dose:'',note:''};let rest=m[2].split(/\s+/);return{time:m[1].padStart(5,'0'),name:rest[0]||'',dose:rest.slice(1).join(' '),note:''}})}
 meds=meds.filter(m=>m&&(m.name||m.time)).map(m=>({time:String(m.time||'').padStart(5,'0'),name:String(m.name||''),dose:String(m.dose||''),note:String(m.note||'')}));
 if(!meds.length)return{ok:false,error:'empty',message:'Please add at least one medication / 请至少添加一种药',schedule:[],count:0};
 meds.sort((a,b)=>a.time.localeCompare(b.time));
 const period=t=>{let h=parseInt(t);if(isNaN(h))return'other';return h<11?'morning':h<15?'noon':h<19?'afternoon':'evening'};
 let groups={morning:[],noon:[],afternoon:[],evening:[],other:[]};
 meds.forEach(m=>groups[period(m.time)].push(m));
 let lines=meds.map(m=>m.time+'  '+m.name+(m.dose?'  '+m.dose:'')+(m.note?'  ('+m.note+')':''));
 return{ok:true,patient:String(input.patient||''),count:meds.length,schedule:meds,groups,lines,text:lines.join('\n')}}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
