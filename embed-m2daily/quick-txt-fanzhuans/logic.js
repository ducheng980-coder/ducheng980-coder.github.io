(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.ReverseLogic=factory();})(typeof self!=='undefined'?self:this,function(){'use strict';

function graphemes(s){s=String(s);if(typeof Intl!=='undefined'&&Intl.Segmenter){try{var seg=new Intl.Segmenter(undefined,{granularity:'grapheme'});return Array.from(seg.segment(s),function(x){return x.segment;});}catch(e){}}return Array.from(s);}
function reverseText(s){return graphemes(s).reverse().join('');}
function reverseLines(s){return String(s).split(/\r?\n/).map(reverseText).join('\n');}
function reverseWords(s){return String(s).split(/\r?\n/).map(function(line){var parts=line.trim().split(/\s+/).filter(Boolean);return parts.reverse().join(' ');}).join('\n');}
function run(text,mode){if(mode==='lines')return reverseLines(text);if(mode==='words')return reverseWords(text);if(mode==='whole'||!mode)return reverseText(text);throw new Error('unknown mode');}
return{run:run,reverseText:reverseText,reverseLines:reverseLines,reverseWords:reverseWords,graphemes:graphemes};

});
