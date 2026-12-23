function syllables(w){w=w.toLowerCase().replace(/[^a-z]/g,'');if(!w)return 0;let g=w.match(/[aeiouy]+/g);let n=g?g.length:1;if(w.endsWith('e')&&n>1)n--;return Math.max(1,n)}
function compute(input){input=input||{};let text=typeof input==='string'?input:String(input.text||'');
 if(!text.trim())return{ok:false,error:'empty',words:0,sentences:0,flesch:0,message:'请输入文章 / Enter text'};
 let zhChars=(text.match(/[\u4e00-\u9fff]/g)||[]).length;
 let wordsArr=text.match(/[A-Za-z]+(?:'[A-Za-z]+)?/g)||[];
 let sentences=Math.max(1,(text.match(/[.!?。！？…]+/g)||[]).length);
 let words=wordsArr.length,syll=wordsArr.reduce((a,w)=>a+syllables(w),0);
 let complex=wordsArr.filter(w=>syllables(w)>=3).length;
 let asl=words?words/sentences:zhChars/sentences;
 let flesch=words?+(206.835-1.015*(words/sentences)-84.6*(syll/words)).toFixed(1):null;
 let fog=words?+(0.4*((words/sentences)+100*(complex/words))).toFixed(1):null;
 let smog=words?+(1.043*Math.sqrt(complex*(30/sentences))+3.1291).toFixed(1):null;
 let level=flesch===null?(asl<=15?'易读':asl<=25?'适中':'偏难'):flesch>=80?'非常易读':flesch>=60?'易读':flesch>=40?'适中':'偏难';
 return{ok:true,chars:text.length,zhChars,words,sentences,avgSentenceLength:+asl.toFixed(1),syllables:syll,complexWords:complex,complexRatio:words?+(complex/words*100).toFixed(1):0,flesch,gunningFog:fog,smog,level}}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
