(function(root,factory){if(typeof module==='object'&&module.exports){module.exports=factory();}else{root.ShuTxt=factory();}})(typeof self!=='undefined'?self:this,function(){'use strict';

function run(s){
 var o=s;
 if(typeof s==='string'&&s.trim().charAt(0)==='{'){try{o=JSON.parse(s);}catch(e){throw new Error('参数JSON格式错误');}}
 if(typeof o==='string')o={text:o};
 if(!o||typeof o!=='object')throw new Error('请输入要排版的文字');
 var text=String(o.text||'').trim();
 if(!text)throw new Error('请输入要排版的文字');
 if(text.length>2000)throw new Error('文字过长，最多2000字');
 var fontSize=o.fontSize===undefined?28:Number(o.fontSize);
 var colGap=o.colGap===undefined?18:Number(o.colGap);
 var perCol=o.charsPerCol===undefined?12:Number(o.charsPerCol);
 if(!isFinite(fontSize)||fontSize<14||fontSize>64)throw new Error('字号须在14到64之间');
 if(!isFinite(colGap)||colGap<0||colGap>80)throw new Error('列距须在0到80之间');
 if(!isFinite(perCol)||Math.floor(perCol)!==perCol||perCol<4||perCol>40)throw new Error('每列字数须为4到40的整数');
 var clean=text.replace(/\s+/g,'');
 var columns=[];
 for(var i=0;i<clean.length;i+=perCol)columns.push(clean.slice(i,i+perCol));
 return {text:clean,columns:columns,charCount:clean.length,fontSize:fontSize,colGap:colGap,charsPerCol:perCol};
}
return {run:run};

});
