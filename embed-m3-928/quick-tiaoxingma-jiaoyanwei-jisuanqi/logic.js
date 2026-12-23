const N=(v,d=0)=>{let x=parseFloat(v);return isNaN(x)?d:x};
const F=(x,d=2)=>Number(x).toFixed(d);
const R=(zh,en,x={})=>Object.assign({ok:true,zh:zh,en:en},x);
const E=(zh,en)=>({ok:false,zh:[zh],en:[en]});
function compute(i){i=i||{};let code=String(i.code||'').replace(/\D/g,'');
 if(![7,8,11,12,13].includes(code.length))return E('请输入 7/8/11/12/13 位数字','Enter 7/8/11/12/13 digits');
 let bodyLen={7:7,8:7,11:11,12:12,13:12}[code.length];let body=code.slice(0,bodyLen);
 let sum=0,steps=[];for(let k=0;k<body.length;k++){let d=+body[body.length-1-k];let w=k%2===0?3:1;sum+=d*w;steps.push(d+'×'+w)}
 let check=(10-(sum%10))%10;let full=body+check;
 let zh=['数据位：'+body,'加权和：'+sum+'（'+steps.reverse().join(' + ')+'）','校验位：'+check,'完整条码：'+full];
 let en=['Data digits: '+body,'Weighted sum: '+sum,'Check digit: '+check,'Full barcode: '+full];
 if(code.length>bodyLen){let ok=code===full;zh.push('验证：'+(ok?'校验位正确':'校验位错误，应为 '+check));en.push('Verify: '+(ok?'check digit correct':'wrong, should be '+check))}
 return R(zh,en,{check,full})}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
