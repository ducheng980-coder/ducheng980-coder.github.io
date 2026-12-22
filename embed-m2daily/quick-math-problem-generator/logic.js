(function(root,factory){if(typeof module==='object'&&module.exports){module.exports=factory();}else{root.MathGen=factory();}})(typeof self!=='undefined'?self:this,function(){'use strict';

function rng(seed){var t=(Math.abs(Math.floor(seed))||1)>>>0;return function(){t=(t*1664525+1013904223)>>>0;return t/4294967296;};}
var OPS=['add','sub','mul','div','mixed'];
function genOne(r,grade,op){
 var kind=op==='mixed'?['add','sub','mul','div'][Math.floor(r()*4)]:op;
 var maxAdd=[0,20,100,1000,10000,10000,100000][grade];
 var a,b,ans,expr;
 if(kind==='add'||kind==='sub'){
   if(grade>=5&&r()<0.4){a=Math.round(r()*1000)/10;b=Math.round(r()*1000)/10;}
   else{a=Math.floor(r()*maxAdd)+1;b=Math.floor(r()*maxAdd)+1;}
   if(kind==='sub'&&b>a){var t=a;a=b;b=t;}
   ans=kind==='add'?a+b:a-b;expr=a+(kind==='add'?' + ':' - ')+b+' = ?';
 }else if(kind==='mul'){
   var hi=[0,5,9,99,999,99,999][grade];var lo=2;
   a=Math.floor(r()*(hi-lo+1))+lo;
   b=grade<=2?(Math.floor(r()*8)+2):(grade===3?(Math.floor(r()*8)+2):(Math.floor(r()*89)+11));
   if(grade>=5&&r()<0.3){a=Math.round(r()*100)/10;}
   ans=a*b;expr=a+' × '+b+' = ?';
 }else{
   b=Math.floor(r()*8)+2;
   var q=grade<=2?(Math.floor(r()*8)+2):(grade===3?(Math.floor(r()*90)+10):(Math.floor(r()*900)+100));
   a=b*q;ans=q;expr=a+' ÷ '+b+' = ?';
 }
 ans=Math.round(ans*100)/100;
 return {expr:expr,answer:ans,kind:kind};
}
function run(s){
 var o=s;
 if(typeof s==='string'){if(!s.trim())throw new Error('请提供年级、运算、题数');try{o=JSON.parse(s);}catch(e){throw new Error('参数须为JSON或对象');}}
 if(!o||typeof o!=='object')throw new Error('请提供年级、运算、题数');
 var grade=Number(o.grade),count=Number(o.count),op=o.op||'mixed',seed=o.seed===undefined?1:Number(o.seed);
 if(!isFinite(grade)||Math.floor(grade)!==grade||grade<1||grade>6)throw new Error('年级须为1到6的整数');
 if(OPS.indexOf(op)<0)throw new Error('运算类型须为 add/sub/mul/div/mixed');
 if(!isFinite(count)||Math.floor(count)!==count||count<1||count>100)throw new Error('题数须为1到100的整数');
 if(!isFinite(seed))throw new Error('种子须为数字');
 var r=rng(seed);var problems=[];
 for(var i=0;i<count;i++)problems.push(genOne(r,grade,op));
 return {grade:grade,op:op,count:count,seed:seed,problems:problems};
}
return {run:run,OPS:OPS};

});
